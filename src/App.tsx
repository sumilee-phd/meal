import { useState } from "react";
import { getTodayKST, getDefaultSelectedDate, getWeekDates } from "./utils/dateUtils";
import { generateMealsForWeek } from "./data/mockMeals";
import { UserProfile, MealData } from "./types";
import AppHeader from "./components/AppHeader";
import BottomNavBar from "./components/BottomNavBar";
import HomeTab from "./components/HomeTab";
import DietTab from "./components/DietTab";
import NutritionTab from "./components/NutritionTab";
import ProfileTab from "./components/ProfileTab";

export default function App() {
  const [activeTab, setActiveTab] = useState<"home" | "diet" | "nutrition" | "profile">("home");

  // Keep static KST date for today, computed correctly from UTC inputs
  const [today] = useState<Date>(() => getTodayKST());

  // Set the default displayed date (weekday today, or next Monday on weekends)
  const [selectedDate, setSelectedDate] = useState<Date>(() => getDefaultSelectedDate(today));

  // User details state, integrating dynamic allergies setups
  const [userProfile, setUserProfile] = useState<UserProfile>({
    name: "김학생",
    gradeClassNum: "2학년 3반 15번",
    allergies: ["우유", "땅콩"],
    allergyNotice: true,
    dailyMealNotice: true,
    mealNoticeTime: "오전 8:00",
  });

  // Dynamically initialize the meals database for the active week shown.
  // Using selectedDate ensures that whether it's weekday or weekend, the meals cover the displayed week perfectly.
  const [meals] = useState<MealData[]>(() => {
    const dates = getWeekDates(selectedDate);
    return generateMealsForWeek(dates);
  });

  // Tab router
  const renderTabContent = () => {
    switch (activeTab) {
      case "home":
        return <HomeTab today={today} meals={meals} userProfile={userProfile} />;
      case "diet":
        return (
          <DietTab
            today={today}
            meals={meals}
            selectedDate={selectedDate}
            setSelectedDate={setSelectedDate}
          />
        );
      case "nutrition":
        return <NutritionTab today={today} meals={meals} />;
      case "profile":
        return (
          <ProfileTab
            userProfile={userProfile}
            setUserProfile={setUserProfile}
          />
        );
      default:
        return <HomeTab today={today} meals={meals} userProfile={userProfile} />;
    }
  };

  return (
    <div className="min-h-screen bg-[#FAF7EF] text-[#1c1c17] font-sans">
      {/* Header (TopAppBar) */}
      <AppHeader />

      {/* Main viewport optimized up to max beautiful width */}
      <main className="max-w-[480px] mx-auto w-full pt-[80px] pb-[100px] px-6 flex flex-col min-h-screen relative">
        <div className="flex-1 flex flex-col">
          {renderTabContent()}
        </div>
      </main>

      {/* Bottom Navigation */}
      <BottomNavBar activeTab={activeTab} setActiveTab={setActiveTab} />
    </div>
  );
}
