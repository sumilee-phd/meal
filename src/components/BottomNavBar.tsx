import { Home, Calendar, Calculator, User } from "lucide-react";

interface BottomNavBarProps {
  activeTab: "home" | "diet" | "nutrition" | "profile";
  setActiveTab: (tab: "home" | "diet" | "nutrition" | "profile") => void;
}

export default function BottomNavBar({ activeTab, setActiveTab }: BottomNavBarProps) {
  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 bg-[#fcf9f1]/80 backdrop-blur-md shadow-[0_-4px_16px_0px_rgba(79,111,0,0.08)] border-t border-[#e5e2db]/50">
      <div className="max-w-[480px] mx-auto flex justify-around items-center h-20 px-4 pb-safe">
        {/* Home */}
        <button
          onClick={() => setActiveTab("home")}
          className={`flex flex-col items-center justify-center w-16 h-full transition-all active:scale-90 duration-200 ${
            activeTab === "home"
              ? "text-[#3c5500] font-bold"
              : "text-[#536500]/70 hover:text-[#3c5500]"
          }`}
        >
          <div
            className={`flex flex-col items-center justify-center p-1 rounded-full ${
              activeTab === "home" ? "bg-[#c9f17c] px-4 py-1" : ""
            }`}
          >
            <Home className="w-5 h-5 mb-0.5" />
            <span className="text-[10px] tracking-tight">홈</span>
          </div>
        </button>

        {/* Diet (식단표) */}
        <button
          onClick={() => setActiveTab("diet")}
          className={`flex flex-col items-center justify-center w-16 h-full transition-all active:scale-90 duration-200 ${
            activeTab === "diet"
              ? "text-[#3c5500] font-bold"
              : "text-[#536500]/70 hover:text-[#3c5500]"
          }`}
        >
          <div
            className={`flex flex-col items-center justify-center p-1 rounded-full ${
              activeTab === "diet" ? "bg-[#c9f17c] px-4 py-1" : ""
            }`}
          >
            <Calendar className="w-5 h-5 mb-0.5" />
            <span className="text-[10px] tracking-tight">식단표</span>
          </div>
        </button>

        {/* Nutrition (영양계산) */}
        <button
          onClick={() => setActiveTab("nutrition")}
          className={`flex flex-col items-center justify-center w-16 h-full transition-all active:scale-90 duration-200 ${
            activeTab === "nutrition"
              ? "text-[#3c5500] font-bold"
              : "text-[#536500]/70 hover:text-[#3c5500]"
          }`}
        >
          <div
            className={`flex flex-col items-center justify-center p-1 rounded-full ${
              activeTab === "nutrition" ? "bg-[#c9f17c] px-4 py-1" : ""
            }`}
          >
            <Calculator className="w-5 h-5 mb-0.5" />
            <span className="text-[10px] tracking-tight">영양계산</span>
          </div>
        </button>

        {/* Profile (프로필) */}
        <button
          onClick={() => setActiveTab("profile")}
          className={`flex flex-col items-center justify-center w-16 h-full transition-all active:scale-90 duration-200 ${
            activeTab === "profile"
              ? "text-[#3c5500] font-bold"
              : "text-[#536500]/70 hover:text-[#3c5500]"
          }`}
        >
          <div
            className={`flex flex-col items-center justify-center p-1 rounded-full ${
              activeTab === "profile" ? "bg-[#c9f17c] px-4 py-1" : ""
            }`}
          >
            <User className="w-5 h-5 mb-0.5" />
            <span className="text-[10px] tracking-tight">프로필</span>
          </div>
        </button>
      </div>
    </nav>
  );
}
