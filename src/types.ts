export interface MealNutrition {
  protein: number; // in grams
  carbs: number;   // in grams
  fat: number;     // in grams
}

export interface MealData {
  id: string;
  schoolName: string; // "씨마스고등학교"
  date: Date;
  dateKey: string;     // "YYYYMMDD"
  dayOfWeek: string;   // "월" | "화" | "수" | "목" | "금" | "토" | "일"
  mealType: "중식" | "석식";
  title: string;
  dishes: string[];
  totalCalories: number;
  nutrition: MealNutrition;
  allergens: string[];
}

export interface UserProfile {
  name: string;
  gradeClassNum: string; // "2학년 3반 15번"
  allergies: string[];   // ["우유", "땅콩", etc.]
  allergyNotice: boolean;
  dailyMealNotice: boolean;
  mealNoticeTime: string; // "오전 8:00"
}
