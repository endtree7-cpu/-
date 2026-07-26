import React from 'react';
import { BookOpen, Award, Users, PlusCircle, Settings, CheckCircle2, AlertCircle, Sparkles, Library, BookMarked } from 'lucide-react';

interface NavbarProps {
  activeTab: 'submit' | 'myRecords' | 'teacher' | 'podium';
  setActiveTab: (tab: 'submit' | 'myRecords' | 'teacher' | 'podium') => void;
  isConnected: boolean;
  onOpenSettings: () => void;
  totalRecordsCount: number;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeTab,
  setActiveTab,
  isConnected,
  onOpenSettings,
  totalRecordsCount
}) => {
  return (
    <header className="sticky top-0 z-30 bg-slate-950/95 backdrop-blur-md border-b border-amber-900/30 text-amber-50 shadow-xl">
      {/* Top Accent Strip with Warm Bookstore Gold/Amber */}
      <div className="h-1 w-full bg-gradient-to-r from-amber-700 via-amber-400 to-indigo-600"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          
          {/* Logo & Title */}
          <div className="flex items-center gap-3.5 cursor-pointer" onClick={() => setActiveTab('submit')}>
            <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-2xl bg-gradient-to-br from-amber-700 via-amber-800 to-amber-950 flex items-center justify-center shadow-lg shadow-amber-900/40 border border-amber-500/30 ring-2 ring-amber-400/20">
              <Library className="w-6 h-6 text-amber-300" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-serif font-bold text-lg sm:text-xl tracking-tight text-amber-100 flex items-center gap-1.5">
                  글빛 서재
                  <span className="font-sans text-xs font-normal text-amber-400/90 hidden sm:inline">
                    | 스마트 독서기록장
                  </span>
                </span>
                <span className="hidden lg:inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/30">
                  <BookMarked className="w-3 h-3 text-amber-400" />
                  <span>학급 도서관</span>
                </span>
              </div>
              <p className="text-xs text-amber-200/60 hidden sm:block font-serif">
                꿈을 가꾸는 학생들의 생각이 자라는 공간
              </p>
            </div>
          </div>

          {/* Navigation Tabs (Desktop) */}
          <nav className="hidden md:flex items-center gap-1.5 bg-slate-900/90 p-1.5 rounded-2xl border border-amber-900/30 shadow-inner">
            <button
              onClick={() => setActiveTab('submit')}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold transition-all duration-200 ${
                activeTab === 'submit'
                  ? 'bg-gradient-to-r from-amber-600 to-amber-700 text-amber-50 shadow-md shadow-amber-900/50 border border-amber-400/40'
                  : 'text-slate-300 hover:text-amber-200 hover:bg-slate-800/60'
              }`}
            >
              <PlusCircle className="w-4 h-4 text-amber-300" />
              <span>독서기록 작성</span>
            </button>

            <button
              onClick={() => setActiveTab('myRecords')}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold transition-all duration-200 ${
                activeTab === 'myRecords'
                  ? 'bg-gradient-to-r from-amber-600 to-amber-700 text-amber-50 shadow-md shadow-amber-900/50 border border-amber-400/40'
                  : 'text-slate-300 hover:text-amber-200 hover:bg-slate-800/60'
              }`}
            >
              <BookOpen className="w-4 h-4 text-amber-300" />
              <span>내 독서 기록</span>
            </button>

            <button
              onClick={() => setActiveTab('teacher')}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold transition-all duration-200 ${
                activeTab === 'teacher'
                  ? 'bg-gradient-to-r from-amber-600 to-amber-700 text-amber-50 shadow-md shadow-amber-900/50 border border-amber-400/40'
                  : 'text-slate-300 hover:text-amber-200 hover:bg-slate-800/60'
              }`}
            >
              <Users className="w-4 h-4 text-amber-300" />
              <span>교사 대시보드</span>
              <span className="ml-1 px-1.5 py-0.2 text-[11px] font-bold bg-amber-950/80 text-amber-200 rounded-md border border-amber-700/50">
                {totalRecordsCount}
              </span>
            </button>

            <button
              onClick={() => setActiveTab('podium')}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold transition-all duration-200 relative ${
                activeTab === 'podium'
                  ? 'bg-gradient-to-r from-amber-400 via-amber-500 to-amber-600 text-slate-950 shadow-md shadow-amber-500/30 font-bold border border-amber-200'
                  : 'text-slate-300 hover:text-amber-300 hover:bg-slate-800/60'
              }`}
            >
              <Award className="w-4 h-4 text-amber-200 fill-amber-200/20" />
              <span>이달의 독서왕</span>
              <Sparkles className="w-3.5 h-3.5 text-amber-300 animate-pulse" />
            </button>
          </nav>

          {/* Right Action Button (Google Sheets Settings) */}
          <div className="flex items-center gap-2">
            <button
              onClick={onOpenSettings}
              className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-medium border transition-all duration-200 ${
                isConnected
                  ? 'bg-emerald-950/80 border-emerald-500/50 text-emerald-300 hover:bg-emerald-900/80 shadow-md shadow-emerald-950/50'
                  : 'bg-amber-950/80 border-amber-500/50 text-amber-300 hover:bg-amber-900/80 shadow-md shadow-amber-950/50'
              }`}
              title="구글 스프레드시트 연동 설정"
            >
              {isConnected ? (
                <>
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span className="hidden sm:inline">구글 시트 연동됨</span>
                  <span className="sm:hidden">연동됨</span>
                </>
              ) : (
                <>
                  <AlertCircle className="w-4 h-4 text-amber-400 shrink-0" />
                  <span className="hidden sm:inline">구글 시트 연동 필요</span>
                  <span className="sm:hidden">연동 설정</span>
                </>
              )}
              <Settings className="w-3.5 h-3.5 opacity-70 ml-0.5" />
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Tab Navigation Bar */}
      <div className="md:hidden border-t border-amber-900/30 bg-slate-950/95 px-2 py-2 flex items-center justify-around gap-1">
        <button
          onClick={() => setActiveTab('submit')}
          className={`flex-1 flex flex-col items-center py-1.5 rounded-lg text-xs font-medium transition-all ${
            activeTab === 'submit' ? 'text-amber-400 bg-amber-950/60 font-bold border border-amber-800/40' : 'text-slate-400 hover:text-slate-200'
          }`}
        >
          <PlusCircle className="w-5 h-5 mb-0.5" />
          <span>기록작성</span>
        </button>

        <button
          onClick={() => setActiveTab('myRecords')}
          className={`flex-1 flex flex-col items-center py-1.5 rounded-lg text-xs font-medium transition-all ${
            activeTab === 'myRecords' ? 'text-amber-400 bg-amber-950/60 font-bold border border-amber-800/40' : 'text-slate-400 hover:text-slate-200'
          }`}
        >
          <BookOpen className="w-5 h-5 mb-0.5" />
          <span>내 기록</span>
        </button>

        <button
          onClick={() => setActiveTab('teacher')}
          className={`flex-1 flex flex-col items-center py-1.5 rounded-lg text-xs font-medium transition-all ${
            activeTab === 'teacher' ? 'text-amber-400 bg-amber-950/60 font-bold border border-amber-800/40' : 'text-slate-400 hover:text-slate-200'
          }`}
        >
          <Users className="w-5 h-5 mb-0.5" />
          <span>대시보드</span>
        </button>

        <button
          onClick={() => setActiveTab('podium')}
          className={`flex-1 flex flex-col items-center py-1.5 rounded-lg text-xs font-medium transition-all ${
            activeTab === 'podium' ? 'text-amber-300 bg-amber-900/60 font-bold border border-amber-600/40' : 'text-slate-400 hover:text-slate-200'
          }`}
        >
          <Award className="w-5 h-5 mb-0.5" />
          <span>독서왕</span>
        </button>
      </div>
    </header>
  );
};

