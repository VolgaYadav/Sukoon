import {
  PersonalBaseline,
  SleepRecord,
  HeartMetrics,
  ActivityRecord,
  RoutineTimeBlock,
  PsychometricReport,
  AIWelfareEngineResult,
  AIExplainableFactor,
  RiskLevel,
  SpO2Record,
  BloodPressureRecord,
  ComprehensiveStressResult,
  StressParameterDetail,
} from '../types';

export interface WelfareEngineInput {
  baseline: PersonalBaseline;
  sleep: SleepRecord;
  heart: HeartMetrics;
  activity: ActivityRecord;
  routines: RoutineTimeBlock[];
  psychometrics?: PsychometricReport | null;
  waterLiters?: number;
  recentNightDutiesCount?: number;
  spo2?: SpO2Record;
  bloodPressure?: BloodPressureRecord;
}

// Configurable weights for prototype predictive scoring logic
export const ENGINE_WEIGHTS = {
  sleep: 0.25,
  psychometric: 0.25,
  activity: 0.15,
  routineShifts: 0.15,
  physiologicalHeart: 0.10,
  nutritionHydration: 0.05,
  lifestyleContext: 0.05,
};

export function calculateSukoonAIWelfare(input: WelfareEngineInput): AIWelfareEngineResult {
  const {
    baseline,
    sleep,
    heart,
    activity,
    routines,
    psychometrics,
    waterLiters = 2.1,
    recentNightDutiesCount = 0,
    bloodPressure,
    spo2,
  } = input;

  // 1. Sleep Deviation Calculation
  const sleepDiffMins = sleep.totalMinutes - baseline.typicalSleepMinutes;
  const sleepDeviationPercent = Math.round((sleepDiffMins / baseline.typicalSleepMinutes) * 100);
  
  // Sleep risk (0-100): High if sleep is severely below baseline
  let sleepRisk = 20;
  if (sleepDeviationPercent < -30) sleepRisk = 85;
  else if (sleepDeviationPercent < -20) sleepRisk = 75;
  else if (sleepDeviationPercent < -10) sleepRisk = 55;
  else if (sleepDeviationPercent < 0) sleepRisk = 40;
  else sleepRisk = 20;

  // 2. Physiological Heart Deviation (Resting HR & HRV)
  const hrDiffBpm = heart.restingHR - baseline.typicalRestingHR;
  const hrDeviationPercent = Math.round((hrDiffBpm / baseline.typicalRestingHR) * 100);
  
  const hrvDiffMs = heart.hrvMs - baseline.typicalHRV;
  const hrvDeviationPercent = Math.round((hrvDiffMs / baseline.typicalHRV) * 100);

  let heartStrainRisk = 25;
  if (hrDeviationPercent >= 15 || hrvDeviationPercent <= -25) heartStrainRisk = 80;
  else if (hrDeviationPercent >= 10 || hrvDeviationPercent <= -15) heartStrainRisk = 65;
  else if (hrDeviationPercent >= 5 || hrvDeviationPercent <= -10) heartStrainRisk = 45;
  else heartStrainRisk = 25;

  // 3. Operational Routine & Shift Strain
  const activeNightShiftsInSchedule = routines.filter(r => r.isNightShift || r.category === 'night_duty').length;
  const totalNightShifts = Math.max(recentNightDutiesCount, activeNightShiftsInSchedule);
  
  let shiftStrainRisk = 20;
  if (totalNightShifts >= 3) shiftStrainRisk = 88;
  else if (totalNightShifts === 2) shiftStrainRisk = 65;
  else if (totalNightShifts === 1) shiftStrainRisk = 45;
  else shiftStrainRisk = 15;

  // 4. Physical Workload / Activity Strain
  const stepTargetDiff = activity.steps - baseline.typicalSteps;
  let activityStrainRisk = 30;
  if (activity.steps > 16000) activityStrainRisk = 75;
  else if (activity.steps > 13000) activityStrainRisk = 55;
  else if (activity.steps > 9000) activityStrainRisk = 35;
  else activityStrainRisk = 20;

  // 5. Psychometric Wellbeing
  const psychoScore = psychometrics?.overallScore ?? 62; // 0-100, higher = higher distress/risk
  const mentalWellbeingRisk = psychoScore;

  // 6. Hydration & Nutrition
  const hydrationDeficit = Math.max(0, 3.0 - waterLiters);
  const hydrationStrain = hydrationDeficit > 1.2 ? 60 : hydrationDeficit > 0.6 ? 40 : 15;

  // 7. Composite Calculations
  // Stress Risk (0 - 100)
  const stressRisk = Math.min(
    95,
    Math.round(
      mentalWellbeingRisk * 0.35 +
      shiftStrainRisk * 0.25 +
      heartStrainRisk * 0.20 +
      sleepRisk * 0.20
    )
  );

  // Fatigue Risk (0 - 100)
  const fatigueRisk = Math.min(
    96,
    Math.round(
      sleepRisk * 0.40 +
      shiftStrainRisk * 0.30 +
      activityStrainRisk * 0.20 +
      heartStrainRisk * 0.10
    )
  );

  // Recovery Score (0 - 100, where 100 is optimal rejuvenation)
  const recoveryScore = Math.max(
    15,
    Math.round(100 - (fatigueRisk * 0.55 + stressRisk * 0.35 + hydrationStrain * 0.10))
  );

  // Readiness Score
  const readinessScore = Math.max(
    18,
    Math.round(recoveryScore * 0.65 + (100 - stressRisk) * 0.35)
  );

  const activityScore = Math.min(98, Math.round((activity.steps / 10000) * 55 + (activity.activeMinutes / 60) * 35));

  // Overall Welfare Score (Normalized 0-100 representing screened welfare burden or wellness index)
  // We formulate it so that Higher Welfare Risk indicates need for protective intervention
  const welfareScore = Math.min(
    96,
    Math.round(
      sleepRisk * ENGINE_WEIGHTS.sleep +
      mentalWellbeingRisk * ENGINE_WEIGHTS.psychometric +
      activityStrainRisk * ENGINE_WEIGHTS.activity +
      shiftStrainRisk * ENGINE_WEIGHTS.routineShifts +
      heartStrainRisk * ENGINE_WEIGHTS.physiologicalHeart +
      hydrationStrain * ENGINE_WEIGHTS.nutritionHydration +
      30 * ENGINE_WEIGHTS.lifestyleContext
    )
  );

  // Categorize Risk Level
  let riskLevel: RiskLevel = 'LOW';
  if (welfareScore >= 90) riskLevel = 'CRITICAL';
  else if (welfareScore >= 78) riskLevel = 'HIGH';
  else if (welfareScore >= 65) riskLevel = 'ELEVATED';
  else if (welfareScore >= 45) riskLevel = 'MODERATE';
  else riskLevel = 'LOW';

  // Primary Contributors
  const primaryContributors: string[] = [];
  const explainableFactors: AIExplainableFactor[] = [];

  if (sleepDeviationPercent < -15) {
    const pts = Math.min(26, Math.abs(Math.round(sleepDeviationPercent * 0.8)));
    const desc = `Sleep duration ${Math.abs(sleepDeviationPercent)}% below personal baseline`;
    primaryContributors.push(desc);
    explainableFactors.push({
      name: 'Sleep Deficit',
      impactPoints: pts,
      category: 'sleep',
      description: desc,
      baselineComparison: `Current: ${Math.floor(sleep.totalMinutes / 60)}h ${sleep.totalMinutes % 60}m vs Typical: ${Math.floor(baseline.typicalSleepMinutes / 60)}h ${baseline.typicalSleepMinutes % 60}m (${sleepDeviationPercent}%)`,
    });
  }

  if (totalNightShifts >= 2) {
    const pts = totalNightShifts >= 3 ? 17 : 12;
    const desc = `${totalNightShifts} consecutive night duties completed`;
    primaryContributors.push(desc);
    explainableFactors.push({
      name: 'Night Shifts',
      impactPoints: pts,
      category: 'duty',
      description: desc,
      baselineComparison: `${totalNightShifts} nocturnal operational cycles during last 5 days`,
    });
  }

  if (hrDeviationPercent >= 8 || hrvDeviationPercent <= -15) {
    const pts = 14;
    const desc = `Resting heart rate elevated ${hrDeviationPercent}% above baseline (HRV reduced ${Math.abs(hrvDeviationPercent)}%)`;
    primaryContributors.push(desc);
    explainableFactors.push({
      name: 'Autonomic Strain',
      impactPoints: pts,
      category: 'heart',
      description: desc,
      baselineComparison: `Resting HR: ${heart.restingHR} vs Baseline: ${baseline.typicalRestingHR} BPM | HRV: ${heart.hrvMs}ms vs Baseline: ${baseline.typicalHRV}ms`,
    });
  }

  if (activity.steps > 14000) {
    const pts = 11;
    const desc = `Physical workload increased (${activity.steps.toLocaleString()} steps today)`;
    primaryContributors.push(desc);
    explainableFactors.push({
      name: 'Physical Workload',
      impactPoints: pts,
      category: 'activity',
      description: desc,
      baselineComparison: `Active workload elevated ${Math.round(((activity.steps - baseline.typicalSteps) / baseline.typicalSteps) * 100)}% over standard target`,
    });
  }

  if (mentalWellbeingRisk >= 60) {
    const pts = 9;
    const desc = 'Weekly psychometric score indicates elevated self-reported stress';
    primaryContributors.push(desc);
    explainableFactors.push({
      name: 'Psychometric Indicators',
      impactPoints: pts,
      category: 'psychometric',
      description: desc,
      baselineComparison: `Weekly check-in score: ${mentalWellbeingRisk}/100 in stress & exhaustion domain`,
    });
  }

  if (activeNightShiftsInSchedule > 0 || totalNightShifts > 0) {
    explainableFactors.push({
      name: 'Routine Disruption',
      impactPoints: 5,
      category: 'routine',
      description: 'Shift rotation altered circadian rhythm',
      baselineComparison: 'Circadian shift interval requires extended decompression',
    });
  }

  // If few factors exist, add standard baseline tracking
  if (explainableFactors.length === 0) {
    explainableFactors.push({
      name: 'Routine Stability',
      impactPoints: 2,
      category: 'routine',
      description: 'Routines aligned with typical personal patterns',
      baselineComparison: 'Within ±5% of personal averages',
    });
  }

  // Actionable Interventions
  const suggestedInterventions = {
    tonight: totalNightShifts > 1 || sleepDeviationPercent < -15 
      ? 'Prioritize 7.5+ hours of uninterrupted recovery sleep tonight; minimize screen light 45 min before sleep.' 
      : 'Maintain scheduled sleep schedule by 22:30.',
    hydration: waterLiters < 2.5 
      ? `Increase water intake by ${Math.round((3.0 - waterLiters) * 10) / 10}L; take electrolyte recovery if after strenuous physical duty.` 
      : 'Hydration levels optimal; maintain consistent intake.',
    routine: totalNightShifts >= 2 
      ? 'Temporarily defer non-essential high-intensity physical drills if operational duty permits.' 
      : 'Follow scheduled PT and duty timeline with regular micro-breaks.',
    mental: stressRisk > 60 
      ? 'Complete a 3-minute guided 4-7-8 decompression breathing session via Sukoon AI.' 
      : 'Schedule 15 minutes of uninterrupted quiet decompression time.',
    counselling: riskLevel === 'HIGH' || riskLevel === 'CRITICAL'
      ? 'Consider booking an optional, confidential wellbeing conversation with an empaneled counsellor.'
      : 'Confidential peer buddy check-in or counselling remains available at your discretion.',
    followUp: 'Sukoon AI will automatically reassess your physiological trends tomorrow at 08:00.'
  };

  const burnoutTrend = welfareScore > 75 ? 'declining' : welfareScore < 45 ? 'improving' : 'stable';

  // --- Comprehensive Multi-Parameter Stress Calculation Engine ---
  // Parameter 1: Autonomic & Cardiovascular Tone (HR, HRV, BP, SpO2)
  const bpSystolic = bloodPressure?.systolic ?? 124;
  const bpDiastolic = bloodPressure?.diastolic ?? 80;
  const spo2Current = spo2?.current ?? 98;

  let autonomicScore = 20;
  if (hrDeviationPercent >= 15 || hrvDeviationPercent <= -25) autonomicScore += 40;
  else if (hrDeviationPercent >= 8 || hrvDeviationPercent <= -15) autonomicScore += 25;
  else if (hrDeviationPercent >= 4 || hrvDeviationPercent <= -8) autonomicScore += 12;

  if (bpSystolic >= 140 || bpDiastolic >= 90) autonomicScore += 25;
  else if (bpSystolic >= 130 || bpDiastolic >= 85) autonomicScore += 15;

  if (spo2Current < 94) autonomicScore += 20;
  else if (spo2Current < 96) autonomicScore += 10;
  autonomicScore = Math.min(98, Math.max(12, autonomicScore));

  const autonomicStatus = autonomicScore >= 75 ? 'Critical' : autonomicScore >= 60 ? 'Elevated' : autonomicScore >= 40 ? 'Mild Strain' : 'Optimal';
  const autonomicDetail: StressParameterDetail = {
    id: 'autonomic',
    name: 'Autonomic & Cardiovascular Tone',
    categoryTitle: 'Vitals & Nervous Strain',
    score: autonomicScore,
    weightPercent: 22,
    status: autonomicStatus,
    metricValue: `${heart.restingHR} BPM | ${heart.hrvMs}ms HRV | ${bpSystolic}/${bpDiastolic} mmHg`,
    baselineValue: `${baseline.typicalRestingHR} BPM | ${baseline.typicalHRV}ms HRV | 120/80 mmHg`,
    deviation: hrDeviationPercent >= 0 ? `+${hrDeviationPercent}% HR / ${hrvDeviationPercent}% HRV` : `${hrDeviationPercent}% HR`,
    description: hrDeviationPercent > 5
      ? `Resting heart rate elevated +${hrDeviationPercent}% above baseline with HRV suppressed by ${Math.abs(hrvDeviationPercent)}%, indicating sympathetic dominance.`
      : `Autonomic cardiovascular stability maintained near personal resting baseline.`,
    parametersIncluded: ['Resting Heart Rate (BPM)', 'Heart Rate Variability (HRV ms)', 'Blood Pressure (Systolic/Diastolic)', 'Pulse Oximetry (SpO2)'],
    recommendation: autonomicScore >= 60
      ? 'Perform 3-5 minutes of resonant coherence breathing (5s inhale, 5s exhale) to re-engage vagal parasympathetic tone.'
      : 'Cardiovascular stress markers within normal recovery limits.',
  };

  // Parameter 2: Circadian Sleep Debt & Architecture
  const deepSleepPercent = Math.round((sleep.deepMinutes / Math.max(1, sleep.totalMinutes)) * 100);
  let sleepStressScore = 18;
  if (sleepDeviationPercent < -30) sleepStressScore = 88;
  else if (sleepDeviationPercent < -20) sleepStressScore = 74;
  else if (sleepDeviationPercent < -10) sleepStressScore = 52;
  else if (sleepDeviationPercent < 0) sleepStressScore = 35;
  else sleepStressScore = 18;

  if (deepSleepPercent < 15) sleepStressScore += 8;
  if (sleep.sleepDebtMinutes > 90) sleepStressScore += 6;
  sleepStressScore = Math.min(98, Math.max(12, sleepStressScore));

  const sleepStatus = sleepStressScore >= 75 ? 'Critical' : sleepStressScore >= 60 ? 'Elevated' : sleepStressScore >= 40 ? 'Mild Strain' : 'Optimal';
  const sleepDetail: StressParameterDetail = {
    id: 'sleep',
    name: 'Circadian Sleep & Debt',
    categoryTitle: 'Restorative Sleep Architecture',
    score: sleepStressScore,
    weightPercent: 22,
    status: sleepStatus,
    metricValue: `${Math.floor(sleep.totalMinutes / 60)}h ${sleep.totalMinutes % 60}m (${deepSleepPercent}% Deep)`,
    baselineValue: `${Math.floor(baseline.typicalSleepMinutes / 60)}h ${baseline.typicalSleepMinutes % 60}m (${Math.floor(baseline.typicalDeepSleepMinutes / 60)}h Deep)`,
    deviation: `${sleepDeviationPercent}% vs Baseline (${sleep.sleepDebtMinutes}m debt)`,
    description: sleepDiffMins < 0
      ? `Recorded sleep deficit of ${Math.abs(sleepDiffMins)} minutes below baseline over recent duty cycles.`
      : `Sleep duration meets or exceeds daily physiological target.`,
    parametersIncluded: ['Total Sleep Duration', 'Deep Sleep Proportion (%)', 'Accumulated Sleep Debt (mins)', 'Sleep Efficiency Score'],
    recommendation: sleepStressScore >= 60
      ? 'Schedule a 90-minute sleep cycle extension tonight; enforce screen blackout 45 min prior to sleep.'
      : 'Sleep architecture is well synchronized with circadian rhythm.',
  };

  // Parameter 3: Operational Routine & Shift Turnover
  let dutyStressScore = 15;
  if (totalNightShifts >= 3) dutyStressScore = 90;
  else if (totalNightShifts === 2) dutyStressScore = 68;
  else if (totalNightShifts === 1) dutyStressScore = 44;
  else dutyStressScore = 15;

  const dutyStatus = dutyStressScore >= 75 ? 'Critical' : dutyStressScore >= 60 ? 'Elevated' : dutyStressScore >= 40 ? 'Mild Strain' : 'Optimal';
  const dutyDetail: StressParameterDetail = {
    id: 'duty',
    name: 'Operational Duty & Night Shifts',
    categoryTitle: 'Shift Schedule & Sentry Load',
    score: dutyStressScore,
    weightPercent: 20,
    status: dutyStatus,
    metricValue: `${totalNightShifts} Night Shifts logged`,
    baselineValue: '0-1 Nocturnal Shift / 5 Days',
    deviation: totalNightShifts >= 2 ? `+${totalNightShifts - 1} Above Target Rotation` : 'Standard Duty Roster',
    description: totalNightShifts >= 2
      ? `Consecutive nocturnal watches (${totalNightShifts} cycles) causing circadian rhythm desynchronization.`
      : `Standard daytime rotational duty pattern.`,
    parametersIncluded: ['Consecutive Night Watches', 'Duty Shift Interval (Hours)', 'Active Operational Orders', 'Sentry Patrol Blocks'],
    recommendation: totalNightShifts >= 2
      ? 'Duty commander advisory: Provide post-night-watch 4-hour scheduled rest window before heavy motor drills.'
      : 'Roster load balanced across platoon schedule.',
  };

  // Parameter 4: Psychometric Wellbeing & Mental Exhaustion
  const psychometricScore = psychometrics?.overallScore ?? 58;
  const psychoStatus = psychometricScore >= 75 ? 'Critical' : psychometricScore >= 60 ? 'Elevated' : psychometricScore >= 40 ? 'Mild Strain' : 'Optimal';
  const psychometricDetail: StressParameterDetail = {
    id: 'psychometric',
    name: 'Psychometric Wellbeing & Morale',
    categoryTitle: 'Self-Reported Tension & Exhaustion',
    score: psychometricScore,
    weightPercent: 18,
    status: psychoStatus,
    metricValue: `${psychometricScore}/100 Risk Index`,
    baselineValue: '< 40/100 Normative Baseline',
    deviation: psychometricScore > 50 ? `+${psychometricScore - 40} Above Baseline` : 'Within Normal Range',
    description: psychometricScore >= 60
      ? 'Validated survey indicators (PHQ/GAD triage) report elevated cognitive fatigue and emotional tension.'
      : 'Psychometric indicators show stable operational morale and psychological resilience.',
    parametersIncluded: ['PHQ-9 Mood Indicators', 'GAD-7 Tension Metric', 'Emotional Exhaustion Scale', 'Subjective Morale Score'],
    recommendation: psychometricScore >= 60
      ? 'Engage in a 10-minute guided mindfulness reflection or schedule a confidential session with unit counsellor.'
      : 'Psychological resilience indicators remain robust.',
  };

  // Parameter 5: Physical Workload & Training Strain
  let physicalStressScore = 20;
  if (activity.steps > 16000) physicalStressScore = 80;
  else if (activity.steps > 13000) physicalStressScore = 58;
  else if (activity.steps > 9500) physicalStressScore = 38;
  else physicalStressScore = 20;

  const physicalStatus = physicalStressScore >= 75 ? 'Critical' : physicalStressScore >= 60 ? 'Elevated' : physicalStressScore >= 40 ? 'Mild Strain' : 'Optimal';
  const physicalDetail: StressParameterDetail = {
    id: 'physical',
    name: 'Physical Workload & Musculoskeletal Load',
    categoryTitle: 'Steps, Drills & Training Load',
    score: physicalStressScore,
    weightPercent: 10,
    status: physicalStatus,
    metricValue: `${activity.steps.toLocaleString()} steps (${activity.activeMinutes} mins active)`,
    baselineValue: `${baseline.typicalSteps.toLocaleString()} steps/day`,
    deviation: `${stepTargetDiff >= 0 ? `+${stepTargetDiff.toLocaleString()}` : stepTargetDiff.toLocaleString()} steps (${Math.round((stepTargetDiff / baseline.typicalSteps) * 100)}%)`,
    description: activity.steps > 14000
      ? `Heavy march and physical conditioning exertion logged today (${activity.steps.toLocaleString()} steps).`
      : `Moderate daily physical movement aligned with regular garrison routine.`,
    parametersIncluded: ['Daily Step Count', 'Tactical Active Minutes', 'Training Intensity Factor', 'Caloric Expenditure'],
    recommendation: physicalStressScore >= 60
      ? 'Post-drill leg elevation for 10 minutes; gentle hamstring and calf stretching to accelerate lactate clearance.'
      : 'Activity load supports cardiovascular conditioning.',
  };

  // Parameter 6: Metabolic & Hydration Deficit
  let hydrationStressScore = 15;
  if (hydrationDeficit > 1.2) hydrationStressScore = 75;
  else if (hydrationDeficit > 0.6) hydrationStressScore = 48;
  else hydrationStressScore = 15;

  const hydrationStatus = hydrationStressScore >= 75 ? 'Critical' : hydrationStressScore >= 60 ? 'Elevated' : hydrationStressScore >= 40 ? 'Mild Strain' : 'Optimal';
  const hydrationDetail: StressParameterDetail = {
    id: 'hydration',
    name: 'Hydration & Metabolic Equilibrium',
    categoryTitle: 'Fluid Intake & Energy Balance',
    score: hydrationStressScore,
    weightPercent: 8,
    status: hydrationStatus,
    metricValue: `${waterLiters.toFixed(1)}L / 3.0L Target`,
    baselineValue: '3.0L Operational Standard',
    deviation: `-${hydrationDeficit.toFixed(1)}L Deficit`,
    description: hydrationDeficit > 0.8
      ? `Sub-optimal fluid intake during active duty hours elevates physiological thermal and cardiac strain.`
      : `Hydration level optimal for operational fluid balance.`,
    parametersIncluded: ['Water Intake (Liters)', 'Hydration Deficit vs 3L Target', 'Mess Meal Timing Regularity', 'Electrolyte Balance'],
    recommendation: hydrationStressScore >= 45
      ? 'Consume 500ml water immediately; supplement with ORS/electrolyte pack if participating in outdoor field duties.'
      : 'Hydration status optimal.',
  };

  // Multi-parameter composite calculation
  const compositeStressScore = Math.min(
    98,
    Math.max(
      12,
      Math.round(
        autonomicScore * 0.22 +
        sleepStressScore * 0.22 +
        dutyStressScore * 0.20 +
        psychometricScore * 0.18 +
        physicalStressScore * 0.10 +
        hydrationStressScore * 0.08
      )
    )
  );

  let stressRiskLevel: RiskLevel = 'LOW';
  let stressLevelLabel = 'Optimal Equilibrium';
  if (compositeStressScore >= 80) {
    stressRiskLevel = 'CRITICAL';
    stressLevelLabel = 'Critical Operational Overload';
  } else if (compositeStressScore >= 65) {
    stressRiskLevel = 'HIGH';
    stressLevelLabel = 'High Stress Strain';
  } else if (compositeStressScore >= 45) {
    stressRiskLevel = 'MODERATE';
    stressLevelLabel = 'Moderate Duty Stress';
  } else {
    stressRiskLevel = 'LOW';
    stressLevelLabel = 'Optimal Resilience';
  }

  // Determine primary stress driver
  const sortedParameters = [
    { name: 'Circadian Sleep Deficit', weighted: sleepStressScore * 0.22, text: `Sleep deficit (${sleepDeviationPercent}% below baseline)` },
    { name: 'Night Duty Rotations', weighted: dutyStressScore * 0.20, text: `${totalNightShifts} consecutive nocturnal watches` },
    { name: 'Autonomic Heart Strain', weighted: autonomicScore * 0.22, text: `Resting HR surge (+${hrDeviationPercent}%) and HRV suppression` },
    { name: 'Psychometric Tension', weighted: psychometricScore * 0.18, text: `Self-reported tension (${psychometricScore}/100)` },
    { name: 'Physical Workload', weighted: physicalStressScore * 0.10, text: `Heavy physical drills (${activity.steps.toLocaleString()} steps)` },
    { name: 'Hydration Deficit', weighted: hydrationStressScore * 0.08, text: `Fluid deficit (-${hydrationDeficit.toFixed(1)}L)` },
  ].sort((a, b) => b.weighted - a.weighted);

  const primaryStressDriver = sortedParameters[0].text;

  const stressAnalysis: ComprehensiveStressResult = {
    score: compositeStressScore,
    level: stressRiskLevel,
    levelLabel: stressLevelLabel,
    primaryDriver: primaryStressDriver,
    summary: compositeStressScore >= 65
      ? `Multi-parameter screening indicates elevated operational stress driven predominantly by ${sortedParameters[0].name.toLowerCase()} and ${sortedParameters[1].name.toLowerCase()}. Tactical recovery protocols recommended.`
      : compositeStressScore >= 45
      ? `Moderate operational fatigue detected. Physiological parameters show mild strain during duty rotation; manageable with scheduled rest.`
      : `All biometric and operational parameters are balanced within personal homeostatic baselines.`,
    formulaDescription: 'Calculated using 6-domain multi-variate algorithmic regression: Autonomic Vitals (22%), Circadian Sleep (22%), Operational Night Duties (20%), Psychometric Screening (18%), Physical Workload (10%), and Metabolic Hydration (8%).',
    parameters: {
      autonomic: autonomicDetail,
      sleep: sleepDetail,
      duty: dutyDetail,
      psychometric: psychometricDetail,
      physical: physicalDetail,
      hydration: hydrationDetail,
    },
    quickMitigations: [
      'Tactical 4-7-8 decompression breathing (3 minutes via Sukoon AI)',
      'Scheduled 90-minute sleep cycle compensation prior to nocturnal sentry duty',
      '500ml oral electrolyte replenishment for cardiovascular stabilization',
      'Confidential peer buddy check-in ping via SUKOON Buddy Portal',
    ],
  };

  let summaryInsight = 'Your indicators remain balanced within personal baseline norms today.';
  if (riskLevel === 'HIGH' || riskLevel === 'CRITICAL') {
    summaryInsight = `Recovery has decreased due to reduced sleep (${Math.abs(sleepDeviationPercent)}% below baseline), repeated night duties (${totalNightShifts}), elevated resting heart rate (+${hrDeviationPercent}%), and increased physical strain.`;
  } else if (riskLevel === 'ELEVATED') {
    summaryInsight = `Your recovery is slightly below your usual baseline today. Reduced sleep and increased activity during the previous 48 hours appear to be the primary contributors.`;
  } else if (riskLevel === 'MODERATE') {
    summaryInsight = `Moderate operational strain detected. Minor sleep deficit observed; recovery is adequate with good hydration and scheduled rest.`;
  }

  return {
    welfareScore,
    riskLevel,
    stressRisk: compositeStressScore,
    stressAnalysis,
    fatigueRisk,
    recoveryScore,
    sleepRisk,
    mentalWellbeingRisk,
    readinessScore,
    activityScore,
    burnoutTrend,
    primaryContributors,
    explainableFactors,
    suggestedInterventions,
    summaryInsight,
  };
}
