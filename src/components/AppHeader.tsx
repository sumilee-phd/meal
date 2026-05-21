import { Utensils, Bell } from "lucide-react";

interface AppHeaderProps {
  onOpenNotifications?: () => void;
}

export default function AppHeader({ onOpenNotifications }: AppHeaderProps) {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-[#fcf9f1] shadow-[0_4px_16px_0px_rgba(79,111,0,0.08)]">
      <div className="max-w-[480px] mx-auto flex items-center justify-between px-6 h-16 w-full">
        <div className="flex items-center gap-2">
          <div className="text-[#3c5500] hover:bg-[#ebe8e0] cursor-pointer transition-colors p-2 rounded-full flex items-center justify-center">
            <Utensils className="w-6 h-6" />
          </div>
          <h1 className="font-sans text-xl font-bold text-[#3c5500] tracking-tight">
            씨마스고등학교 급식
          </h1>
        </div>
        <button 
          onClick={onOpenNotifications}
          className="hover:bg-[#ebe8e0] transition-colors active:scale-95 duration-200 rounded-full p-2 text-[#3c5500] flex items-center justify-center"
          aria-label="알림"
        >
          <Bell className="w-5 h-5" />
        </button>
      </div>
    </header>
  );
}
