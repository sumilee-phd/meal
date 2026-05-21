import { useState } from "react";
import { Heart, Flame, Sun, Moon, Sparkles, HelpCircle, ArrowRight } from "lucide-react";
import { MealData, UserProfile } from "../types";
import { formatKoreanDate, formatDateKey, getTodayKST, getDefaultSelectedDate } from "../utils/dateUtils";

interface HomeTabProps {
  today: Date;
  meals: MealData[];
  userProfile: UserProfile;
}

export default function HomeTab({ today, meals, userProfile }: HomeTabProps) {
  const [favorite, setFavorite] = useState(false);

  const isWeekend = today.getDay() === 0 || today.getDay() === 6;
  const targetDate = getDefaultSelectedDate(today);
  const targetDateKey = formatDateKey(targetDate);

  // Find meals active for the target date
  const todaysLunch = meals.find(m => m.dateKey === targetDateKey && m.mealType === "중식");
  const todaysDinner = meals.find(m => m.dateKey === targetDateKey && m.mealType === "석식");

  // Filter which dishes have user allergens
  const highlightAllergens = (dishes: string[], allergens: string[]) => {
    return dishes.map(dish => {
      const containsUserAllergen = userProfile.allergies.some(allergy => 
        dish.includes(allergy)
      );
      return { name: dish, isAlert: containsUserAllergen };
    });
  };

  const lunchDishes = todaysLunch ? highlightAllergens(todaysLunch.dishes, todaysLunch.allergens) : [];
  const dinnerDishes = todaysDinner ? highlightAllergens(todaysDinner.dishes, todaysDinner.allergens) : [];

  // Hero lunch meal selection
  const heroMeal = todaysLunch || {
    title: "김치돈까스 정식",
    totalCalories: 845,
    dishes: ["친환경현미밥", "쇠고기미역국", "수제 돈까스 & 특제소스", "참깨드레싱샐러드", "배추김치"]
  };

  return (
    <div className="flex flex-col gap-6 animate-fadeIn pb-12">
      {/* Hello Greeting Header Block */}
      <section className="bg-gradient-to-br from-[#c9f07c]/40 to-[#dde8b2]/30 rounded-3xl p-5 shadow-[0_4px_16px_0px_rgba(79,111,0,0.04)] ring-1 ring-[#3c5500]/5">
        <div className="flex justify-between items-center">
          <div>
            <p className="text-xs font-bold text-[#3c5500] uppercase tracking-wider">오늘의 날짜와 급식 뉴스</p>
            <h2 className="font-sans text-2xl font-bold text-[#1c1c17] mt-1 lg:text-3xl">
              {formatKoreanDate(today)}
            </h2>
          </div>
          {isWeekend && (
            <span className="bg-[#ba1a1a]/10 text-[#ba1a1a] text-xs font-bold px-2.5 py-1 rounded-full animate-pulse border border-[#ba1a1a]/20">
              주말 운영 모드
            </span>
          )}
        </div>
        
        {isWeekend && (
          <div className="mt-4 p-3 bg-white/75 backdrop-blur-sm rounded-xl text-xs text-[#485229] border border-[#3c5500]/10 flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-[#3c5500] shrink-0" />
            <span>
               오늘은 <strong>즐거운 주말</strong>입니다. 다음 급식일인 <strong>{formatKoreanDate(targetDate)}</strong> 식단을 인공지능이 자동으로 매핑해 먼저 안내해 드립니다!
            </span>
          </div>
        )}
      </section>

      {/* Hero Card (Premium Recommendation) */}
      <section className="bg-white rounded-[24px] shadow-[0_4px_16px_0px_rgba(79,111,0,0.08)] overflow-hidden border border-[#e5e2db]/50 flex flex-col transition-all duration-300 hover:shadow-[0_8px_24px_0px_rgba(79,111,0,0.12)]">
        <div className="relative w-full h-48 bg-[#ebe8e0] overflow-hidden">
          <img
            alt="오늘의 추천 급식"
            className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuBL69e-ubBhPPvOEBllyYil1JdLP2dJdToJxkese9y9DiWxWMPMkoT4-pwmmbwlLMMXnjVBG6R3fIgQFTsTvLypujSXvUVlkE--CQyKT8BERLrW5ktmYaInjgyUZnaRSAE5scvfYpoNxNyJySFMnfZ2iNLuWmTn-uJqJ2QCFiXloQoS2q2PguKO1OKGMxUBpokq4Wx3LjERsjg1FsKI01qFtPcA_6XYRvhUw72bLyuTfiC53lacZ3zwGGCNX19u4Na2orzOHzHrTqHD"
            referrerPolicy="no-referrer"
          />
          
          <div className="absolute top-4 left-4 bg-[#ffdad6] text-[#93000a] text-xs font-bold px-3 py-1 rounded-full border border-[#ba1a1a]/20 backdrop-blur-md shadow-sm flex items-center gap-1">
            <Sparkles className="w-3.5 h-3.5" />
            {isWeekend ? "다음 주 추천 급식" : "오늘의 추천 급식"}
          </div>

          <button
            onClick={() => setFavorite(!favorite)}
            className="absolute top-4 right-4 bg-white/80 backdrop-blur-md p-2 rounded-full shadow-sm text-[#3c5500] hover:bg-white transition-all active:scale-90"
            aria-label="찜하기"
          >
            <Heart className={`w-5 h-5 transition-all ${favorite ? "fill-[#3c5500] stroke-[#3c5500]" : "stroke-[#3c5500]"}`} />
          </button>
        </div>

        <div className="p-5 flex flex-col gap-2">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-xs font-bold text-[#747967]">
                {isWeekend ? `다음 급식일: ${formatKoreanDate(targetDate)}` : "씨마스고등학교 영양 조리실 추천"}
              </p>
              <h3 className="font-sans text-xl font-bold text-[#3c5500] mt-1">
                {heroMeal.title}
              </h3>
            </div>
            <div className="bg-[#d2ea7a]/50 text-[#3c5500] px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1 border border-[#3c5500]/10">
              <Flame className="w-4 h-4 text-[#3c5500]" />
              {heroMeal.totalCalories} kcal
            </div>
          </div>
          <p className="text-xs text-[#444939] leading-relaxed mt-1">
            바삭한 튀김옷 속에 고소한 모짜렬라 치즈가 듬뿍 들어간 수제 치즈돈까스입니다. 상큼한 레몬을 곁들인 샐러드와 진한 쇠고기 미역국이 함께 제공되어 조화로운 영양 상태를 유지합니다.
          </p>
        </div>
      </section>

      {/* Meals Title banner */}
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-bold text-[#1c1c17] flex items-center gap-2">
          {isWeekend ? "다음 급식일 식단표" : "오늘 하루의 식단표"}
        </h3>
        <span className="bg-[#ebe8e0] text-[#747967] text-xs font-bold px-3 py-1 rounded-full">
          중식 & 석식
        </span>
      </div>

      {/* Lunch Menu details */}
      <article className="bg-white rounded-[24px] shadow-[0_4px_16px_0px_rgba(79,111,0,0.06)] p-5 border border-[#e5e2db]/50 relative overflow-hidden ring-1 ring-[#3c5500]/5">
        <div className="absolute top-0 left-0 w-1.5 h-full bg-[#3c5500]"></div>
        
        <div className="flex justify-between items-center mb-4 pl-1">
          <div className="flex items-center gap-2 text-[#3c5500]">
            <Sun className="w-5 h-5 fill-[#3c5500]" />
            <h4 className="font-sans text-lg font-bold">중식</h4>
          </div>
          <span className="text-xs text-[#747967] bg-[#f6f3eb] px-2.5 py-1 rounded-md font-semibold">
            11:30 - 13:00
          </span>
        </div>

        {todaysLunch ? (
          <>
            <ul className="flex flex-col gap-2.5 pl-1 mb-4">
              {lunchDishes.map((dish, i) => (
                <li key={i} className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className={`w-2 h-2 rounded-full ${dish.isAlert ? "bg-[#ba1a1a]" : "bg-[#d2ea7a]"}`} />
                    <span className={`text-sm ${dish.isAlert ? "text-[#ba1a1a] font-bold" : "text-[#1c1c17]"}`}>
                      {dish.name}
                    </span>
                  </div>
                  {dish.isAlert && (
                    <span className="bg-[#ffdad6] text-[#93000a] text-[10px] font-bold px-1.5 py-0.5 rounded border border-[#ba1a1a]/20">
                      알레르기 경고!
                    </span>
                  )}
                </li>
              ))}
            </ul>
            
            <div className="flex flex-wrap gap-1.5 mt-4 pt-4 border-t border-[#e5e2db]/50 pl-1">
              {todaysLunch.allergens.map((allergy, idx) => {
                const isUserAllergy = userProfile.allergies.includes(allergy);
                return (
                  <span
                    key={idx}
                    className={`text-[10px] font-bold px-2.5 py-1 rounded-full border transition-colors ${
                      isUserAllergy
                        ? "bg-[#ffdad6] text-[#93000a] border-[#ba1a1a]"
                        : "bg-[#ebe8e0] text-[#1c1c17] border-transparent"
                    }`}
                  >
                    {allergy}
                  </span>
                );
              })}
            </div>
          </>
        ) : (
          <p className="text-sm text-[#747967] text-center py-6">급식 식단 정보가 등록되지 않았습니다.</p>
        )}
      </article>

      {/* Dinner Menu details */}
      <article className="bg-white rounded-[24px] shadow-[0_4px_16px_0px_rgba(79,111,0,0.06)] p-5 border border-[#e5e2db]/50 relative overflow-hidden ring-1 ring-[#3c5500]/5">
        <div className="absolute top-0 left-0 w-1.5 h-full bg-[#d2ea7a]"></div>
        
        <div className="flex justify-between items-center mb-4 pl-1">
          <div className="flex items-center gap-2 text-[#485229]">
            <Moon className="w-5 h-5 fill-[#485229] stroke-transparent" />
            <h4 className="font-sans text-lg font-bold">석식</h4>
          </div>
          <span className="text-xs text-[#747967] bg-[#f6f3eb] px-2.5 py-1 rounded-md font-semibold">
            17:30 - 18:30
          </span>
        </div>

        {todaysDinner ? (
          <>
            <ul className="flex flex-col gap-2.5 pl-1 mb-4">
              {dinnerDishes.map((dish, i) => (
                <li key={i} className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className={`w-2 h-2 rounded-full ${dish.isAlert ? "bg-[#ba1a1a]" : "bg-[#ebe8e0]"}`} />
                    <span className={`text-sm ${dish.isAlert ? "text-[#ba1a1a] font-bold" : "text-[#1c1c17]"}`}>
                      {dish.name}
                    </span>
                  </div>
                  {dish.isAlert && (
                    <span className="bg-[#ffdad6] text-[#93000a] text-[10px] font-bold px-1.5 py-0.5 rounded border border-[#ba1a1a]/20">
                      알레르기 경고!
                    </span>
                  )}
                </li>
              ))}
            </ul>
            
            <div className="flex flex-wrap gap-1.5 mt-4 pt-4 border-t border-[#e5e2db]/50 pl-1">
              {todaysDinner.allergens.map((allergy, idx) => {
                const isUserAllergy = userProfile.allergies.includes(allergy);
                return (
                  <span
                    key={idx}
                    className={`text-[10px] font-bold px-2.5 py-1 rounded-full border transition-colors ${
                      isUserAllergy
                        ? "bg-[#ffdad6] text-[#93000a] border-[#ba1a1a] scale-105 shadow-sm"
                        : "bg-[#ebe8e0] text-[#1c1c17] border-transparent"
                    }`}
                  >
                    {allergy}
                  </span>
                );
              })}
            </div>
          </>
        ) : (
          <p className="text-sm text-[#747967] text-center py-6">급식 식단 정보가 등록되지 않았습니다.</p>
        )}
      </article>

      {/* Tiny notice block */}
      <footer className="text-center py-2">
        <p className="text-[10px] text-[#747967]">
          본 추천 식단은 학생용이며 알레르기 유의 사항 알림 연동 기능이 내장되어 있습니다.
        </p>
      </footer>
    </div>
  );
}
