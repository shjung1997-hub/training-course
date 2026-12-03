export type Gender = 'male' | 'female';

export type FitnessDomain = 'cardio' | 'flexibility' | 'strength' | 'power';

export type PapsGrade = 1 | 2 | 3 | 4 | 5;

export interface FitnessMeasurements {
  shuttleRun: number; // 왕복오래달리기 (회)
  sitAndReach: number; // 앉아윗몸앞으로굽히기 (cm)
  curlUp: number; // 윗몸말아올리기 (회)
  dash50m: number; // 50m 달리기 (초)
}

export interface StudentProfile {
  id: string;
  name: string;
  className: string;
  gender: Gender;
  measurements: FitnessMeasurements;
  updatedAt: string;
}

export interface DomainEvaluation {
  domain: FitnessDomain;
  label: string;
  measurementName: string;
  valueText: string;
  grade: PapsGrade;
  gradeLabel: string;
  normalizedScore: number; // 0-100 for chart visualization
  needsFocus: boolean;
}

export interface StudentEvaluation {
  student: StudentProfile;
  domains: DomainEvaluation[];
  averageGrade: number;
  weakDomains: FitnessDomain[];
  strongDomains: FitnessDomain[];
  summaryText: string;
}

export type ExerciseDifficulty = '기초' | '표준' | '도전';

export type DiagramKey =
  | 'jumping_jack'
  | 'high_knees'
  | 'step_burpee'
  | 'mountain_climber'
  | 'squat'
  | 'knee_pushup'
  | 'plank'
  | 'dead_bug'
  | 'good_morning'
  | 'cat_cow'
  | 'lunge_twist'
  | 'shoulder_opener'
  | 'lateral_hop'
  | 'mini_jump_squat'
  | 'quick_step'
  | 'skater_step';

export interface Exercise {
  id: string;
  name: string;
  domain: FitnessDomain;
  difficulty: ExerciseDifficulty;
  needsDualView: boolean;
  frontCue: string;
  sideCue: string;
  targetBenefit: string;
  postureSteps: [string, string, string];
  partnerChecks: [string, string, string];
  precautions: [string, string];
  breathingCue: string;
  imageUrl?: string;
  diagramKey: DiagramKey;
}

export type ProgramDuration = 5 | 6 | 8 | 10;

export type PartnerMode = 'partner-individual' | 'partner-shared' | 'solo';

export interface WorkoutRound {
  roundNumber: number;
  exerciseA: Exercise;
  exerciseB: Exercise;
  reasonA: string;
  reasonB: string;
}

export interface WorkoutSessionLog {
  id: string;
  completedAt: string;
  durationMinutes: ProgramDuration;
  mode: PartnerMode;
  studentAName: string;
  studentBName?: string;
  roundsCompleted: number;
  postureChecksPassed: number;
}
