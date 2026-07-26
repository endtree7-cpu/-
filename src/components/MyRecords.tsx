import React, { useState, useMemo } from 'react';
import { BookOpen, Search, Filter, Star, Calendar, User, Eye, Printer, Award, Sparkles, CheckCircle2, ChevronRight, Tag, BookMarked, Library } from 'lucide-react';
import { ReadingRecord } from '../types';

interface MyRecordsProps {
  records: ReadingRecord[];
  onSelectRecord: (record: ReadingRecord) => void;
  onNavigateToForm: () => void;
}

export const MyRecords: React.FC<MyRecordsProps> = ({
  records,
  onSelectRecord,
  onNavigateToForm,
}) => {
  // Saved Student Profile Name filter or general search
  const savedName = React.useMemo(() => {
    try {
      const saved = localStorage.getItem('student_profile_info');
      if (saved) {
        return JSON.parse(saved).studentName || '';
      }
    } catch {}
    return '';
  }, []);

  const [searchName, setSearchName] = useState(savedName);
  const [selectedCategory, setSelectedCategory] = useState<string>('전체');
  const [searchQuery, setSearchQuery] = useState('');

  // Filter records
  const filteredRecords = useMemo(() => {
    return records.filter((rec) => {
      // Filter by student name if entered
      if (searchName.trim() && !rec.studentName.includes(searchName.trim())) {
        return false;
      }
      // Filter by category
      if (selectedCategory !== '전체' && rec.category !== selectedCategory) {
        return false;
      }
      // General search query (book title or author or review)
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        return (
          rec.bookTitle.toLowerCase().includes(q) ||
          rec.author.toLowerCase().includes(q) ||
          rec.summary.toLowerCase().includes(q) ||
          rec.review.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [records, searchName, selectedCategory, searchQuery]);

  // Unique Categories
  const categories = ['전체', '문학', '인문/사회', '과학/IT', '역사/문화', '예술/체육', '기타'];

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 space-y-8">
      
      {/* Top Banner Header - Internet Bookstore Digital Lounge */}
      <div className="bg-gradient-to-r from-stone-900 via-amber-950 to-stone-950 rounded-3xl p-6 sm:p-8 text-amber-50 shadow-2xl relative overflow-hidden border border-amber-900/40">
        <div className="absolute -right-10 -bottom-10 w-72 h-72 bg-amber-500/10 rounded-full blur-3xl pointer-events-none"></div>
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/20 text-amber-300 text-xs font-bold border border-amber-500/30">
              <BookMarked className="w-3.5 h-3.5" />
              <span>디지털 열람실 & 서재 포트폴리오</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-serif font-bold tracking-tight text-amber-100">
              나의 독서 서재와 기록함
            </h1>
            <p className="text-xs sm:text-sm text-stone-300 max-w-xl leading-relaxed">
              그동안 작성했던 모든 독서록이 아름다운 도서 카드 형태로 보관됩니다. 생각과 마음을 어루만졌던 순간들을 돌아보세요.
            </p>
          </div>

          {/* Quick Stats Box */}
          <div className="flex items-center gap-3 bg-amber-950/70 backdrop-blur-md p-4 rounded-2xl border border-amber-800/40 shrink-0">
            <div className="text-center px-4 border-r border-amber-800/40">
              <span className="block text-2xl font-serif font-black text-amber-400">{filteredRecords.length}</span>
              <span className="text-[11px] text-stone-300 font-medium">검색된 도서</span>
            </div>
            <div className="text-center px-4">
              <span className="block text-2xl font-serif font-black text-amber-100">{records.length}</span>
              <span className="text-[11px] text-stone-300 font-medium">총 축적 도서</span>
            </div>
          </div>
        </div>
      </div>

      {/* Filter & Search Bar - Bookstore Style Search Panel */}
      <div className="bg-amber-50/70 backdrop-blur-md p-5 rounded-3xl border border-amber-900/15 shadow-md space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-3">
          
          {/* Student Name Lookup */}
          <div className="lg:col-span-4 relative">
            <label className="block text-[11px] font-bold text-stone-700 mb-1">
              학생 이름으로 검색
            </label>
            <div className="relative">
              <input
                type="text"
                value={searchName}
                onChange={(e) => setSearchName(e.target.value)}
                placeholder="학생 이름 입력 (예: 김민준)"
                className="w-full bg-white border border-stone-300 focus:border-amber-700 focus:ring-2 focus:ring-amber-600/20 rounded-xl pl-9 pr-8 py-2.5 text-sm font-semibold text-stone-900 shadow-sm"
              />
              <User className="w-4 h-4 text-stone-400 absolute left-3 top-3" />
              {searchName && (
                <button
                  onClick={() => setSearchName('')}
                  className="absolute right-2.5 top-2.5 text-xs text-stone-400 hover:text-stone-700 p-0.5 rounded-full cursor-pointer"
                >
                  ✕
                </button>
              )}
            </div>
          </div>

          {/* Keyword Search */}
          <div className="lg:col-span-5 relative">
            <label className="block text-[11px] font-bold text-stone-700 mb-1">
              도서명 / 지은이 / 독후감 키워드 검색
            </label>
            <div className="relative">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="도서 검색어 입력 (예: 마당을 나온 암탉)"
                className="w-full bg-white border border-stone-300 focus:border-amber-700 focus:ring-2 focus:ring-amber-600/20 rounded-xl pl-9 pr-3 py-2.5 text-sm text-stone-900 shadow-sm"
              />
              <Search className="w-4 h-4 text-stone-400 absolute left-3 top-3" />
            </div>
          </div>

          {/* Category Filter */}
          <div className="lg:col-span-3">
            <label className="block text-[11px] font-bold text-stone-700 mb-1">
              도서 카테고리
            </label>
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="w-full bg-white border border-stone-300 focus:border-amber-700 focus:ring-2 focus:ring-amber-600/20 rounded-xl px-3 py-2.5 text-sm font-semibold text-stone-900 shadow-sm"
            >
              {categories.map((cat) => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
          </div>

        </div>

        {/* Quick Tag Pills */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1 text-xs pt-1">
          <span className="text-stone-500 shrink-0 font-medium text-[11px]">추천 분야:</span>
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3 py-1.5 rounded-xl font-bold transition shrink-0 cursor-pointer ${
                selectedCategory === cat
                  ? 'bg-amber-800 text-amber-50 shadow-sm border border-amber-700'
                  : 'bg-white text-stone-700 hover:bg-stone-100 border border-stone-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Cards Grid List - Book Spine & Cover Styling */}
      {filteredRecords.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredRecords.map((rec) => (
            <div
              key={rec.id}
              onClick={() => onSelectRecord(rec)}
              className="bg-amber-50/80 rounded-3xl border border-amber-900/15 hover:border-amber-700/50 shadow-md hover:shadow-2xl transition-all duration-300 p-6 flex flex-col justify-between cursor-pointer group relative overflow-hidden"
            >
              {/* Left Spine Texture Highlight */}
              <div className="absolute top-0 bottom-0 left-0 w-3 bg-gradient-to-r from-amber-900 to-amber-700 opacity-90"></div>

              <div className="pl-2">
                {/* Header info */}
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="px-2.5 py-1 rounded-lg bg-amber-200/60 text-amber-900 font-bold text-xs border border-amber-300/50 flex items-center gap-1">
                    <Tag className="w-3 h-3 text-amber-700" />
                    {rec.category}
                  </span>
                  
                  <div className="flex items-center gap-1 text-xs text-stone-500">
                    <Calendar className="w-3.5 h-3.5 text-stone-400" />
                    <span>{rec.readDate}</span>
                  </div>
                </div>

                {/* Book Title & Author */}
                <div className="mb-4">
                  <h3 className="text-lg font-serif font-bold text-stone-900 group-hover:text-amber-800 transition line-clamp-1">
                    {rec.bookTitle}
                  </h3>
                  <p className="text-xs text-stone-600 mt-0.5">
                    {rec.author} 저 · {rec.publisher}
                  </p>
                </div>

                {/* Star rating & Badges */}
                <div className="flex items-center justify-between mb-4 bg-white/80 backdrop-blur-sm px-3 py-2 rounded-xl border border-amber-900/10">
                  <div className="flex items-center gap-1">
                    {[1, 2, 3, 4, 5].map((s) => (
                      <Star
                        key={s}
                        className={`w-3.5 h-3.5 ${
                          s <= rec.rating
                            ? 'text-amber-500 fill-amber-500'
                            : 'text-stone-200'
                        }`}
                      />
                    ))}
                    <span className="text-xs font-bold text-stone-800 ml-1">
                      {rec.rating}.0
                    </span>
                  </div>

                  <div className="flex items-center gap-1">
                    {rec.isVerified && (
                      <span className="px-2 py-0.5 rounded bg-emerald-100 text-emerald-800 text-[10px] font-bold border border-emerald-300">
                        선생님 확인
                      </span>
                    )}
                    {rec.isFeatured && (
                      <span className="px-2 py-0.5 rounded bg-amber-200 text-amber-950 text-[10px] font-bold border border-amber-300">
                        ⭐ 우수 독서록
                      </span>
                    )}
                  </div>
                </div>

                {/* Review excerpt */}
                <div className="space-y-2 mb-4">
                  <div>
                    <span className="text-[11px] font-bold text-stone-400 block mb-0.5">줄거리 개요</span>
                    <p className="text-xs text-stone-700 line-clamp-2 leading-relaxed font-sans">
                      {rec.summary}
                    </p>
                  </div>
                  <div>
                    <span className="text-[11px] font-bold text-amber-800 block mb-0.5">독후 소감</span>
                    <p className="text-xs text-stone-800 font-serif line-clamp-2 leading-relaxed italic bg-amber-100/60 p-2.5 rounded-xl border border-amber-900/10">
                      "{rec.review}"
                    </p>
                  </div>
                </div>
              </div>

              {/* Card Footer */}
              <div className="pt-4 border-t border-amber-900/10 flex items-center justify-between mt-2 pl-2">
                <div className="flex items-center gap-1.5 text-xs text-stone-600">
                  <User className="w-3.5 h-3.5 text-amber-800" />
                  <span className="font-bold text-stone-900">{rec.grade}학년 {rec.classNum}반</span>
                  <span>{rec.studentName}</span>
                </div>

                <span className="text-xs font-bold text-amber-800 flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                  <span>책 펼쳐보기</span>
                  <ChevronRight className="w-4 h-4 text-amber-800" />
                </span>
              </div>

            </div>
          ))}
        </div>
      ) : (
        /* Empty State */
        <div className="bg-amber-50/80 rounded-3xl border border-amber-900/15 p-12 text-center space-y-4 shadow-sm">
          <div className="w-16 h-16 rounded-full bg-amber-200 text-amber-900 flex items-center justify-center mx-auto">
            <Library className="w-8 h-8" />
          </div>
          <div className="max-w-md mx-auto">
            <h3 className="text-lg font-serif font-bold text-stone-900">
              검색된 독서 기록이 없습니다
            </h3>
            <p className="text-xs text-stone-600 mt-1">
              {searchName
                ? `'${searchName}' 학생이 작성한 독서 기록을 찾지 못했습니다. 이름을 다시 확인하시거나 새로운 책을 등록해 보세요.`
                : '등록된 독서록이 없거나 조건에 맞는 도서가 없습니다. 읽은 책을 새로 등록해 보세요!'}
            </p>
          </div>
          <button
            onClick={onNavigateToForm}
            className="px-6 py-3 bg-amber-800 hover:bg-amber-900 text-amber-50 text-xs font-bold rounded-xl shadow-md transition inline-flex items-center gap-2 cursor-pointer"
          >
            <span>첫 독서록 작성하러 가기</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      )}

    </div>
  );
};

