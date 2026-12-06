import {
  UserProfile,
  SleepRecord,
  SpO2Record,
  BloodPressureRecord,
  HeartMetrics,
  ActivityRecord,
  MealItem,
  RoutineTimeBlock,
  HabitItem,
  TaskItem,
  GoalItem,
  ExpenseItem,
  PsychometricQuestion,
  PsychometricReport,
  Counsellor,
  CounsellingAppointment,
  ConfidentialReport,
  CommunityMessage,
  NotificationItem,
  AuditLogEntry,
} from '../types';

// Army Demo Personnel (The Hero SIH Demonstration Persona)
export const DEMO_USER_ARJUN: UserProfile = {
  id: 'usr_arjun_singh',
  name: 'Capt. Arjun Singh',
  serviceId: 'IC-78921K',
  force: 'army',
  rank: 'Captain',
  unit: '14 Rajputana Rifles, Northern Command',
  age: 29,
  gender: 'male',
  phone: '+91 98765 43210',
  email: 'arjun.singh@army.nic.in',
  role: 'personnel',
  emergencyContact: {
    name: 'Sunita Singh',
    relationship: 'Mother',
    phone: '+91 98765 11223',
  },
  buddy: {
    id: 'usr_vikram_batra',
    name: 'Capt. Vikram Rana',
    rank: 'Captain',
    force: 'army',
    status: 'active',
    lastCheckIn: 'Today, 07:30 AM',
  },
  familyContact: {
    name: 'Pooja Singh',
    relationship: 'Spouse',
    phone: '+91 98765 99887',
    sharingApproved: true,
  },
  baseline: {
    typicalSleepMinutes: 395, // 6h 35m
    typicalRestingHR: 58,
    typicalHRV: 61,
    typicalSteps: 11000,
    typicalDeepSleepMinutes: 85,
    typicalBedtime: '22:30',
  },
};

// Navy Demo Personnel
export const DEMO_USER_ROHAN: UserProfile = {
  id: 'usr_rohan_mehta',
  name: 'Lt. Rohan Mehta',
  serviceId: 'NV-45012M',
  force: 'navy',
  rank: 'Lieutenant',
  unit: 'INS Vikrant, Western Naval Fleet',
  age: 27,
  gender: 'male',
  phone: '+91 98111 22334',
  email: 'rohan.mehta@navy.gov.in',
  role: 'personnel',
  emergencyContact: {
    name: 'Anil Mehta',
    relationship: 'Father',
    phone: '+91 98111 55667',
  },
  buddy: {
    id: 'usr_sameer_joshi',
    name: 'Lt. Sameer Joshi',
    rank: 'Lieutenant',
    force: 'navy',
    status: 'active',
    lastCheckIn: 'Yesterday, 21:00',
  },
  familyContact: {
    name: 'Ananya Mehta',
    relationship: 'Sister',
    phone: '+91 98111 88990',
    sharingApproved: true,
  },
  baseline: {
    typicalSleepMinutes: 400, // 6h 40m
    typicalRestingHR: 60,
    typicalHRV: 58,
    typicalSteps: 10000,
    typicalDeepSleepMinutes: 80,
    typicalBedtime: '23:00',
  },
};

// Air Force Demo Personnel
export const DEMO_USER_ADITI: UserProfile = {
  id: 'usr_aditi_sharma',
  name: 'Flt Lt. Aditi Sharma',
  serviceId: 'AF-33291F',
  force: 'air_force',
  rank: 'Flight Lieutenant',
  unit: 'No. 7 Squadron, Western Air Command',
  age: 28,
  gender: 'female',
  phone: '+91 98222 33445',
  email: 'aditi.sharma@iaf.nic.in',
  role: 'personnel',
  emergencyContact: {
    name: 'Col. K. K. Sharma (Retd)',
    relationship: 'Father',
    phone: '+91 98222 77889',
  },
  buddy: {
    id: 'usr_neha_verma',
    name: 'Flt Lt. Neha Rao',
    rank: 'Flight Lieutenant',
    force: 'air_force',
    status: 'active',
    lastCheckIn: 'Today, 08:15 AM',
  },
  familyContact: {
    name: 'Rajesh Sharma',
    relationship: 'Brother',
    phone: '+91 98222 44556',
    sharingApproved: true,
  },
  baseline: {
    typicalSleepMinutes: 410, // 6h 50m
    typicalRestingHR: 56,
    typicalHRV: 64,
    typicalSteps: 9500,
    typicalDeepSleepMinutes: 90,
    typicalBedtime: '22:15',
  },
};

// Police Demo Personnel
export const DEMO_USER_KABIR: UserProfile = {
  id: 'usr_kabir_verma',
  name: 'Inspector Kabir Verma',
  serviceId: 'DL-POL-9921',
  force: 'police',
  rank: 'Inspector',
  unit: 'South-West Zone, Special Operations Wing',
  age: 34,
  gender: 'male',
  phone: '+91 98333 44556',
  email: 'kabir.verma@delhipolice.gov.in',
  role: 'personnel',
  emergencyContact: {
    name: 'Rekha Verma',
    relationship: 'Spouse',
    phone: '+91 98333 88990',
  },
  buddy: {
    id: 'usr_amit_kumar',
    name: 'Sub-Inspector Amit Kumar',
    rank: 'Sub-Inspector',
    force: 'police',
    status: 'active',
    lastCheckIn: 'Yesterday, 22:45',
  },
  familyContact: {
    name: 'Rekha Verma',
    relationship: 'Spouse',
    phone: '+91 98333 88990',
    sharingApproved: true,
  },
  baseline: {
    typicalSleepMinutes: 380, // 6h 20m
    typicalRestingHR: 62,
    typicalHRV: 52,
    typicalSteps: 12000,
    typicalDeepSleepMinutes: 75,
    typicalBedtime: '23:30',
  },
};

// Sleep Record for Capt. Arjun (Reduced sleep 5h 12m, high sleep debt)
export const INITIAL_SLEEP_ARJUN: SleepRecord = {
  date: '2026-09-05',
  totalMinutes: 312, // 5h 12m (-26% from baseline 6h 35m)
  remMinutes: 74,    // 1h 14m
  deepMinutes: 66,   // 1h 06m
  lightMinutes: 142, // 2h 22m
  awakeMinutes: 30,
  bedTime: '01:15',
  wakeTime: '06:27',
  efficiency: 78,
  consistency: 64,
  sleepDebtMinutes: 83,
  score: 61,
  stages: [
    { time: '01:15', stage: 'awake' },
    { time: '01:35', stage: 'light' },
    { time: '02:10', stage: 'deep' },
    { time: '02:50', stage: 'light' },
    { time: '03:15', stage: 'rem' },
    { time: '03:45', stage: 'light' },
    { time: '04:10', stage: 'deep' },
    { time: '04:45', stage: 'light' },
    { time: '05:20', stage: 'rem' },
    { time: '05:55', stage: 'light' },
    { time: '06:15', stage: 'awake' },
  ],
};

export const INITIAL_SPO2_ARJUN: SpO2Record = {
  id: 'spo2_01',
  timestamp: 'Today, 07:10 AM',
  current: 97,
  min: 94,
  max: 99,
  avg: 97.2,
};

export const INITIAL_BP_ARJUN: BloodPressureRecord = {
  id: 'bp_01',
  timestamp: 'Today, 07:15 AM',
  systolic: 126,
  diastolic: 82,
  pulse: 68,
};

export const INITIAL_HEART_ARJUN: HeartMetrics = {
  currentHR: 71,
  restingHR: 68, // Baseline 58 BPM (+17%)
  baselineHR: 58,
  hrvMs: 42,     // Baseline 61 ms (-31%)
  baselineHrvMs: 61,
  history24h: [
    { time: '00:00', hr: 64 },
    { time: '02:00', hr: 62 },
    { time: '04:00', hr: 60 },
    { time: '06:00', hr: 68 },
    { time: '08:00', hr: 82 },
    { time: '10:00', hr: 94 },
    { time: '12:00', hr: 88 },
    { time: '14:00', hr: 76 },
    { time: '16:00', hr: 85 },
    { time: '18:00', hr: 92 },
    { time: '20:00', hr: 78 },
    { time: '22:00', hr: 71 },
  ],
};

export const INITIAL_ACTIVITY_ARJUN: ActivityRecord = {
  date: '2026-09-05',
  steps: 17420,
  stepGoal: 10000,
  distanceKm: 12.8,
  activeMinutes: 81,
  activeMinutesGoal: 45,
  caloriesBurned: 718,
  trainingLoad: 'High',
  exerciseSessions: [
    { type: 'Morning PT & Drill', durationMins: 45, intensity: 'High' },
    { type: 'Patrol Movement', durationMins: 36, intensity: 'Moderate' },
  ],
};

export const INITIAL_ROUTINE_ARJUN: RoutineTimeBlock[] = [
  { id: 'rt_1', title: 'Wake Up & Hydration', startTime: '05:30', endTime: '06:00', category: 'personal', completed: true },
  { id: 'rt_2', title: 'Unit Morning PT & Conditioning', startTime: '06:00', endTime: '07:15', category: 'pt', completed: true },
  { id: 'rt_3', title: 'Troop Breakfast (Mess)', startTime: '07:30', endTime: '08:00', category: 'meal', completed: true },
  { id: 'rt_4', title: 'Company Roll Call & Duty Briefing', startTime: '08:00', endTime: '09:00', category: 'duty', completed: true },
  { id: 'rt_5', title: 'Sector Perimeter Inspection', startTime: '09:00', endTime: '13:00', category: 'duty', completed: true },
  { id: 'rt_6', title: 'Lunch & Rest Period', startTime: '13:00', endTime: '14:00', category: 'meal', completed: true },
  { id: 'rt_7', title: 'Equipment Maintenance & Debrief', startTime: '14:00', endTime: '17:30', category: 'duty', completed: false },
  { id: 'rt_8', title: 'Personal Time / Quiet Decompression', startTime: '18:00', endTime: '19:30', category: 'personal', completed: false },
  { id: 'rt_9', title: 'Mess Dinner', startTime: '20:00', endTime: '20:45', category: 'meal', completed: false },
  { id: 'rt_10', title: 'Family Call (Wife & Home)', startTime: '21:00', endTime: '21:30', category: 'personal', completed: false },
  { id: 'rt_11', title: 'Night Watch Sentry Shift #3', startTime: '23:00', endTime: '03:00', category: 'night_duty', completed: false, isNightShift: true },
];

export const INITIAL_MEALS_ARJUN: MealItem[] = [
  { id: 'm_1', name: 'Eggs, Dal, 3 Rotis & Fruit', mealType: 'breakfast', calories: 620, proteinG: 34, carbsG: 75, fatG: 18, fiberG: 8, time: '07:35 AM', isMessMeal: true },
  { id: 'm_2', name: 'Mess Thali: Paneer, Rajma, Rice, Curd', mealType: 'lunch', calories: 820, proteinG: 38, carbsG: 105, fatG: 24, fiberG: 12, time: '01:15 PM', isMessMeal: true },
  { id: 'm_3', name: 'Roasted Chana & Lemon Water', mealType: 'snack', calories: 180, proteinG: 10, carbsG: 22, fatG: 4, fiberG: 5, time: '05:15 PM', isMessMeal: false },
];

export const INITIAL_HABITS_ARJUN: HabitItem[] = [
  { id: 'h_1', title: 'Drink 3L Hydration', category: 'Health', frequency: 'daily', streakDays: 14, completedToday: true, weeklyHistory: [true, true, true, true, true, true, true] },
  { id: 'h_2', title: '5-Min Quiet Breathing', category: 'Mental', frequency: 'daily', streakDays: 6, completedToday: false, weeklyHistory: [true, true, true, true, false, true, false] },
  { id: 'h_3', title: 'Call Family Daily', category: 'Relationship', frequency: 'daily', streakDays: 21, completedToday: false, weeklyHistory: [true, true, true, true, true, true, false] },
  { id: 'h_4', title: 'Evening Post-Duty Stretch', category: 'Recovery', frequency: 'daily', streakDays: 4, completedToday: false, weeklyHistory: [false, true, true, true, true, false, false] },
  { id: 'h_5', title: 'Sleep Before 23:00 (When Off-Duty)', category: 'Sleep', frequency: 'daily', streakDays: 2, completedToday: false, weeklyHistory: [false, false, false, true, true, false, false] },
];

export const INITIAL_TASKS_ARJUN: TaskItem[] = [
  { id: 't_1', title: 'Inspect night sentry outpost logs', priority: 'high', category: 'Duty', deadline: 'Today, 18:00', completed: false },
  { id: 't_2', title: 'Complete Sukoon Weekly Wellbeing Check-in', priority: 'medium', category: 'Welfare', deadline: 'Today, 20:00', completed: false },
  { id: 't_3', title: 'Submit unit ration inventory review', priority: 'low', category: 'Admin', deadline: 'Tomorrow, 12:00', completed: true },
  { id: 't_4', title: 'Pick up medical supplement from MI Room', priority: 'medium', category: 'Health', deadline: 'Today, 16:30', completed: false },
];

export const INITIAL_GOALS_ARJUN: GoalItem[] = [
  { id: 'g_1', title: 'Reach 7.0h Consistent Recovery Sleep', category: 'weekly', target: '7.0 hrs avg', progressPercent: 62, deadline: 'Sep 10' },
  { id: 'g_2', title: 'Complete 30-Day Hydration Streak', category: 'monthly', target: '30 consecutive days', progressPercent: 47, deadline: 'Sep 21' },
  { id: 'g_3', title: 'Biannual Battle Physical Efficiency Test (BPET) Excellence', category: 'long_term', target: 'Score > 95%', progressPercent: 84, deadline: 'Nov 15' },
];

export const INITIAL_EXPENSES_ARJUN: ExpenseItem[] = [
  { id: 'exp_1', title: 'Family remittance', amount: 35000, category: 'Family', date: '2026-09-01' },
  { id: 'exp_2', title: 'Mess & Canteen bill', amount: 4850, category: 'Food', date: '2026-09-03' },
  { id: 'exp_3', title: 'Running shoes & socks (CSD)', amount: 2400, category: 'Shopping', date: '2026-09-04' },
  { id: 'exp_4', title: 'Mobile recharge & OTT', amount: 899, category: 'Bills', date: '2026-09-02' },
];

export const PSYCHOMETRIC_QUESTIONS: PsychometricQuestion[] = [
  {
    id: 1,
    category: 'mental_exhaustion',
    question: 'How mentally exhausted or drained have you felt by the end of your duty shifts this week?',
    options: [
      { label: '0 — Not at all', value: 0 },
      { label: '1 — Slightly', value: 1 },
      { label: '2 — Moderately', value: 2 },
      { label: '3 — Highly', value: 3 },
      { label: '4 — Extremely', value: 4 },
    ],
  },
  {
    id: 2,
    category: 'stress',
    question: 'How frequently have you experienced feelings of tension, irritability, or overwhelm this week?',
    options: [
      { label: '0 — Never', value: 0 },
      { label: '1 — Rarely', value: 1 },
      { label: '2 — Sometimes', value: 2 },
      { label: '3 — Often', value: 3 },
      { label: '4 — Almost Constantly', value: 4 },
    ],
  },
  {
    id: 3,
    category: 'sleep',
    question: 'How satisfied are you with the restorative quality of your sleep over the past 7 days?',
    options: [
      { label: '0 — Very Satisfied (Restored)', value: 0 },
      { label: '1 — Mostly Satisfied', value: 1 },
      { label: '2 — Moderately Unrested', value: 2 },
      { label: '3 — Very Unrested', value: 3 },
      { label: '4 — Severely Sleep Deprived', value: 4 },
    ],
  },
  {
    id: 4,
    category: 'workload',
    question: 'Do you feel operational duties and shift schedules have allowed you sufficient time to recover?',
    options: [
      { label: '0 — Ample recovery time', value: 0 },
      { label: '1 — Sufficient most days', value: 1 },
      { label: '2 — Marginal / tight recovery', value: 2 },
      { label: '3 — Insufficient recovery', value: 3 },
      { label: '4 — No recovery at all', value: 4 },
    ],
  },
  {
    id: 5,
    category: 'isolation',
    question: 'How often have you felt isolated, disconnected, or unable to confide in someone you trust?',
    options: [
      { label: '0 — Never felt isolated', value: 0 },
      { label: '1 — Seldom', value: 1 },
      { label: '2 — Occasionally', value: 2 },
      { label: '3 — Frequently', value: 3 },
      { label: '4 — Severely isolated', value: 4 },
    ],
  },
  {
    id: 6,
    category: 'family',
    question: 'Are personal or family concerns back home causing noticeable mental worry during your duty?',
    options: [
      { label: '0 — No concern', value: 0 },
      { label: '1 — Minor passing thought', value: 1 },
      { label: '2 — Moderate worry', value: 2 },
      { label: '3 — Significant distraction', value: 3 },
      { label: '4 — Extreme distress', value: 4 },
    ],
  },
  {
    id: 7,
    category: 'motivation',
    question: 'How would you rate your daily energy and enthusiasm for physical training and routine tasks?',
    options: [
      { label: '0 — High energy & motivation', value: 0 },
      { label: '1 — Good energy', value: 1 },
      { label: '2 — Pushing through with effort', value: 2 },
      { label: '3 — Low energy / sluggish', value: 3 },
      { label: '4 — Complete apathy / depletion', value: 4 },
    ],
  },
  {
    id: 8,
    category: 'support',
    question: 'How supported do you feel by your unit peer group, buddy, and immediate supervisory chain?',
    options: [
      { label: '0 — Strongly supported', value: 0 },
      { label: '1 — Well supported', value: 1 },
      { label: '2 — Moderately supported', value: 2 },
      { label: '3 — Somewhat unsupported', value: 3 },
      { label: '4 — Completely unsupported', value: 4 },
    ],
  },
];

export const INITIAL_PSYCHOMETRIC_REPORT: PsychometricReport = {
  id: 'psy_rep_0905',
  date: '2026-09-05',
  overallScore: 78, // High stress indicators
  riskLevel: 'HIGH',
  subCategories: {
    stress: 76,
    exhaustion: 82,
    sleepSatisfaction: 79,
    workload: 85,
    isolation: 45,
    morale: 62,
  },
  keyObservations: [
    'Mental exhaustion scored in upper quartile, correlating with 3 consecutive night duties.',
    'Sleep restoration satisfaction has deteriorated by 28% compared to baseline.',
    'Workload perception reflects cumulative operational pace in northern sector.',
    'Peer buddy connection remains active; sense of unit support is preserved.',
  ],
  recommendations: [
    'Schedule a protected 8-hour sleep window upon completion of current rotational shift.',
    'Utilize the Sukoon AI 3-minute guided decompression prior to sleep.',
    'Optional: book a confidential check-in session with Dr. Nikhil Kapoor (Empaneled Military Stress Counsellor).',
  ],
};

export const DEMO_COUNSELLORS: Counsellor[] = [
  {
    id: 'coun_1',
    name: 'Dr. Meera Rao',
    qualification: 'M.Phil (Clinical Psychology), NIMHANS',
    specialization: 'Workplace Stress, Operational Burnout & Adaptation',
    forcesServed: ['army', 'navy', 'air_force', 'police'],
    languages: ['Hindi', 'English', 'Marathi'],
    rating: 4.9,
    availableNext: 'Today at 16:30',
    avatarUrl: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=300&q=80',
    bio: 'Over 12 years supporting uniformed personnel dealing with high-stress postings, shift rotations, and family separation adjustment.',
  },
  {
    id: 'coun_2',
    name: 'Dr. Nikhil Kapoor',
    qualification: 'MD (Psychiatry), Ex-Armed Forces Medical Services',
    specialization: 'High-Altitude Stress, Field Fatigue & Critical Incident Support',
    forcesServed: ['army', 'air_force'],
    languages: ['Hindi', 'English', 'Punjabi'],
    rating: 4.95,
    availableNext: 'Tomorrow at 10:00',
    avatarUrl: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=300&q=80',
    bio: 'Former military welfare specialist with deep operational understanding of forward battalion schedules and sentry duty fatigue.',
  },
  {
    id: 'coun_3',
    name: 'Dr. Sana Ahmed',
    qualification: 'Ph.D. in Applied Psychology, Delhi University',
    specialization: 'Women in Uniform, Family Welfare & Relationship Resilience',
    forcesServed: ['police', 'army', 'air_force', 'navy'],
    languages: ['Hindi', 'English', 'Urdu'],
    rating: 4.88,
    availableNext: 'Today at 18:00',
    avatarUrl: 'https://images.unsplash.com/photo-1594824813501-489582d02c84?auto=format&fit=crop&w=300&q=80',
    bio: 'Specialist in supporting women officers, dual-career military couples, and personnel navigating prolonged family postings.',
  },
  {
    id: 'coun_4',
    name: 'Dr. Rajesh Iyer',
    qualification: 'M.Sc. Clinical Psychology, Tata Institute of Social Sciences',
    specialization: 'Police Stress, Crowd-Control Strain & Night Beat Fatigue',
    forcesServed: ['police'],
    languages: ['Hindi', 'English', 'Tamil'],
    rating: 4.85,
    availableNext: 'Tomorrow at 14:00',
    avatarUrl: 'https://images.unsplash.com/photo-1537368910025-700350fe46c7?auto=format&fit=crop&w=300&q=80',
    bio: 'Dedicated to urban and highway police welfare, handling chronic patrol sleep deficits and high-stakes emergency stress.',
  },
];

export const INITIAL_APPOINTMENTS: CounsellingAppointment[] = [
  {
    id: 'apt_101',
    counsellorId: 'coun_2',
    counsellorName: 'Dr. Nikhil Kapoor',
    date: '2026-09-07',
    time: '11:00 AM',
    concernCategory: 'Workplace Stress & Night Duty Recovery',
    isAnonymousInitial: false,
    status: 'confirmed',
    notes: 'Voluntary check-in on sustained sleep deficit and recovery optimization.',
  },
];

export const INITIAL_CONFIDENTIAL_REPORTS: ConfidentialReport[] = [
  {
    caseId: 'SUK-24031',
    category: 'Welfare Concern',
    mode: 'anonymous',
    description: 'Repeated back-to-back 14-hour guard shifts scheduled in sub-sector without mandatory 8-hour recovery interval.',
    date: '2026-09-02',
    urgency: 'urgent',
    status: 'Under Review',
    timeline: [
      { status: 'Submitted', timestamp: 'Sep 02, 14:10', note: 'Encrypted submission registered with Case ID SUK-24031' },
      { status: 'Received', timestamp: 'Sep 02, 15:30', note: 'Acknowledged by Central Welfare Review Board' },
      { status: 'Under Review', timestamp: 'Sep 03, 10:00', note: 'Dispatched to Zonal Welfare Inspector for roster audit' },
    ],
    contactPreference: 'Encrypted Sukoon Case Portal Only',
  },
];

export const COMMUNITY_MESSAGES: CommunityMessage[] = [
  {
    id: 'cm_1',
    groupId: 'army',
    authorName: 'Capt. R. Deshmukh',
    authorRank: 'Captain',
    authorForce: 'army',
    isModerator: true,
    content: 'Reminder to all platoons: When on rotating sentry duties, prioritize 20-minute power naps and hydration before your shift starts. Look out for your buddy.',
    timestamp: '2 hours ago',
    likes: 28,
    isLiked: true,
  },
  {
    id: 'cm_2',
    groupId: 'army',
    authorName: 'Subedar M. Rawat',
    authorRank: 'Subedar',
    authorForce: 'army',
    content: 'Good session on mindful recovery breathing organized at the welfare hall today. Very practical for decompression after long field patrols.',
    timestamp: '4 hours ago',
    likes: 19,
    isLiked: false,
  },
  {
    id: 'cm_3',
    groupId: 'wellbeing',
    authorName: 'Dr. Meera Rao',
    authorRank: 'Welfare Consultant',
    isModerator: true,
    content: 'Sleep Tip: If your sleep is interrupted during night shifts, darken your quarters completely and keep room temperature cool. Even 90 minutes of consolidated sleep cycles helps reset your HRV.',
    timestamp: 'Yesterday',
    likes: 45,
    isLiked: true,
  },
];

export const INITIAL_NOTIFICATIONS: NotificationItem[] = [
  {
    id: 'notif_1',
    title: 'Welfare Risk Early Warning',
    message: 'Your sleep has remained below your baseline for three consecutive days (5h 12m vs 6h 35m). Prioritize recovery tonight.',
    timestamp: '15 mins ago',
    category: 'alert',
    read: false,
  },
  {
    id: 'notif_2',
    title: 'Weekly Psychometric Check-in Due',
    message: 'Your 3-minute weekly wellbeing questionnaire is due today. Complete it to keep your personal trend updated.',
    timestamp: '2 hours ago',
    category: 'health',
    read: false,
  },
  {
    id: 'notif_3',
    title: 'Buddy Check-in Request',
    message: 'Your nominated buddy Capt. Vikram Rana completed morning check-in. Tap to send status.',
    timestamp: '4 hours ago',
    category: 'buddy',
    read: true,
  },
  {
    id: 'notif_4',
    title: 'Counselling Appointment Reminder',
    message: 'Confidential appointment with Dr. Nikhil Kapoor scheduled for Sep 7 at 11:00 AM.',
    timestamp: 'Yesterday',
    category: 'counselling',
    read: true,
  },
];

export const AUDIT_LOGS: AuditLogEntry[] = [
  {
    id: 'aud_1',
    timestamp: 'Sep 05, 07:15 AM',
    actor: 'Sukoon Welfare Engine',
    action: 'Automated Baseline Recalculation',
    details: 'Computed 72h physiological deviation and stress score update',
    authorized: true,
  },
  {
    id: 'aud_2',
    timestamp: 'Sep 04, 21:00',
    actor: 'Capt. Arjun Singh',
    action: 'Family Status Shared',
    details: 'Shared status: "🟢 Doing Well" with spouse Pooja Singh',
    authorized: true,
  },
  {
    id: 'aud_3',
    timestamp: 'Sep 03, 11:30',
    actor: 'Dr. Nikhil Kapoor',
    action: 'Authorized Wellbeing Summary Access',
    details: 'Consulted user-approved sleep and workload trend context for scheduled session',
    authorized: true,
  },
  {
    id: 'aud_4',
    timestamp: 'Sep 02, 14:10',
    actor: 'Confidential Reporting Gate',
    action: 'Encrypted Report Dispatched',
    details: 'Case SUK-24031 logged via zero-knowledge anonymous pipeline',
    authorized: true,
  },
];

// Aggregated anonymized Command Dashboard data
export const COMMAND_UNIT_METRICS = {
  unitName: '14 Rajputana Rifles (Forward Sector)',
  totalPersonnel: 480,
  unitWelfareIndex: 78,
  elevatedFatiguePercent: 11,
  elevatedStressPercent: 18,
  poorSleepTrendPercent: 14,
  nightShiftFatiguePercent: 27,
  recentTransferAdjustmentRisk: 21,
  recoveryTrend: '-6% during last 72 hours due to seasonal operational surge',
  subUnits: [
    { name: 'Alpha Company', personnel: 120, avgScore: 74, fatigueRisk: 'ELEVATED', nightShiftLoad: 'High' },
    { name: 'Bravo Company', personnel: 120, avgScore: 81, fatigueRisk: 'MODERATE', nightShiftLoad: 'Normal' },
    { name: 'Charlie Company', personnel: 120, avgScore: 84, fatigueRisk: 'LOW', nightShiftLoad: 'Normal' },
    { name: 'Delta Company (Border Patrol)', personnel: 120, avgScore: 72, fatigueRisk: 'HIGH', nightShiftLoad: 'Very High' },
  ],
  keyObservation: 'Personnel assigned repeated night shifts show 17% lower average recovery scores. Staggered rotation recommended.',
};
