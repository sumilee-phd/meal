import { useState, Dispatch, SetStateAction, FormEvent } from "react";
import { Pencil, AlertTriangle, X, Plus, BellRing, ChevronRight, HelpCircle, FileText, LogOut, HeartHandshake, Check } from "lucide-react";
import { UserProfile } from "../types";

interface ProfileTabProps {
  userProfile: UserProfile;
  setUserProfile: Dispatch<SetStateAction<UserProfile>>;
}

export default function ProfileTab({ userProfile, setUserProfile }: ProfileTabProps) {
  const [newAllergyInput, setNewAllergyInput] = useState("");
  const [showAddAllergy, setShowAddAllergy] = useState(false);
  const [showEditName, setShowEditName] = useState(false);
  const [tempName, setTempName] = useState(userProfile.name);
  const [tempClass, setTempClass] = useState(userProfile.gradeClassNum);

  const toggleAllergyAlarm = () => {
    setUserProfile(prev => ({ ...prev, allergyNotice: !prev.allergyNotice }));
  };

  const toggleMealAlarm = () => {
    setUserProfile(prev => ({ ...prev, dailyMealNotice: !prev.dailyMealNotice }));
  };

  const removeAllergy = (allergyToRemove: string) => {
    setUserProfile(prev => ({
      ...prev,
      allergies: prev.allergies.filter(a => a !== allergyToRemove)
    }));
  };

  const addAllergy = (e: FormEvent) => {
    e.preventDefault();
    if (!newAllergyInput.trim()) return;
    if (userProfile.allergies.includes(newAllergyInput.trim())) {
      setNewAllergyInput("");
      setShowAddAllergy(false);
      return;
    }

    setUserProfile(prev => ({
      ...prev,
      allergies: [...prev.allergies, newAllergyInput.trim()]
    }));
    setNewAllergyInput("");
    setShowAddAllergy(false);
  };

  const saveProfileInfo = () => {
    setUserProfile(prev => ({
      ...prev,
      name: tempName,
      gradeClassNum: tempClass
    }));
    setShowEditName(false);
  };

  return (
    <div className="flex flex-col gap-6 animate-fadeIn pb-12">
      {/* Student Profile Identity Card */}
      <section className="bg-gradient-to-br from-[#d5ed7d] to-[#dde8b2] rounded-[24px] p-5 shadow-[0_4px_16px_0px_rgba(79,111,0,0.08)] relative overflow-hidden ring-1 ring-[#3c5500]/5">
        <div className="absolute top-0 right-0 w-32 h-32 bg-white/25 rounded-full blur-2xl -mr-10 -mt-10 pointer-events-none" />
        
        <div className="relative z-10 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-full bg-white border-4 border-white/60 shadow-md overflow-hidden flex items-center justify-center">
              <img
                alt="학생 아바타"
                className="w-full h-full object-cover"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuB1GoILy0AKQANaaWa3mHj35KwNiTBztOc07AL3HbkLksCR6SjHSNTocOzq9gMT8mxtQSeb3MlhTcKwNck75OiogGQGFiJbDpP2emMrtDXqB3GhhzeUQevichppXmC3WuAJ5xmINQzhrALx6bLgiETkI81afArAwDydLztFPmthCVl6xdm5Yq1ulHa-wMwvsf44sP0Kj_hle3Bt2IObzXWZ_WTTaSBFK6n1VXAcBLFCtR7uld8MNiYCMp9imt-X7GZ7aEIRJoB5gpdy"
                referrerPolicy="no-referrer"
              />
            </div>

            {showEditName ? (
              <div className="flex flex-col gap-1.5 max-w-[180px]">
                <input
                  type="text"
                  value={tempName}
                  onChange={e => setTempName(e.target.value)}
                  className="bg-white text-xs px-2 py-1 rounded border border-[#747967] font-bold text-slate-800 focus:outline-[#3c5500]"
                />
                <input
                  type="text"
                  value={tempClass}
                  onChange={e => setTempClass(e.target.value)}
                  className="bg-white text-xs px-2 py-1 rounded border border-[#747967] text-slate-700 focus:outline-[#3c5500]"
                />
              </div>
            ) : (
              <div>
                <h3 className="text-lg font-bold text-[#171e00] tracking-tight">{userProfile.name}</h3>
                <p className="text-xs text-[#536500] font-semibold mt-0.5">{userProfile.gradeClassNum}</p>
              </div>
            )}
          </div>

          <div className="flex flex-col shrink-0">
            {showEditName ? (
              <button
                onClick={saveProfileInfo}
                className="p-2 bg-white/70 backdrop-blur-sm rounded-full text-[#3c5500] hover:bg-white transition-colors flex items-center justify-center"
              >
                <Check className="w-5 h-5" />
              </button>
            ) : (
              <button
                onClick={() => {
                  setTempName(userProfile.name);
                  setTempClass(userProfile.gradeClassNum);
                  setShowEditName(true);
                }}
                className="p-2 bg-white/50 backdrop-blur-sm rounded-full text-[#3c5500] hover:bg-white/80 transition-colors flex items-center justify-center"
                aria-label="정보 수정"
              >
                <Pencil className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      </section>

      {/* Primary Toggles settings list */}
      <section className="flex flex-col gap-4">
        
        {/* Allergy Alarm settings block */}
        <div className="bg-white rounded-[24px] p-5 shadow-[0_4px_16px_0px_rgba(79,111,0,0.08)] border border-[#e5e2db]/50 flex flex-col">
          <div className="flex justify-between items-center mb-4">
            <div className="flex items-center gap-3">
              <div className="text-[#3c5500] bg-[#f6f3eb] p-2 rounded-full">
                <AlertTriangle className="w-5 h-5 text-[#3c5500]" />
              </div>
              <h4 className="text-sm font-bold text-[#1c1c17]">알레르기 경고 알림</h4>
            </div>

            {/* Toggle switch */}
            <button
              onClick={toggleAllergyAlarm}
              className={`w-12 h-6 rounded-full p-0.5 transition-colors relative focus:outline-none ${
                userProfile.allergyNotice ? "bg-[#3c5500]" : "bg-[#ebe8e0]"
              }`}
            >
              <div
                className={`w-5 h-5 bg-white rounded-full transition-transform shadow ${
                  userProfile.allergyNotice ? "translate-x-6" : "translate-x-0"
                }`}
              />
            </button>
          </div>

          {/* Allergy listing */}
          <div className="flex flex-wrap gap-2 mt-2">
            {userProfile.allergies.map((allergy, i) => (
              <span
                key={i}
                className="px-3 py-1 bg-[#ffdad6] text-[#93000a] text-xs font-bold rounded-full border border-[#ba1a1a]/15 flex items-center gap-1 shadow-sm shrink-0"
              >
                <span>{allergy}</span>
                <button
                  type="button"
                  onClick={() => removeAllergy(allergy)}
                  className="hover:bg-[#ba1a1a]/10 p-0.5 rounded-full transition-colors"
                  aria-label="알레르기 제거"
                >
                  <X className="w-3 h-3" />
                </button>
              </span>
            ))}

            {showAddAllergy ? (
              <form onSubmit={addAllergy} className="inline-flex items-center gap-1.5 ml-1">
                <input
                  type="text"
                  maxLength={10}
                  placeholder="알레르기 성분 (예: 대두)"
                  value={newAllergyInput}
                  onChange={e => setNewAllergyInput(e.target.value)}
                  className="bg-white border border-[#747967]/30 text-xs px-2.5 py-1.5 rounded-full w-28 focus:outline-none focus:border-[#3c5500] font-semibold"
                  autoFocus
                />
                <button
                  type="submit"
                  className="bg-[#3c5500] text-white p-1 rounded-full text-xs font-bold"
                >
                  <Plus className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setNewAllergyInput("");
                    setShowAddAllergy(false);
                  }}
                  className="text-xs font-bold text-[#747967] ml-0.5"
                >
                  취소
                </button>
              </form>
            ) : (
              <button
                onClick={() => setShowAddAllergy(true)}
                className="px-3.5 py-1.5 bg-[#f1eee6] text-[#444939] text-xs font-bold rounded-full hover:bg-[#ebe8e0] transition-colors flex items-center gap-1.5 border border-[#e5e2db]"
              >
                <Plus className="w-3.5 h-3.5" /> 추가
              </button>
            )}
          </div>
        </div>

        {/* Daily meal push notifications block */}
        <div className="bg-white rounded-[24px] p-5 shadow-[0_4px_16px_0px_rgba(79,111,0,0.08)] border border-[#e5e2db]/50 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="text-[#3c5500] bg-[#f6f3eb] p-2 rounded-full">
              <BellRing className="w-5 h-5 text-[#3c5500]" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-[#1c1c17]">일일 식단 알림</h4>
              <p className="text-xs text-[#747967] mt-0.5 font-semibold">오전 8:00 알림 발송</p>
            </div>
          </div>

          {/* Toggle switch */}
          <button
            onClick={toggleMealAlarm}
            className={`w-12 h-6 rounded-full p-0.5 transition-colors relative focus:outline-none ${
              userProfile.dailyMealNotice ? "bg-[#3c5500]" : "bg-[#ebe8e0]"
            }`}
          >
            <div
              className={`w-5 h-5 bg-white rounded-full transition-transform shadow ${
                userProfile.dailyMealNotice ? "translate-x-6" : "translate-x-0"
              }`}
            />
          </button>
        </div>

        {/* Help, support, terms links */}
        <div className="bg-white rounded-[24px] overflow-hidden shadow-[0_4px_16px_0px_rgba(79,111,0,0.08)] border border-[#e5e2db]/50 flex flex-col">
          <a
            href="#"
            onClick={e => e.preventDefault()}
            className="flex justify-between items-center p-5 hover:bg-[#fcf9f1]/70 transition-colors border-b border-[#e5e2db]/50"
          >
            <div className="flex items-center gap-3">
              <HeartHandshake className="w-5 h-5 text-[#747967]" />
              <span className="text-sm font-bold text-[#1c1c17]">고객센터 / 문의하기</span>
            </div>
            <ChevronRight className="w-5 h-5 text-[#747967]" />
          </a>

          <a
            href="#"
            onClick={e => e.preventDefault()}
            className="flex justify-between items-center p-5 hover:bg-[#fcf9f1]/70 transition-colors border-b border-[#e5e2db]/50"
          >
            <div className="flex items-center gap-3">
              <FileText className="w-5 h-5 text-[#747967]" />
              <span className="text-sm font-bold text-[#1c1c17]">이용약관</span>
            </div>
            <ChevronRight className="w-5 h-5 text-[#747967]" />
          </a>

          <a
            href="#"
            onClick={e => e.preventDefault()}
            className="flex justify-between items-center p-5 hover:bg-[#ffdad6]/20 transition-colors text-[#ba1a1a]"
          >
            <div className="flex items-center gap-3">
              <LogOut className="w-5 h-5" />
              <span className="text-sm font-bold">로그아웃</span>
            </div>
            <ChevronRight className="w-5 h-5" />
          </a>
        </div>

      </section>

      {/* Footer credits in Asia/Seoul Context */}
      <footer className="text-center py-4 flex flex-col gap-1">
        <p className="text-[10px] text-[#747967] font-semibold">© 2026 씨마스고등학교 급식 서비스</p>
        <p className="text-[10px] text-[#747967]/80">건강하고 활기찬 고교 식생활 교육과 예산을 지원합니다.</p>
      </footer>
    </div>
  );
}
