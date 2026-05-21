import { Calendar, Sun, Moon, Sparkles, TrendingUp } from "lucide-react";
import { MealData } from "../types";
import { getWeekDates, getWeekOfMonth, getKoreanDayOfWeek, formatDateKey } from "../utils/dateUtils";

interface DietTabProps {
  today: Date;
  meals: MealData[];
  selectedDate: Date;
  setSelectedDate: (date: Date) => void;
}

export default function DietTab({ today, meals, selectedDate, setSelectedDate }: DietTabProps) {
  const weekDates = getWeekDates(selectedDate);
  const { month, week } = getWeekOfMonth(selectedDate);
  const todayKey = formatDateKey(today);

  // Filter meals for the currently selected date
  const selectedDateKey = formatDateKey(selectedDate);
  const activeLunch = meals.find(m => m.dateKey === selectedDateKey && m.mealType === "중식");
  const activeDinner = meals.find(m => m.dateKey === selectedDateKey && m.mealType === "석식");

  return (
    <div className="flex flex-col gap-5 animate-fadeIn pb-12">
      {/* Title & Weekly Context */}
      <section className="flex items-end justify-between">
        <div>
          <h2 className="font-sans text-2xl font-bold text-[#1c1c17] tracking-tight">주간 식단</h2>
          <p className="font-sans text-sm text-[#747967] mt-1 font-semibold">
            {month}월 {week}주차
          </p>
        </div>
        <div className="bg-[#d2ea7a] text-[#3c5500] px-4 py-2 rounded-full text-xs font-bold flex items-center gap-1.5 shadow-sm active:scale-95 transition-transform">
          <Calendar className="w-4 h-4" />
          <span>전체보기</span>
        </div>
      </section>

      {/* Date Selector Row */}
      <section className="bg-white rounded-3xl p-4 shadow-[0_4px_16px_0px_rgba(79,111,0,0.04)] border border-[#e5e2db]/50">
        <div className="flex justify-between items-center gap-2 overflow-x-auto no-scrollbar py-1">
          {weekDates.map((date, idx) => {
            const dayName = getKoreanDayOfWeek(date);
            const dateStr = String(date.getDate());
            const key = formatDateKey(date);
            const isSelected = key === selectedDateKey;
            const isActualToday = key === todayKey;

            return (
              <button
                key={idx}
                onClick={() => setSelectedDate(date)}
                className={`flex-1 min-w-[56px] flex flex-col items-center justify-center py-4 rounded-full transition-all duration-300 relative ${
                  isSelected
                    ? "bg-[#3c5500] text-white shadow-md scale-105"
                    : "bg-[#f6f3eb] text-[#444939] hover:bg-[#ebe8e0]"
                }`}
              >
                <span className="text-[11px] font-bold tracking-tight opacity-80">{dayName}</span>
                <span className="text-lg font-bold mt-1 tracking-tight">{dateStr}</span>
                
                {/* Active indicator below today's button */}
                {isActualToday && (
                  <div className={`absolute bottom-1.5 w-1.5 h-1.5 rounded-full ${isSelected ? "bg-[#c9f17c]" : "bg-[#3c5500] animate-pulse"}`} />
                )}
              </button>
            );
          })}
        </div>
      </section>

      {/* Meal Selection Cards */}
      <section className="flex flex-col gap-5">
        {/* LUNCH CARD */}
        <article className="bg-white rounded-[24px] shadow-[0_4px_16px_0px_rgba(79,111,0,0.08)] p-6 flex flex-col overflow-hidden relative border border-[#e5e2db]/50 ring-1 ring-[#3c5500]/5">
          <div className="absolute -top-10 -right-10 w-32 h-32 bg-[#d2ea7a]/15 rounded-full blur-2xl pointer-events-none"></div>
          
          <div className="flex items-center justify-between mb-4 z-10">
            <div className="bg-[#d2ea7a] text-[#3c5500] px-3.5 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1.5 border border-[#3c5500]/10">
              <Sun className="w-4 h-4 fill-[#3c5500] stroke-none" />
              <span>중식</span>
            </div>
            
            {activeLunch && (
              <span className="text-[#3c5500] text-lg font-bold">
                {activeLunch.totalCalories}{" "}
                <span className="text-xs text-[#747967] font-semibold">kcal</span>
              </span>
            )}
          </div>

          {activeLunch ? (
            <>
              <h3 className="text-md font-bold text-[#3c5500] mb-3 border-l-2 border-[#3c5500] pl-2">
                {activeLunch.title}
              </h3>
              <ul className="flex flex-col gap-2.5 mb-6 z-10">
                {activeLunch.dishes.map((dish, i) => (
                  <li key={i} className="flex items-center justify-between text-sm py-0.5 border-b border-[#fcf9f1]">
                    <span className="text-[#1c1c17] font-semibold">{dish}</span>
                    <div className="flex gap-1.5 items-center">
                      {dish.includes("가쓰오") && (
                        <span className="bg-[#f6f3eb] text-[#444939] px-1.5 py-0.5 rounded text-[10px] uppercase font-bold">국류</span>
                      )}
                      {dish.includes("찌개") && (
                        <span className="bg-[#ffdad6] text-[#93000a] px-1.5 py-0.5 rounded text-[10px] uppercase font-bold">매운맛</span>
                      )}
                      {dish.includes("돈까스") && (
                        <span className="bg-[#c9f07c]/70 text-[#141f00] px-1.5 py-0.5 rounded text-[10px] uppercase font-bold">주메뉴</span>
                      )}
                    </div>
                  </li>
                ))}
              </ul>

              {/* Protein indicator */}
              <div className="mt-auto bg-[#f6f3eb] rounded-2xl p-4 z-10">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-xs text-[#444939] font-bold flex items-center gap-1">
                    <TrendingUp className="w-3.5 h-3.5 text-[#3c5500]" />
                    단백질 대비 달성률
                  </span>
                  <span className="text-xs font-bold text-[#3c5500]">85%</span>
                </div>
                <div className="w-full bg-[#e5e2db] rounded-full h-2 overflow-hidden">
                  <div className="bg-[#3c5500] h-full rounded-full transition-all duration-500" style={{ width: "85%" }}></div>
                </div>
              </div>
            </>
          ) : (
            <p className="text-sm text-[#747967] text-center py-10">오늘 식단 데이터가 유효하지 않습니다.</p>
          )}
        </article>

        {/* DINNER CARD */}
        <article className="bg-white rounded-[24px] shadow-[0_4px_16px_0px_rgba(79,111,0,0.08)] p-6 flex flex-col overflow-hidden relative border border-[#e5e2db]/50 ring-1 ring-[#3c5500]/5">
          <div className="absolute -bottom-10 -left-10 w-32 h-32 bg-[#485229]/5 rounded-full blur-2xl pointer-events-none"></div>
          
          <div className="flex items-center justify-between mb-4 z-10">
            <div className="bg-[#f6f3eb] text-[#444939] px-3.5 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1.5">
              <Moon className="w-4 h-4 fill-[#444939] stroke-none" />
              <span>석식</span>
            </div>
            
            {activeDinner && (
              <span className="text-[#747967] text-lg font-bold">
                {activeDinner.totalCalories}{" "}
                <span className="text-xs text-[#747967] font-semibold">kcal</span>
              </span>
            )}
          </div>

          {activeDinner ? (
            <>
              <h3 className="text-md font-bold text-[#444939] mb-3 border-l-2 border-[#747967] pl-2">
                {activeDinner.title}
              </h3>
              <ul className="flex flex-col gap-2.5 mb-6 z-10">
                {activeDinner.dishes.map((dish, i) => (
                  <li key={i} className="flex items-center justify-between text-sm py-0.5 border-b border-[#fcf9f1]">
                    <span className="text-[#1c1c17] font-semibold">{dish}</span>
                  </li>
                ))}
              </ul>

              {/* Protein indicator */}
              <div className="mt-auto bg-[#f6f3eb] rounded-2xl p-4 z-10">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-xs text-[#444939] font-bold flex items-center gap-1">
                    <TrendingUp className="w-3.5 h-3.5 text-[#536500]" />
                    단백질 대비 달성률
                  </span>
                  <span className="text-xs font-bold text-[#536500]">60%</span>
                </div>
                <div className="w-full bg-[#e5e2db] rounded-full h-2 overflow-hidden">
                  <div className="bg-[#536500] h-full rounded-full transition-all duration-500" style={{ width: "60%" }}></div>
                </div>
              </div>
            </>
          ) : (
            <p className="text-sm text-[#747967] text-center py-10">오늘 식단 데이터가 유효하지 않습니다.</p>
          )}
        </article>
      </section>
    </div>
  );
}
