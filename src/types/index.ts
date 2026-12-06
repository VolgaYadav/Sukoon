export type ForceType = 'army' | 'navy' | 'air_force' | 'police';

export type UserRole = 
  | 'personnel' 
  | 'buddy' 
  | 'family' 
  | 'counsellor' 
  | 'medical' 
  | 'command' 
  | 'admin'
  | 'veteran';

export type LoginPortalType = 'home' | 'personnel' | 'command' | 'veteran' | 'family_buddy';

export type GenderCategory = 'male' | 'female' | 'lgbtq';

export interface GovIdVerificationData {
  documentType: 'military_id' | 'defence_smart_card' | 'police_service_card' | 'aadhaar' | 'voter_id' | 'veteran_smart_card' | 'sparsh_ppo' | 'discharge_book';
  serviceId: string;
  fullName: string;
  rank: string;
  force: ForceType;
  genderCategory: GenderCategory;
  dateOfIssue: string;
  photoUrl: string;
  hologramVerified: boolean;
  matchScore: number;
  verifiedAt: string;
}

export type RiskLevel = 'LOW' | 'MODERATE' | 'ELEVATED' | 'HIGH' | 'CRITICAL';

export interface PersonalBaseline {
  typicalSleepMinutes: number; // e.g. 395 mins (6h 35m)
  typicalRestingHR: number; // e.g. 58 bpm
  typicalHRV: number; // e.g. 61 ms
  typicalSteps: number; // e.g. 11000
  typicalDeepSleepMinutes: number; // e.g. 85 mins
  typicalBedtime: string; // "22:30"
}

export interface UserProfile {
  id: string;
  name: string;
  serviceId: string;
  force: ForceType;
  rank: string;
  unit: string;
  age: number;
  gender: 'male' | 'female' | 'other';
  phone: string;
  email: string;
  role: UserRole;
  avatarUrl?: string;
  emergencyContact: {
    name: string;
    relationship: string;
    phone: string;
  };
  buddy?: {
    id: string;
    name: string;
    rank: string;
    force: ForceType;
    status: 'active' | 'pending';
    lastCheckIn?: string;
  };
  familyContact?: {
    name: string;
    relationship: string;
    phone: string;
    sharingApproved: boolean;
  };
  baseline: PersonalBaseline;
}

export interface SleepRecord {
  date: string;
  totalMinutes: number; // e.g. 312 mins (5h 12m)
  remMinutes: number;
  deepMinutes: number;
  lightMinutes: number;
  awakeMinutes: number;
  bedTime: string;
  wakeTime: string;
  efficiency: number; // %
  consistency: number; // %
  sleepDebtMinutes: number;
  score: number; // 0-100
  stages: {
    time: string;
    stage: 'awake' | 'light' | 'deep' | 'rem';
  }[];
}

export interface SpO2Record {
  id: string;
  timestamp: string;
  current: number; // %
  min: number;
  max: number;
  avg: number;
}

export interface BloodPressureRecord {
  id: string;
  timestamp: string;
  systolic: number;
  diastolic: number;
  pulse: number;
}

export interface HeartMetrics {
  currentHR: number;
  restingHR: number;
  baselineHR: number;
  hrvMs: number;
  baselineHrvMs: number;
  history24h: { time: string; hr: number }[];
}

export interface ActivityRecord {
  date: string;
  steps: number;
  stepGoal: number;
  distanceKm: number;
  activeMinutes: number;
  activeMinutesGoal: number;
  caloriesBurned: number;
  trainingLoad: 'Light' | 'Moderate' | 'High' | 'Strenuous';
  exerciseSessions: {
    type: string;
    durationMins: number;
    intensity: string;
  }[];
}

export interface MealItem {
  id: string;
  name: string;
  mealType: 'breakfast' | 'lunch' | 'dinner' | 'snack';
  calories: number;
  proteinG: number;
  carbsG: number;
  fatG: number;
  fiberG: number;
  time: string;
  isMessMeal?: boolean;
}

export interface NutritionState {
  targetCalories: number;
  targetProtein: number;
  targetWaterLiters: number;
  currentWaterLiters: number;
  meals: MealItem[];
}

export interface RoutineTimeBlock {
  id: string;
  title: string;
  startTime: string; // "06:00"
  endTime: string;   // "07:30"
  category: 'duty' | 'pt' | 'meal' | 'rest' | 'personal' | 'night_duty';
  completed: boolean;
  notes?: string;
  isNightShift?: boolean;
}

export interface HabitItem {
  id: string;
  title: string;
  category: string;
  frequency: 'daily' | 'weekly';
  streakDays: number;
  completedToday: boolean;
  weeklyHistory: boolean[]; // 7 days
}

export interface TaskItem {
  id: string;
  title: string;
  priority: 'low' | 'medium' | 'high';
  category: string;
  deadline?: string;
  completed: boolean;
}

export interface GoalItem {
  id: string;
  title: string;
  category: 'daily' | 'weekly' | 'monthly' | 'long_term';
  target: string;
  progressPercent: number;
  deadline: string;
}

export interface ExpenseItem {
  id: string;
  title: string;
  amount: number;
  category: 'Food' | 'Travel' | 'Family' | 'Medical' | 'Shopping' | 'Bills' | 'Other';
  date: string;
}

export interface PsychometricQuestion {
  id: number;
  category: 'stress' | 'mental_exhaustion' | 'sleep' | 'workload' | 'isolation' | 'family' | 'motivation' | 'support';
  question: string;
  options: { label: string; value: number }[];
}

export interface PsychometricReport {
  id: string;
  date: string;
  overallScore: number; // 0-100
  riskLevel: RiskLevel;
  subCategories: {
    stress: number;
    exhaustion: number;
    sleepSatisfaction: number;
    workload: number;
    isolation: number;
    morale: number;
  };
  keyObservations: string[];
  recommendations: string[];
}

export interface AIExplainableFactor {
  name: string;
  impactPoints: number; // e.g. +22
  category: 'sleep' | 'duty' | 'heart' | 'activity' | 'psychometric' | 'routine';
  description: string;
  baselineComparison: string;
}

export interface AIWelfareEngineResult {
  welfareScore: number; // 0-100 (Higher risk or welfare index)
  riskLevel: RiskLevel;
  stressRisk: number; // 0-100
  fatigueRisk: number; // 0-100
  recoveryScore: number; // 0-100 (higher = better recovery)
  sleepRisk: number; // 0-100
  mentalWellbeingRisk: number; // 0-100
  readinessScore: number; // 0-100
  activityScore: number; // 0-100
  burnoutTrend: 'improving' | 'stable' | 'declining';
  primaryContributors: string[];
  explainableFactors: AIExplainableFactor[];
  suggestedInterventions: {
    tonight: string;
    hydration: string;
    routine: string;
    mental: string;
    counselling: string;
    followUp: string;
  };
  summaryInsight: string;
  stressAnalysis: ComprehensiveStressResult;
}

export interface StressParameterDetail {
  id: 'autonomic' | 'sleep' | 'duty' | 'psychometric' | 'physical' | 'hydration';
  name: string;
  categoryTitle: string;
  score: number; // 0-100 (stress contribution)
  weightPercent: number; // e.g. 22
  status: 'Optimal' | 'Mild Strain' | 'Elevated' | 'High Stress' | 'Critical';
  metricValue: string;
  baselineValue: string;
  deviation: string;
  description: string;
  parametersIncluded: string[];
  recommendation: string;
}

export interface ComprehensiveStressResult {
  score: number; // 0-100 overall stress
  level: RiskLevel;
  levelLabel: string;
  primaryDriver: string;
  summary: string;
  formulaDescription: string;
  parameters: Record<'autonomic' | 'sleep' | 'duty' | 'psychometric' | 'physical' | 'hydration', StressParameterDetail>;
  quickMitigations: string[];
}

export interface Counsellor {
  id: string;
  name: string;
  qualification: string;
  specialization: string;
  forcesServed: ForceType[];
  languages: string[];
  rating: number;
  availableNext: string;
  avatarUrl: string;
  bio: string;
}

export interface CounsellorProfile {
  id: string;
  name: string;
  specialty: string;
  rating: number;
  experience: string;
  education: string;
  languages: string[];
  availability: string;
}

export interface CounsellingBooking {
  id: string;
  counsellorId: string;
  counsellorName: string;
  counsellorSpecialty?: string;
  date: string;
  timeSlot: string;
  sessionType: 'video' | 'voice' | 'chat' | 'in_person';
  topic: string;
  isAnonymous?: boolean;
  aiBriefingShared?: boolean;
}

export interface CounsellingAppointment {
  id: string;
  counsellorId: string;
  counsellorName: string;
  date: string;
  time: string;
  concernCategory: string;
  isAnonymousInitial: boolean;
  status: 'confirmed' | 'pending' | 'completed' | 'cancelled';
  notes?: string;
}

export interface ConfidentialReport {
  caseId: string; // e.g. "SUK-24031"
  category: 'Harassment' | 'Sexual Harassment' | 'Bullying' | 'Discrimination' | 'Unsafe Working Conditions' | 'Misconduct' | 'Welfare Concern' | 'Other';
  mode: 'named' | 'confidential' | 'anonymous';
  description: string;
  date: string;
  urgency: 'routine' | 'urgent' | 'immediate';
  status: 'Submitted' | 'Received' | 'Under Review' | 'Assigned' | 'Action Taken' | 'Closed';
  timeline: { status: string; timestamp: string; note: string }[];
  contactPreference: string;
}

export interface CommunityMessage {
  id: string;
  groupId: string;
  authorName: string;
  authorRank?: string;
  authorForce?: ForceType;
  isModerator?: boolean;
  content: string;
  timestamp: string;
  likes: number;
  isLiked?: boolean;
  flaggedForReview?: boolean;
}

export interface NotificationItem {
  id: string;
  title: string;
  message: string;
  timestamp: string;
  category: 'health' | 'counselling' | 'routine' | 'family' | 'buddy' | 'alert';
  read: boolean;
  actionUrl?: string;
}

export interface FamilyShareStatus {
  status: 'doing_well' | 'busy' | 'resting' | 'thinking_of_you';
  label: string;
  updatedAt: string;
  note?: string;
}

export interface PrivacyConsentSettings {
  shareGeneralWellbeingWithFamily: boolean;
  shareDetailedHealthWithFamily: boolean;
  shareCounsellingWithCommand: boolean; // default false
  sharePsychometricsWithCommand: boolean; // default false
  allowBuddyCheckIns: boolean;
  allowEmergencyEscalation: boolean;
  pushNotifications: boolean;
  wearableSyncConsent: boolean;
}

export interface AuditLogEntry {
  id: string;
  timestamp: string;
  actor: string;
  action: string;
  details: string;
  authorized: boolean;
}
