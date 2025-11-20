export type Gender = 'Male' | 'Female' | 'Other';
export const GENDERS = ['Male', 'Female', 'Other'] as const;

export type Goal =
  | 'Lose Weight'
  | 'Build Muscle'
  | 'Maintenance'
  | 'Increase Strength';
export const GOALS = ['Lose Weight', 'Build Muscle', 'Maintenance', 'Increase Strength'] as const;

export type Experience = 'Beginner' | 'Intermediate' | 'Advanced';
export const EXPERIENCES = ['Beginner', 'Intermediate', 'Advanced'] as const;

export type Equipment =
  | 'Full Gym'
  | 'Home Gym (Dumbbells/Bench)'
  | 'Bodyweight Only';
export const EQUIPMENTS = ['Full Gym', 'Home Gym (Dumbbells/Bench)', 'Bodyweight Only'] as const;

export interface UserProfile {
  age: number;
  height: number; // cm
  weight: number; // kg
  gender: Gender;
  goal: Goal;
  experience: Experience;
  equipment: Equipment;
  daysPerWeek: number;
}

export interface Exercise {
  name: string;
  sets: string;
  reps: string;
  rest: string;
  notes: string;
}

export interface WorkoutDay {
  dayName: string;
  focus: string;
  exercises: Exercise[];
}

export interface NutritionPlan {
  calories: number;
  protein: number;
  carbs: number;
  fats: number;
  mealExamples: string[];
  hydrationGoal: string;
}

export interface FitnessPlan {
  summary: string;
  workoutRoutine: WorkoutDay[];
  nutrition: NutritionPlan;
}

export type ChatMessage = {
  role: 'user' | 'model';
  text: string;
  timestamp: number;
};