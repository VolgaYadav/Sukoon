import React, { createContext, useContext, useState, useMemo, useEffect } from 'react';
import {
  UserProfile,
  ForceType,
  UserRole,
  LoginPortalType,
  GenderCategory,
  GovIdVerificationData,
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
  PsychometricReport,
  AIWelfareEngineResult,
  CounsellingAppointment,
  ConfidentialReport,
  CommunityMessage,
  NotificationItem,
  FamilyShareStatus,
  PrivacyConsentSettings,
  AuditLogEntry,
} from '../types';
import {
  DEMO_USER_ARJUN,
  DEMO_USER_ROHAN,
  DEMO_USER_ADITI,
  DEMO_USER_KABIR,
  INITIAL_SLEEP_ARJUN,
  INITIAL_SPO2_ARJUN,
  INITIAL_BP_ARJUN,
  INITIAL_HEART_ARJUN,
  INITIAL_ACTIVITY_ARJUN,
  INITIAL_ROUTINE_ARJUN,
  INITIAL_MEALS_ARJUN,
  INITIAL_HABITS_ARJUN,
  INITIAL_TASKS_ARJUN,
  INITIAL_GOALS_ARJUN,
  INITIAL_EXPENSES_ARJUN,
  INITIAL_PSYCHOMETRIC_REPORT,
  INITIAL_APPOINTMENTS,
  INITIAL_CONFIDENTIAL_REPORTS,
  COMMUNITY_MESSAGES,
  INITIAL_NOTIFICATIONS,
  AUDIT_LOGS,
} from '../data/mockData';
import { calculateSukoonAIWelfare } from '../services/welfareEngine';

interface SukoonContextType {
  currentUser: UserProfile;
  activeRole: UserRole;
  activeForce: ForceType;
  switchUser: (userId: string) => void;
  switchRole: (role: UserRole) => void;
  switchForce: (force: ForceType) => void;

  // Portal & Identity Verification
  currentPortal: LoginPortalType;
  setCurrentPortal: (portal: LoginPortalType) => void;
  personnelVerification: GovIdVerificationData | null;
  setPersonnelVerification: (data: GovIdVerificationData | null) => void;
  logoutToPortalHome: () => void;
  completePersonnelVerification: (data: GovIdVerificationData) => void;
  completeVeteranVerification: (data: GovIdVerificationData) => void;

  // Active Navigation Tab
  activeTab: string;
  setActiveTab: (tab: string) => void;

  // Modals & Drawers
  isExplainableOpen: boolean;
  setIsExplainableOpen: (open: boolean) => void;
  isSosOpen: boolean;
  setIsSosOpen: (open: boolean) => void;
  isChatbotOpen: boolean;
  setIsChatbotOpen: (open: boolean) => void;
  isIdentityVerified: boolean;
  setIsIdentityVerified: (verified: boolean) => void;
  isDarkMode: boolean;
  setIsDarkMode: (dark: boolean) => void;

  // Core Intelligence Engine State
  welfareResult: AIWelfareEngineResult;

  // Health Metrics & Mutators
  sleep: SleepRecord;
  updateSleep: (updated: Partial<SleepRecord>) => void;
  spo2: SpO2Record;
  addSpO2Reading: (value: number) => void;
  bloodPressure: BloodPressureRecord;
  addBloodPressure: (systolic: number, diastolic: number, pulse: number) => void;
  heart: HeartMetrics;
  updateHeartMetrics: (restingHR: number, hrvMs: number) => void;
  activity: ActivityRecord;
  addSteps: (count: number) => void;
  wearableConnected: boolean;
  syncWearables: () => void;

  // Nutrition & Water
  meals: MealItem[];
  addMeal: (meal: Omit<MealItem, 'id' | 'time'>) => void;
  deleteMeal: (id: string) => void;
  waterLiters: number;
  addWater: (amountLiters: number) => void;

  // Routine & Duty Tracker
  routines: RoutineTimeBlock[];
  addRoutineBlock: (block: Omit<RoutineTimeBlock, 'id'>) => void;
  toggleRoutineComplete: (id: string) => void;
  deleteRoutineBlock: (id: string) => void;
  addNightDutyQuick: () => void;

  // Habits, Tasks, Goals, Finances
  habits: HabitItem[];
  toggleHabit: (id: string) => void;
  addHabit: (title: string, category: string) => void;
  tasks: TaskItem[];
  toggleTask: (id: string) => void;
  addTask: (title: string, priority: 'low' | 'medium' | 'high', category: string) => void;
  goals: GoalItem[];
  addGoal: (goal: Omit<GoalItem, 'id'>) => void;
  expenses: ExpenseItem[];
  addExpense: (expense: Omit<ExpenseItem, 'id'>) => void;

  // Psychometrics
  psychometrics: PsychometricReport | null;
  submitPsychometricTest: (answers: Record<number, number>) => void;

  // Counselling
  appointments: CounsellingAppointment[];
  bookAppointment: (apt: Omit<CounsellingAppointment, 'id' | 'status'>) => void;
  cancelAppointment: (id: string) => void;

  // Confidential Reports
  confidentialReports: ConfidentialReport[];
  submitConfidentialReport: (report: Omit<ConfidentialReport, 'caseId' | 'status' | 'timeline'>) => string;

  // Community
  communityMessages: CommunityMessage[];
  sendCommunityMessage: (content: string, groupId: string) => void;
  likeCommunityMessage: (id: string) => void;

  // Family & Buddy
  familyStatus: FamilyShareStatus;
  updateFamilyStatus: (status: FamilyShareStatus['status'], note?: string) => void;
  buddyCheckInStatus: string;
  triggerBuddyCheckIn: () => void;

  // Notifications
  notifications: NotificationItem[];
  markNotificationRead: (id: string) => void;
  clearAllNotifications: () => void;

  // Privacy & Consent
  privacySettings: PrivacyConsentSettings;
  updatePrivacySettings: (settings: Partial<PrivacyConsentSettings>) => void;
  auditLogs: AuditLogEntry[];
}

const SukoonContext = createContext<SukoonContextType | undefined>(undefined);

export const SukoonProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [currentUser, setCurrentUser] = useState<UserProfile>(DEMO_USER_ARJUN);
  const [activeRole, setActiveRole] = useState<UserRole>('personnel');
  const [activeForce, setActiveForce] = useState<ForceType>('army');
  const [activeTab, setActiveTab] = useState<string>('home');

  // Portal Management (Home Login Hub vs Specific Role Interfaces)
  const [currentPortal, setCurrentPortal] = useState<LoginPortalType>('home');
  const [personnelVerification, setPersonnelVerification] = useState<GovIdVerificationData | null>(null);

  // Modals
  const [isExplainableOpen, setIsExplainableOpen] = useState(false);
  const [isSosOpen, setIsSosOpen] = useState(false);
  const [isChatbotOpen, setIsChatbotOpen] = useState(false);
  const [isIdentityVerified, setIsIdentityVerified] = useState(true);
  const [isDarkMode, setIsDarkMode] = useState(true);

  // Health states
  const [sleep, setSleep] = useState<SleepRecord>(INITIAL_SLEEP_ARJUN);
  const [spo2, setSpo2] = useState<SpO2Record>(INITIAL_SPO2_ARJUN);
  const [bloodPressure, setBloodPressure] = useState<BloodPressureRecord>(INITIAL_BP_ARJUN);
  const [heart, setHeart] = useState<HeartMetrics>(INITIAL_HEART_ARJUN);
  const [activity, setActivity] = useState<ActivityRecord>(INITIAL_ACTIVITY_ARJUN);
  const [wearableConnected, setWearableConnected] = useState(true);

  // Nutrition & Water
  const [meals, setMeals] = useState<MealItem[]>(INITIAL_MEALS_ARJUN);
  const [waterLiters, setWaterLiters] = useState<number>(2.1);

  // Routine
  const [routines, setRoutines] = useState<RoutineTimeBlock[]>(INITIAL_ROUTINE_ARJUN);

  // Habits, Tasks, Goals, Finances
  const [habits, setHabits] = useState<HabitItem[]>(INITIAL_HABITS_ARJUN);
  const [tasks, setTasks] = useState<TaskItem[]>(INITIAL_TASKS_ARJUN);
  const [goals, setGoals] = useState<GoalItem[]>(INITIAL_GOALS_ARJUN);
  const [expenses, setExpenses] = useState<ExpenseItem[]>(INITIAL_EXPENSES_ARJUN);

  // Psychometrics
  const [psychometrics, setPsychometrics] = useState<PsychometricReport | null>(INITIAL_PSYCHOMETRIC_REPORT);

  // Counselling
  const [appointments, setAppointments] = useState<CounsellingAppointment[]>(INITIAL_APPOINTMENTS);

  // Confidential Reports
  const [confidentialReports, setConfidentialReports] = useState<ConfidentialReport[]>(INITIAL_CONFIDENTIAL_REPORTS);

  // Community
  const [communityMessages, setCommunityMessages] = useState<CommunityMessage[]>(COMMUNITY_MESSAGES);

  // Family & Buddy
  const [familyStatus, setFamilyStatus] = useState<FamilyShareStatus>({
    status: 'doing_well',
    label: '🟢 Doing Well',
    updatedAt: 'Today, 08:30 AM',
  });
  const [buddyCheckInStatus, setBuddyCheckInStatus] = useState<string>('Checked in at 07:30 AM');

  // Notifications
  const [notifications, setNotifications] = useState<NotificationItem[]>(INITIAL_NOTIFICATIONS);

  // Privacy & Consent
  const [privacySettings, setPrivacySettings] = useState<PrivacyConsentSettings>({
    shareGeneralWellbeingWithFamily: true,
    shareDetailedHealthWithFamily: false,
    shareCounsellingWithCommand: false,
    sharePsychometricsWithCommand: false,
    allowBuddyCheckIns: true,
    allowEmergencyEscalation: true,
    pushNotifications: true,
    wearableSyncConsent: true,
  });

  const [auditLogs, setAuditLogs] = useState<AuditLogEntry[]>(AUDIT_LOGS);

  // Apply dark mode class to document
  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);

  // Reactive Sukoon AI Welfare Calculation
  const welfareResult = useMemo(() => {
    return calculateSukoonAIWelfare({
      baseline: currentUser.baseline,
      sleep,
      heart,
      activity,
      routines,
      psychometrics,
      waterLiters,
      bloodPressure,
      spo2,
      recentNightDutiesCount: routines.filter(r => r.isNightShift || r.category === 'night_duty').length,
    });
  }, [currentUser.baseline, sleep, heart, activity, routines, psychometrics, waterLiters, bloodPressure, spo2]);

  // Mutators
  const switchUser = (userId: string) => {
    let target = DEMO_USER_ARJUN;
    if (userId === DEMO_USER_ROHAN.id) target = DEMO_USER_ROHAN;
    else if (userId === DEMO_USER_ADITI.id) target = DEMO_USER_ADITI;
    else if (userId === DEMO_USER_KABIR.id) target = DEMO_USER_KABIR;

    setCurrentUser(target);
    setActiveForce(target.force);
    setActiveRole(target.role);

    // Contextualize data when switching
    if (target.id === DEMO_USER_ROHAN.id) {
      setSleep(prev => ({ ...prev, totalMinutes: 345, score: 72 }));
      setHeart(prev => ({ ...prev, restingHR: 63, hrvMs: 51 }));
    } else if (target.id === DEMO_USER_ADITI.id) {
      setSleep(prev => ({ ...prev, totalMinutes: 405, score: 86 }));
      setHeart(prev => ({ ...prev, restingHR: 57, hrvMs: 63 }));
    } else if (target.id === DEMO_USER_KABIR.id) {
      setSleep(prev => ({ ...prev, totalMinutes: 320, score: 65 }));
      setHeart(prev => ({ ...prev, restingHR: 66, hrvMs: 46 }));
    } else {
      setSleep(INITIAL_SLEEP_ARJUN);
      setHeart(INITIAL_HEART_ARJUN);
    }
  };

  const switchRole = (role: UserRole) => {
    setActiveRole(role);
    if (role === 'command') {
      setActiveTab('command');
    } else if (role === 'counsellor') {
      setActiveTab('counselling');
    } else if (role === 'admin') {
      setActiveTab('privacy');
    }
  };

  const switchForce = (force: ForceType) => {
    setActiveForce(force);
    setCurrentUser(prev => ({ ...prev, force }));
  };

  const updateSleep = (updated: Partial<SleepRecord>) => {
    setSleep(prev => ({ ...prev, ...updated }));
  };

  const addSpO2Reading = (value: number) => {
    const newRecord: SpO2Record = {
      id: `spo2_${Date.now()}`,
      timestamp: 'Just now',
      current: value,
      min: Math.min(value, 94),
      max: Math.max(value, 99),
      avg: Number(((spo2.avg * 4 + value) / 5).toFixed(1)),
    };
    setSpo2(newRecord);
  };

  const addBloodPressure = (systolic: number, diastolic: number, pulse: number) => {
    setBloodPressure({
      id: `bp_${Date.now()}`,
      timestamp: 'Just now',
      systolic,
      diastolic,
      pulse,
    });
    setHeart(prev => ({ ...prev, currentHR: pulse }));
  };

  const updateHeartMetrics = (restingHR: number, hrvMs: number) => {
    setHeart(prev => ({
      ...prev,
      restingHR,
      hrvMs,
    }));
  };

  const addSteps = (count: number) => {
    setActivity(prev => ({
      ...prev,
      steps: prev.steps + count,
      caloriesBurned: prev.caloriesBurned + Math.round(count * 0.04),
    }));
  };

  const syncWearables = () => {
    setWearableConnected(true);
    // Add an audit log entry for wearable sync
    const newLog: AuditLogEntry = {
      id: `aud_${Date.now()}`,
      timestamp: 'Just now',
      actor: 'Wearable Sync Service (Fitbit / Health Connect)',
      action: 'Biometric Stream Synchronized',
      details: 'Updated continuous HR, sleep stages, and active step telemetry.',
      authorized: true,
    };
    setAuditLogs(prev => [newLog, ...prev]);

    // Push notification
    const newNotif: NotificationItem = {
      id: `notif_${Date.now()}`,
      title: 'Wearable Synced Successfully',
      message: 'Updated sleep stages, 24h resting heart rate, and steps from connected tracker.',
      timestamp: 'Just now',
      category: 'health',
      read: false,
    };
    setNotifications(prev => [newNotif, ...prev]);
  };

  const addMeal = (meal: Omit<MealItem, 'id' | 'time'>) => {
    const newMeal: MealItem = {
      ...meal,
      id: `m_${Date.now()}`,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };
    setMeals(prev => [newMeal, ...prev]);
  };

  const deleteMeal = (id: string) => {
    setMeals(prev => prev.filter(m => m.id !== id));
  };

  const addWater = (amountLiters: number) => {
    setWaterLiters(prev => Math.min(5.0, Number((prev + amountLiters).toFixed(1))));
  };

  const addRoutineBlock = (block: Omit<RoutineTimeBlock, 'id'>) => {
    const newBlock: RoutineTimeBlock = {
      ...block,
      id: `rt_${Date.now()}`,
    };
    setRoutines(prev => [...prev, newBlock]);
  };

  const toggleRoutineComplete = (id: string) => {
    setRoutines(prev => prev.map(r => r.id === id ? { ...r, completed: !r.completed } : r));
  };

  const deleteRoutineBlock = (id: string) => {
    setRoutines(prev => prev.filter(r => r.id !== id));
  };

  const addNightDutyQuick = () => {
    const newNightDuty: RoutineTimeBlock = {
      id: `rt_night_${Date.now()}`,
      title: 'Extra Operational Night Sentry Shift',
      startTime: '23:30',
      endTime: '04:00',
      category: 'night_duty',
      completed: false,
      isNightShift: true,
      notes: 'Added rotational nocturnal duty',
    };
    setRoutines(prev => [...prev, newNightDuty]);

    // Push immediate notification regarding fatigue risk impact
    const alertNotif: NotificationItem = {
      id: `notif_night_${Date.now()}`,
      title: 'Sukoon AI: Night Shift Detected',
      message: 'An operational night shift was added. Your fatigue risk score and recovery recommendations have been updated.',
      timestamp: 'Just now',
      category: 'routine',
      read: false,
    };
    setNotifications(prev => [alertNotif, ...prev]);
  };

  const toggleHabit = (id: string) => {
    setHabits(prev =>
      prev.map(h => {
        if (h.id === id) {
          const nextCompleted = !h.completedToday;
          return {
            ...h,
            completedToday: nextCompleted,
            streakDays: nextCompleted ? h.streakDays + 1 : Math.max(0, h.streakDays - 1),
          };
        }
        return h;
      })
    );
  };

  const addHabit = (title: string, category: string) => {
    const newHabit: HabitItem = {
      id: `h_${Date.now()}`,
      title,
      category,
      frequency: 'daily',
      streakDays: 1,
      completedToday: false,
      weeklyHistory: [false, false, false, false, false, false, false],
    };
    setHabits(prev => [...prev, newHabit]);
  };

  const toggleTask = (id: string) => {
    setTasks(prev => prev.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
  };

  const addTask = (title: string, priority: 'low' | 'medium' | 'high', category: string) => {
    const newTask: TaskItem = {
      id: `t_${Date.now()}`,
      title,
      priority,
      category,
      completed: false,
      deadline: 'Today, 20:00',
    };
    setTasks(prev => [newTask, ...prev]);
  };

  const addGoal = (goal: Omit<GoalItem, 'id'>) => {
    const newGoal: GoalItem = {
      ...goal,
      id: `g_${Date.now()}`,
    };
    setGoals(prev => [...prev, newGoal]);
  };

  const addExpense = (expense: Omit<ExpenseItem, 'id'>) => {
    const newExpense: ExpenseItem = {
      ...expense,
      id: `exp_${Date.now()}`,
    };
    setExpenses(prev => [newExpense, ...prev]);
  };

  const submitPsychometricTest = (answers: Record<number, number>) => {
    let totalScore = 0;
    const count = Object.keys(answers).length || 8;
    Object.values(answers).forEach(val => {
      totalScore += val;
    });

    // Normalize out of 100
    const normalizedScore = Math.min(95, Math.round((totalScore / (count * 4)) * 100));
    
    let riskLevel = 'LOW';
    if (normalizedScore >= 75) riskLevel = 'HIGH';
    else if (normalizedScore >= 60) riskLevel = 'ELEVATED';
    else if (normalizedScore >= 40) riskLevel = 'MODERATE';

    const newReport: PsychometricReport = {
      id: `psy_rep_${Date.now()}`,
      date: new Date().toISOString().split('T')[0],
      overallScore: normalizedScore,
      riskLevel: riskLevel as any,
      subCategories: {
        stress: Math.min(95, normalizedScore + 4),
        exhaustion: Math.min(95, normalizedScore + 8),
        sleepSatisfaction: Math.min(95, normalizedScore - 2),
        workload: Math.min(95, normalizedScore + 10),
        isolation: Math.max(20, normalizedScore - 25),
        morale: Math.max(30, 100 - normalizedScore),
      },
      keyObservations: [
        'Survey responses submitted and correlated with current physiological telemetry.',
        `Overall screened wellbeing score: ${normalizedScore}/100 (${riskLevel}).`,
        'Workload perception and shift recovery reported as primary factors.',
        'No diagnostic psychiatric condition inferred — screened for voluntary welfare support.',
      ],
      recommendations: [
        'Utilize Sukoon guided grounding before bedtime tonight.',
        'Prioritize uninterrupted recovery sleep window.',
        'Optional check-in with peer buddy or empaneled counsellor.',
      ],
    };

    setPsychometrics(newReport);

    // Notify user of update
    const newNotif: NotificationItem = {
      id: `notif_psy_${Date.now()}`,
      title: 'Weekly Wellbeing Report Generated',
      message: `Your weekly assessment scored ${normalizedScore}/100. Sukoon AI Welfare Engine has adjusted your overall recovery recommendations.`,
      timestamp: 'Just now',
      category: 'health',
      read: false,
    };
    setNotifications(prev => [newNotif, ...prev]);
  };

  const bookAppointment = (apt: Omit<CounsellingAppointment, 'id' | 'status'>) => {
    const newApt: CounsellingAppointment = {
      ...apt,
      id: `apt_${Date.now()}`,
      status: 'confirmed',
    };
    setAppointments(prev => [newApt, ...prev]);

    // Push notification
    const newNotif: NotificationItem = {
      id: `notif_apt_${Date.now()}`,
      title: 'Counselling Appointment Confirmed',
      message: `Session booked with ${apt.counsellorName} on ${apt.date} at ${apt.time}. Confidentiality strictly protected.`,
      timestamp: 'Just now',
      category: 'counselling',
      read: false,
    };
    setNotifications(prev => [newNotif, ...prev]);
  };

  const cancelAppointment = (id: string) => {
    setAppointments(prev => prev.map(a => a.id === id ? { ...a, status: 'cancelled' } : a));
  };

  const submitConfidentialReport = (report: Omit<ConfidentialReport, 'caseId' | 'status' | 'timeline'>) => {
    const caseId = `SUK-${Math.floor(10000 + Math.random() * 90000)}`;
    const newReport: ConfidentialReport = {
      ...report,
      caseId,
      status: 'Submitted',
      timeline: [
        {
          status: 'Submitted',
          timestamp: 'Just now',
          note: `Encrypted dispatch generated with Case ID ${caseId} (${report.mode.toUpperCase()} mode).`,
        },
        {
          status: 'Received',
          timestamp: 'Pending Review Queue',
          note: 'Awaiting designated Welfare Review Board assignment.',
        },
      ],
    };
    setConfidentialReports(prev => [newReport, ...prev]);

    const newLog: AuditLogEntry = {
      id: `aud_${Date.now()}`,
      timestamp: 'Just now',
      actor: report.mode === 'anonymous' ? 'Anonymous Personnel (Zero-Knowledge)' : currentUser.name,
      action: 'Confidential Report Dispatched',
      details: `Case ${caseId} logged under category: ${report.category}`,
      authorized: true,
    };
    setAuditLogs(prev => [newLog, ...prev]);

    return caseId;
  };

  const sendCommunityMessage = (content: string, groupId: string) => {
    // Basic OPSEC screening simulation
    const sensitiveTerms = ['grid', 'ammo', 'movement', 'location', 'radar frequency', 'convoy', 'patrol route'];
    const hasSensitive = sensitiveTerms.some(term => content.toLowerCase().includes(term));

    const newMsg: CommunityMessage = {
      id: `cm_${Date.now()}`,
      groupId,
      authorName: currentUser.name,
      authorRank: currentUser.rank,
      authorForce: currentUser.force,
      content,
      timestamp: 'Just now',
      likes: 0,
      flaggedForReview: hasSensitive,
    };
    setCommunityMessages(prev => [newMsg, ...prev]);
  };

  const likeCommunityMessage = (id: string) => {
    setCommunityMessages(prev =>
      prev.map(m => {
        if (m.id === id) {
          return {
            ...m,
            likes: m.isLiked ? m.likes - 1 : m.likes + 1,
            isLiked: !m.isLiked,
          };
        }
        return m;
      })
    );
  };

  const updateFamilyStatus = (status: FamilyShareStatus['status'], note?: string) => {
    const labels: Record<FamilyShareStatus['status'], string> = {
      doing_well: '🟢 Doing Well',
      busy: '🟡 Busy / Limited Availability',
      resting: '🔵 Resting / Recovering',
      thinking_of_you: '❤️ Thinking of You',
    };
    setFamilyStatus({
      status,
      label: labels[status],
      updatedAt: 'Just now',
      note,
    });

    const newLog: AuditLogEntry = {
      id: `aud_${Date.now()}`,
      timestamp: 'Just now',
      actor: currentUser.name,
      action: 'Family Status Shared',
      details: `Updated sharing pulse: ${labels[status]} with registered family contact`,
      authorized: true,
    };
    setAuditLogs(prev => [newLog, ...prev]);
  };

  const triggerBuddyCheckIn = () => {
    setBuddyCheckInStatus(`Check-in pulse sent to ${currentUser.buddy?.name || 'Buddy'} (Just now)`);
    const newNotif: NotificationItem = {
      id: `notif_${Date.now()}`,
      title: 'Buddy Check-in Pulse Sent',
      message: `Your buddy ${currentUser.buddy?.name || 'Capt. Vikram Rana'} has received your check-in ping.`,
      timestamp: 'Just now',
      category: 'buddy',
      read: false,
    };
    setNotifications(prev => [newNotif, ...prev]);
  };

  const markNotificationRead = (id: string) => {
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, read: true } : n));
  };

  const clearAllNotifications = () => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
  };

  const updatePrivacySettings = (settings: Partial<PrivacyConsentSettings>) => {
    setPrivacySettings(prev => ({ ...prev, ...settings }));
    const newLog: AuditLogEntry = {
      id: `aud_${Date.now()}`,
      timestamp: 'Just now',
      actor: currentUser.name,
      action: 'Privacy Consent Preferences Updated',
      details: 'Adjusted permissions for family, buddy, and command telemetry visibility.',
      authorized: true,
    };
    setAuditLogs(prev => [newLog, ...prev]);
  };

  const logoutToPortalHome = () => {
    setCurrentPortal('home');
    setActiveTab('home');
  };

  const completePersonnelVerification = (data: GovIdVerificationData) => {
    setPersonnelVerification(data);
    setActiveForce(data.force);
    setActiveRole('personnel');
    setIsIdentityVerified(true);
    
    // Customize current user profile to match verified ID details
    if (data.force === 'army') {
      setCurrentUser({
        ...DEMO_USER_ARJUN,
        name: data.fullName,
        serviceId: data.serviceId,
        rank: data.rank,
        force: data.force,
        gender: data.genderCategory === 'female' ? 'female' : 'male',
      });
    } else if (data.force === 'navy') {
      setCurrentUser({
        ...DEMO_USER_ROHAN,
        name: data.fullName,
        serviceId: data.serviceId,
        rank: data.rank,
        force: data.force,
        gender: data.genderCategory === 'female' ? 'female' : 'male',
      });
    } else if (data.force === 'air_force') {
      setCurrentUser({
        ...DEMO_USER_ADITI,
        name: data.fullName,
        serviceId: data.serviceId,
        rank: data.rank,
        force: data.force,
        gender: data.genderCategory === 'female' ? 'female' : 'male',
      });
    } else {
      setCurrentUser({
        ...DEMO_USER_KABIR,
        name: data.fullName,
        serviceId: data.serviceId,
        rank: data.rank,
        force: data.force,
        gender: data.genderCategory === 'female' ? 'female' : 'male',
      });
    }

    const newLog: AuditLogEntry = {
      id: `aud_${Date.now()}`,
      timestamp: 'Just now',
      actor: data.fullName,
      action: 'Biometric & Gov ID Verification Passed',
      details: `${data.documentType.toUpperCase()} matched with 3D facial scan (${data.matchScore}% confidence). Assigned to ${data.force.toUpperCase()} portal.`,
      authorized: true,
    };
    setAuditLogs(prev => [newLog, ...prev]);

    setCurrentPortal('personnel');
    setActiveTab('home');
  };

  const completeVeteranVerification = (data: GovIdVerificationData) => {
    setPersonnelVerification(data);
    setActiveForce(data.force);
    setActiveRole('veteran');
    setIsIdentityVerified(true);

    setCurrentUser({
      ...DEMO_USER_ARJUN,
      id: 'usr_veteran_1',
      name: data.fullName || 'Col. Ravinder Nath (Retd)',
      serviceId: data.serviceId || 'SPARSH-2023-99182',
      rank: data.rank || 'Colonel (Retd)',
      force: data.force || 'army',
      unit: 'Ex-16 Sikh Regiment • ECHS Card: DL-88120-VET',
      gender: data.genderCategory === 'female' ? 'female' : 'male',
      role: 'veteran',
    });

    const newLog: AuditLogEntry = {
      id: `aud_${Date.now()}`,
      timestamp: 'Just now',
      actor: data.fullName,
      action: 'Veteran Biometric & PPO Verification Passed',
      details: `${data.documentType.toUpperCase()} matched with 3D facial scan (${data.matchScore}% confidence). Assigned to VETERANS & EX-SERVICEMEN portal.`,
      authorized: true,
    };
    setAuditLogs(prev => [newLog, ...prev]);

    setCurrentPortal('veteran');
    setActiveTab('overview');
  };

  return (
    <SukoonContext.Provider
      value={{
        currentUser,
        activeRole,
        activeForce,
        switchUser,
        switchRole,
        switchForce,
        currentPortal,
        setCurrentPortal,
        personnelVerification,
        setPersonnelVerification,
        logoutToPortalHome,
        completePersonnelVerification,
        completeVeteranVerification,
        activeTab,
        setActiveTab,
        isExplainableOpen,
        setIsExplainableOpen,
        isSosOpen,
        setIsSosOpen,
        isChatbotOpen,
        setIsChatbotOpen,
        isIdentityVerified,
        setIsIdentityVerified,
        isDarkMode,
        setIsDarkMode,
        welfareResult,
        sleep,
        updateSleep,
        spo2,
        addSpO2Reading,
        bloodPressure,
        addBloodPressure,
        heart,
        updateHeartMetrics,
        activity,
        addSteps,
        wearableConnected,
        syncWearables,
        meals,
        addMeal,
        deleteMeal,
        waterLiters,
        addWater,
        routines,
        addRoutineBlock,
        toggleRoutineComplete,
        deleteRoutineBlock,
        addNightDutyQuick,
        habits,
        toggleHabit,
        addHabit,
        tasks,
        toggleTask,
        addTask,
        goals,
        addGoal,
        expenses,
        addExpense,
        psychometrics,
        submitPsychometricTest,
        appointments,
        bookAppointment,
        cancelAppointment,
        confidentialReports,
        submitConfidentialReport,
        communityMessages,
        sendCommunityMessage,
        likeCommunityMessage,
        familyStatus,
        updateFamilyStatus,
        buddyCheckInStatus,
        triggerBuddyCheckIn,
        notifications,
        markNotificationRead,
        clearAllNotifications,
        privacySettings,
        updatePrivacySettings,
        auditLogs,
      }}
    >
      {children}
    </SukoonContext.Provider>
  );
};

export const useSukoon = () => {
  const context = useContext(SukoonContext);
  if (!context) {
    throw new Error('useSukoon must be used within a SukoonProvider');
  }
  return context;
};
