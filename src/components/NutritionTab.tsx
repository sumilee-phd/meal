import { useState, useEffect } from "react";
import { Calculator, Check, CheckSquare, Square, Save, HelpCircle, Flame } from "lucide-react";
import { MealData } from "../types";
import { formatDateKey, getDefaultSelectedDate } from "../utils/dateUtils";
import { DISH_NUTRITION_MAP, DishNutrition } from "../data/mockMeals";

interface NutritionTabProps {
  today: Date;
  meals: MealData[];
}

export default function NutritionTab({ today, meals }: NutritionTabProps) {
  const targetDate = getDefaultSelectedDate(today);
  const targetDateKey = formatDateKey(targetDate);

  // Find today's lunch (중식) as the reference menu for nutrition calculator
  const todayLunch = meals.find(m => m.dateKey === targetDateKey && m.mealType === "중식");

  // Load the dishes and map them to full nutrition records
  const initialDishes: DishNutrition[] = todayLunch
    ? todayLunch.dishes
        .map(dish => DISH_NUTRITION_MAP[dish])
        .filter((d): d is DishNutrition => !!d)
    : [];

  const [selectedCategory, setSelectedCategory] = useState<string>("전체");
  const [checkedDishNames, setCheckedDishNames] = useState<string[]>([]);
  const [showSavedToast, setShowSavedToast] = useState<boolean>(false);

  // By default, check all dishes to initialize the calculator as fully loaded
  useEffect(() => {
    if (initialDishes.length > 0) {
      setCheckedDishNames(initialDishes.map(d => d.name));
    }
  }, [todayLunch?.id]); // Recalculate if today's menu id changes

  const toggleDish = (dishName: string) => {
    if (checkedDishNames.includes(dishName)) {
      setCheckedDishNames(checkedDishNames.filter(name => name !== dishName));
    } else {
      setCheckedDishNames([...checkedDishNames, dishName]);
    }
  };

  // Compute live sums based on currently checked items
  const totals = checkedDishNames.reduce(
    (acc, name) => {
      const nutrition = DISH_NUTRITION_MAP[name];
      if (nutrition) {
        acc.kcal += nutrition.kcal;
        acc.protein += nutrition.protein;
        acc.carbs += nutrition.carbs;
        acc.fat += nutrition.fat;
      }
      return acc;
    },
    { kcal: 0, protein: 0, carbs: 0, fat: 0 }
  );

  // Filter dishes based on category
  const categories = ["전체", "밥류", "국/찌개", "반찬", "디저트"];
  const filteredDishes = initialDishes.filter(dish => {
    if (selectedCategory === "전체") return true;
    return dish.category === selectedCategory;
  });

  const handleSave = () => {
    setShowSavedToast(true);
    setTimeout(() => {
      setShowSavedToast(false);
    }, 2500);
  };

  // Standard guideline target values for progress percent bars
  const targetValues = {
    protein: 55, // grams daily target
    carbs: 130,  // grams daily target
    fat: 60      // grams daily target
  };

  const getPercent = (value: number, target: number) => {
    return Math.min(Math.round((value / target) * 100), 100);
  };

  return (
    <div className="flex flex-col gap-6 animate-fadeIn pb-12">
      {/* Toast Announcement */}
      {showSavedToast && (
        <div className="fixed top-20 left-1/2 -translate-x-1/2 bg-[#3c5500] text-white font-sans text-xs font-bold px-4 py-2.5 rounded-full shadow-lg z-50 flex items-center gap-2 animate-bounce">
          <Check className="w-4 h-4 stroke-[3]" />
          <span>오늘 먹은 영양 계산 결과가 헬스 다이어리에 저장되었습니다!</span>
        </div>
      )}

      {/* Title block */}
      <section>
        <h2 className="font-sans text-2xl font-bold text-[#1c1c17] tracking-tight">영양계산</h2>
        <p className="text-xs text-[#747967] mt-1 font-semibold">
          오늘 먹은 메뉴를 선택하여 섭취 요리 영양 성분을 정확히 검산해 보세요.
        </p>
      </section>

      {/* Live Calculated Stats Card */}
      <section className="bg-white rounded-[24px] p-5 shadow-[0_4px_16px_0px_rgba(79,111,0,0.08)] border border-[#e5e2db]/50 flex flex-col gap-4 relative overflow-hidden">
        <div className="absolute -top-12 -right-12 w-32 h-32 bg-[#c9f17c]/20 rounded-full blur-2xl pointer-events-none"></div>
        
        <div className="flex justify-between items-center z-10">
          <h3 className="font-sans text-md font-bold text-[#1c1c17] flex items-center gap-2">
            <Calculator className="w-5 h-5 text-[#3c5500]" />
            오늘의 선택 영양
          </h3>
          <span className="text-[10px] text-[#747967] font-semibold bg-[#f6f3eb] px-2 py-0.5 rounded">
            중식 기준
          </span>
        </div>

        <div className="flex items-end gap-1.5 my-1 z-10">
          <span className="font-sans text-4xl font-black text-[#3c5500] tracking-tight leading-none">
            {totals.kcal}
          </span>
          <span className="text-xs text-[#747967] uppercase font-bold mb-0.5">kcal</span>
        </div>

        <div className="flex flex-col gap-3.5 z-10">
          {/* Protein */}
          <div className="flex flex-col gap-1">
            <div className="flex justify-between items-center text-xs">
              <span className="text-[#444939] font-bold">단백질</span>
              <span className="text-[#3c5500] font-black">{totals.protein} g</span>
            </div>
            <div className="w-full h-1.5 bg-[#f6f3eb] rounded-full overflow-hidden">
              <div
                className="bg-[#3c5500] h-full rounded-full transition-all duration-500"
                style={{ width: `${getPercent(totals.protein, targetValues.protein)}%` }}
              />
            </div>
          </div>

          {/* Carbs */}
          <div className="flex flex-col gap-1">
            <div className="flex justify-between items-center text-xs">
              <span className="text-[#444939] font-bold">탄수화물</span>
              <span className="text-[#3c5500] font-black">{totals.carbs} g</span>
            </div>
            <div className="w-full h-1.5 bg-[#f6f3eb] rounded-full overflow-hidden">
              <div
                className="bg-[#add463] h-full rounded-full transition-all duration-500"
                style={{ width: `${getPercent(totals.carbs, targetValues.carbs)}%` }}
              />
            </div>
          </div>

          {/* Fat */}
          <div className="flex flex-col gap-1">
            <div className="flex justify-between items-center text-xs">
              <span className="text-[#444939] font-bold">지방</span>
              <span className="text-[#3c5500] font-black">{totals.fat} g</span>
            </div>
            <div className="w-full h-1.5 bg-[#f6f3eb] rounded-full overflow-hidden">
              <div
                className="bg-[#c1cc98] h-full rounded-full transition-all duration-500"
                style={{ width: `${getPercent(totals.fat, targetValues.fat)}%` }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Dishes select region */}
      <section className="flex flex-col gap-4">
        {/* Category Scroll selector */}
        <div className="flex gap-2 pb-1 overflow-x-auto no-scrollbar -mx-2 px-2">
          {categories.map((cat, idx) => (
            <button
              key={idx}
              onClick={() => setSelectedCategory(cat)}
              className={`shrink-0 text-xs font-bold px-4 py-2 rounded-full transition-all border ${
                selectedCategory === cat
                  ? "bg-[#3c5500] text-white border-transparent"
                  : "bg-[#f1eee6] text-[#444939] border-[#e5e2db] hover:bg-[#ebe8e0]"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* List of checked elements */}
        <div className="flex flex-col gap-3">
          {filteredDishes.length > 0 ? (
            filteredDishes.map((dish, i) => {
              const checked = checkedDishNames.includes(dish.name);
              return (
                <button
                  key={i}
                  onClick={() => toggleDish(dish.name)}
                  className={`border-2 text-left p-4 rounded-xl flex items-center justify-between transition-all duration-300 active:scale-98 ${
                    checked
                      ? "bg-[#f6f3eb] border-[#3c5500] shadow-sm shadow-[#3c5500]/5"
                      : "bg-[#ffffff] border-transparent shadow-[0_2px_8px_rgba(79,111,0,0.04)] hover:bg-[#fcf9f1]"
                  }`}
                >
                  <div className="flex flex-col">
                    <span className="text-sm font-bold text-[#1c1c17]">{dish.name}</span>
                    <span className="text-[11px] text-[#747967] mt-0.5 font-semibold">
                      {dish.kcal} kcal · 단 {dish.protein}g · 탄 {dish.carbs}g · 지 {dish.fat}g
                    </span>
                  </div>
                  
                  <div
                    className={`w-6 h-6 rounded-full flex items-center justify-center transition-colors border ${
                      checked
                        ? "bg-[#3c5500] text-white border-transparent"
                        : "border-[#outline-variant] bg-white text-transparent"
                    }`}
                  >
                    <Check className="w-3.5 h-3.5 stroke-[3]" />
                  </div>
                </button>
              );
            })
          ) : (
            <p className="text-xs text-[#747967] text-center py-8">
              이 분류에 해당하는 메뉴가 존재하지 않습니다.
            </p>
          )}
        </div>
      </section>

      {/* Save Button */}
      <div className="mt-2">
        <button
          onClick={handleSave}
          className="w-full bg-[#3c5500] hover:bg-[#3c5500]/90 text-white font-sans text-md font-bold py-4 rounded-2xl shadow-[0_4px_16px_0px_rgba(60,85,0,0.2)] transition-all active:scale-[0.97] flex items-center justify-center gap-2"
        >
          <Save className="w-5 h-5" />
          <span>계산 결과 저장하기</span>
        </button>
      </div>

      <footer className="text-center">
        <p className="text-[10px] text-[#747967]">
          개인 신체 스펙에 따른 권장 비율은 한국인 일일 영양 기준치 데이터 기반으로 매핑되었습니다.
        </p>
      </footer>
    </div>
  );
}
