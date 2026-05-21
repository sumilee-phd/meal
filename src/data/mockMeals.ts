import { MealData, MealNutrition } from "../types";
import { formatDateKey, getKoreanDayOfWeek } from "../utils/dateUtils";

// A registry containing realistic macronutrients for dish calculations
export interface DishNutrition {
  name: string;
  kcal: number;
  protein: number; // grams
  carbs: number;   // grams
  fat: number;     // grams
  category: "밥류" | "국/찌개" | "반찬" | "디저트";
}

export const DISH_NUTRITION_MAP: Record<string, DishNutrition> = {
  // 밥류 (Rice)
  "친환경현미밥": { name: "친환경현미밥", kcal: 320, protein: 6, carbs: 70, fat: 1.5, category: "밥류" },
  "친환경 혼합잡곡밥": { name: "친환경 혼합잡곡밥", kcal: 330, protein: 7, carbs: 72, fat: 1.8, category: "밥류" },
  "현미밥": { name: "현미밥", kcal: 320, protein: 6, carbs: 70, fat: 1.5, category: "밥류" },
  "쌀밥": { name: "쌀밥", kcal: 310, protein: 5, carbs: 68, fat: 1.0, category: "밥류" },
  "참치마요덮밥": { name: "참치마요덮밥", kcal: 450, protein: 12, carbs: 65, fat: 15, category: "밥류" },
  "오므라이스": { name: "오므라이스", kcal: 480, protein: 11, carbs: 75, fat: 13, category: "밥류" },
  
  // 국/찌개 (Soups/Stews)
  "쇠고기미역국": { name: "쇠고기미역국", kcal: 90, protein: 8, carbs: 4, fat: 5, category: "국/찌개" },
  "한우 미역국": { name: "한우 미역국", kcal: 95, protein: 9, carbs: 4, fat: 5.5, category: "국/찌개" },
  "유부장국": { name: "유부장국", kcal: 50, protein: 3, carbs: 5, fat: 2, category: "국/찌개" },
  "가쓰오 장국": { name: "가쓰오 장국", kcal: 45, protein: 2, carbs: 4, fat: 1.5, category: "국/찌개" },
  "돼지고기 김치찌개": { name: "돼지고기 김치찌개", kcal: 245, protein: 14, carbs: 8, fat: 18, category: "국/찌개" },
  
  // 반찬 (Mains/Sides)
  "매콤돈육강정": { name: "매콤돈육강정", kcal: 280, protein: 15, carbs: 20, fat: 16, category: "반찬" },
  "수제 돈까스 & 특제소스": { name: "수제 돈까스 & 특제소스", kcal: 310, protein: 18, carbs: 22, fat: 17, category: "반찬" },
  "수제 치킨까스": { name: "수제 치킨까스", kcal: 410, protein: 20, carbs: 28, fat: 24, category: "반찬" },
  "수제 소시지 볶음": { name: "수제 소시지 볶음", kcal: 180, protein: 9, carbs: 12, fat: 11, category: "반찬" },
  "매콤떡볶이": { name: "매콤떡볶이", kcal: 220, protein: 5, carbs: 45, fat: 2, category: "반찬" },
  "시금치 나물무침": { name: "시금치 나물무침", kcal: 45, protein: 2, carbs: 3, fat: 3, category: "반찬" },
  "시금치 나물": { name: "시금치 나물", kcal: 45, protein: 2, carbs: 3, fat: 3, category: "반찬" },
  "참깨드레싱샐러드": { name: "참깨드레싱샐러드", kcal: 120, protein: 2, carbs: 8, fat: 10, category: "반찬" },
  "단무지": { name: "단무지", kcal: 15, protein: 0, carbs: 3, fat: 0, category: "반찬" },
  "배추김치": { name: "배추김치", kcal: 35, protein: 1.5, carbs: 6, fat: 0.2, category: "반찬" },
  "깍두기": { name: "깍두기", kcal: 30, protein: 1.2, carbs: 5, fat: 0.1, category: "반찬" },
  
  // 디저트 (Desserts)
  "쿨피스": { name: "쿨피스", kcal: 80, protein: 1, carbs: 18, fat: 0, category: "디저트" },
  "레몬 에이드": { name: "레몬 에이드", kcal: 90, protein: 0, carbs: 22, fat: 0, category: "디저트" },
  "요구르트": { name: "요구르트", kcal: 70, protein: 1.2, carbs: 16, fat: 0.1, category: "디저트" },
};

/**
 * Calculates sum values of calories and macro elements for a given array of dish names.
 */
export function calculateNutritionFromDishes(dishes: string[]): {
  kcal: number;
  nutrition: MealNutrition;
} {
  let totalKcal = 0;
  let totalProtein = 0;
  let totalCarbs = 0;
  let totalFat = 0;
  
  dishes.forEach(dish => {
    const data = DISH_NUTRITION_MAP[dish];
    if (data) {
      totalKcal += data.kcal;
      totalProtein += data.protein;
      totalCarbs += data.carbs;
      totalFat += data.fat;
    }
  });
  
  return {
    kcal: totalKcal,
    nutrition: {
      protein: Math.round(totalProtein),
      carbs: Math.round(totalCarbs),
      fat: Math.round(totalFat)
    }
  };
}

/**
 * Generates dynamic high school meal data for a 5-day week.
 * @param weekDates An array of 5 Date objects (Monday to Friday).
 */
export function generateMealsForWeek(weekDates: Date[]): MealData[] {
  if (weekDates.length < 5) return [];
  
  const SCHOOL_NAME = "씨마스고등학교";
  
  // Define menu specifications for each day Monday(0) - Friday(4)
  const menusSpec = [
    {
      // Monday
      lunch: {
        title: "치즈돈까스 정식",
        dishes: ["친환경현미밥", "쇠고기미역국", "수제 돈까스 & 특제소스", "참깨드레싱샐러드", "배추김치"],
        allergens: ["대두", "밀", "쇠고기", "돼지고기"]
      },
      dinner: {
        title: "참치마요 덮밥",
        dishes: ["참치마요덮밥", "유부장국", "매콤떡볶이", "단무지", "요구르트"],
        allergens: ["난류", "우유", "대두", "밀"]
      }
    },
    {
      // Tuesday
      lunch: {
        title: "매콤돈육강정 정식",
        dishes: ["친환경현미밥", "쇠고기미역국", "매콤돈육강정", "참깨드레싱샐러드", "배추김치"],
        allergens: ["대두", "밀", "쇠고기", "돼지고기"]
      },
      dinner: {
        title: "소시지야채볶음 세트",
        dishes: ["쌀밥", "가쓰오 장국", "수제 소시지 볶음", "단무지", "쿨피스"],
        allergens: ["우유", "대두", "밀", "돼지고기"]
      }
    },
    {
      // Wednesday
      lunch: {
        title: "수제돈까스 특정식",
        dishes: ["친환경 혼합잡곡밥", "한우 미역국", "수제 돈까스 & 특제소스", "시금치 나물무침", "배추김치"],
        allergens: ["소고기", "돼지고기", "밀", "대두"]
      },
      dinner: {
        title: "수제 오므라이스",
        dishes: ["오므라이스", "가쓰오 장국", "수제 소시지 볶음", "깍두기"],
        allergens: ["난류", "돼지고기", "대두", "밀"]
      }
    },
    {
      // Thursday
      lunch: {
        title: "치즈돈까스 정식",
        dishes: ["친환경현미밥", "쇠고기미역국", "수제 돈까스 & 특제소스", "참깨드레싱샐러드", "배추김치"],
        allergens: ["대두", "밀", "쇠고기", "돼지고기"]
      },
      dinner: {
        title: "참치마요덮밥 세트",
        dishes: ["참치마요덮밥", "유부장국", "매콤떡볶이", "단무지", "쿨피스"],
        allergens: ["난류", "우유", "대두", "밀"]
      }
    },
    {
      // Friday
      lunch: {
        title: "수제치킨가스 밥상",
        dishes: ["현미밥", "돼지고기 김치찌개", "시금치 나물", "수제 치킨까스"],
        allergens: ["대두", "밀", "돼지고기"]
      },
      dinner: {
        title: "오므라이스 디저트 세트",
        dishes: ["오므라이스", "유부장국", "단무지", "요구르트"],
        allergens: ["난류", "우유", "대두", "밀"]
      }
    }
  ];
  
  const meals: MealData[] = [];
  
  weekDates.forEach((date, index) => {
    const spec = menusSpec[index] || menusSpec[0];
    const dayName = getKoreanDayOfWeek(date);
    const dateKey = formatDateKey(date);
    
    // Create Lunch (중식)
    const lunchStats = calculateNutritionFromDishes(spec.lunch.dishes);
    meals.push({
      id: `${dateKey}-lunch`,
      schoolName: SCHOOL_NAME,
      date: date,
      dateKey: dateKey,
      dayOfWeek: dayName,
      mealType: "중식",
      title: spec.lunch.title,
      dishes: spec.lunch.dishes,
      totalCalories: lunchStats.kcal,
      nutrition: lunchStats.nutrition,
      allergens: spec.lunch.allergens
    });
    
    // Create Dinner (석식)
    const dinnerStats = calculateNutritionFromDishes(spec.dinner.dishes);
    meals.push({
      id: `${dateKey}-dinner`,
      schoolName: SCHOOL_NAME,
      date: date,
      dateKey: dateKey,
      dayOfWeek: dayName,
      mealType: "석식",
      title: spec.dinner.title,
      dishes: spec.dinner.dishes,
      totalCalories: dinnerStats.kcal,
      nutrition: dinnerStats.nutrition,
      allergens: spec.dinner.allergens
    });
  });
  
  return meals;
}
