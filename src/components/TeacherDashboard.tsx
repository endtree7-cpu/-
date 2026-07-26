import React, { useState, useMemo } from 'react';
import { Users, BookOpen, Award, Download, Printer, Search, Filter, CheckCircle2, Star, Sparkles, TrendingUp, BarChart3, Tag, FileSpreadsheet, Check, Eye, Library } from 'lucide-react';
import { ReadingRecord } from '../types';

interface TeacherDashboardProps {
  records: ReadingRecord[];
  onToggleVerify: (id: string) => void;
  onToggleFeatured: (id: string) => void;
  onSelectRecord: (record: ReadingRecord) => void;
  onOpenSettings: () => void;
  isConnected: boolean;
}

export const TeacherDashboard: React.FC<TeacherDashboardProps> = ({
  records,
  onToggleVerify,
  onToggleFeatured,
  onSelectRecord,
  onOpenSettings,
  isConnected,
}) => {
  const [selectedGrade, setSelectedGrade] = useState<string>('전체');
  const [selectedClass, setSelectedClass] = useState<string>('전체');
  const [selectedCategory, setSelectedCategory] = useState<string>('전체');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [viewMode, setViewMode] = useState<'table' | 'card'>('table');

  // Filtered records
  const filteredRecords = useMemo(() => {
    return records.filter((r) => {
      if (selectedGrade !== '전체' && r.grade !== selectedGrade) return false;
      if (selectedClass !== '전체' && r.classNum !== selectedClass) return false;
      if (selectedCategory !== '전체' && r.category !== selectedCategory) return false;
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        return (
          r.studentName.toLowerCase().includes(q) ||
          r.bookTitle.toLowerCase().includes(q) ||
          r.author.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [records, selectedGrade, selectedClass, selectedCategory, searchQuery]);

  // KPI Calculations
  const totalBooksCount = records.length;
  
  // This month records
  const currentMonth = new Date().toISOString().slice(0, 7); // YYYY-MM
  const thisMonthCount = records.filter((r) => r.readDate.startsWith(currentMonth)).length;

  // Top class calculation
  const classCountMap: Record<string, number> = {};
  records.forEach((r) => {
    const key = `${r.grade}학년 ${r.classNum}반`;
    classCountMap[key] = (classCountMap[key] || 0) + 1;
  });
  
  let topClass = '없음';
  let topClassCount = 0;
  Object.entries(classCountMap).forEach(([cls, count]) => {
    if (count > topClassCount) {
      topClassCount = count;
      topClass = cls;
    }
  });

  // Category distribution
  const categoryMap: Record<string, number> = {};
  records.forEach((r) => {
    categoryMap[r.category] = (categoryMap[r.category] || 0) + 1;
  });

  // CSV Export
  const handleExportCSV = () => {
    if (filteredRecords.length === 0) return;

    const headers = ['작성일시', '학년', '반', '번호', '학생이름', '도서명', '지은이', '출판사', '분야', '별점', '줄거리', '느낀점', '교사확인', '우수작'];
    const rows = filteredRecords.map((r) => [
      r.readDate,
      r.grade,
      r.classNum,
      r.studentNum,
      r.studentName,
      `"${r.bookTitle.replace(/"/g, '""')}"`,
      `"${r.author.replace(/"/g, '""')}"`,
      `"${r.publisher.replace(/"/g, '""')}"`,
      r.category,
      r.rating,
      `"${r.summary.replace(/"/g, '""')}"`,
      `"${r.review.replace(/"/g, '""')}"`,
      r.isVerified ? '확인완료' : '미확인',
      r.isFeatured ? '우수작' : '일반'
    ]);

    const csvContent = '\uFEFF' + [headers.join(','), ...rows.map((row) => row.join(','))].join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', `학급_독서기록장_데이터_${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 space-y-8">
      
      {/* Header Banner */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-gradient-to-r from-stone-900 via-amber-950 to-stone-900 p-6 sm:p-8 rounded-3xl border border-amber-900/40 shadow-xl text-amber-50">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/20 text-amber-300 text-xs font-bold mb-2 border border-amber-500/30">
            <Library className="w-3.5 h-3.5" />
            <span>학급 독서 서재 종합 현황</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-serif font-bold tracking-tight text-amber-100">
            선생님 전용 독서 관리 센터
          </h1>
          <p className="text-xs sm:text-sm text-stone-300 mt-1">
            학생들의 독서록을 검토 및 승인하고, 데이터를 엑셀로 추출 및 통계 분석할 수 있습니다.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={handleExportCSV}
            className="px-4 py-2.5 bg-emerald-800 hover:bg-emerald-900 text-emerald-50 font-bold text-xs rounded-xl shadow-md transition flex items-center gap-1.5 border border-emerald-600/40 cursor-pointer"
          >
            <Download className="w-4 h-4 text-emerald-300" />
            <span>CSV 엑셀 다운로드</span>
          </button>

          <button
            onClick={handlePrint}
            className="px-4 py-2.5 bg-amber-900/80 hover:bg-amber-950 text-amber-100 font-bold text-xs rounded-xl shadow-md transition flex items-center gap-1.5 border border-amber-700/50 cursor-pointer"
          >
            <Printer className="w-4 h-4 text-amber-300" />
            <span>보고서 인쇄</span>
          </button>
        </div>
      </div>

      {/* KPI Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        
        {/* KPI 1 */}
        <div className="bg-amber-50/80 p-6 rounded-3xl border border-amber-900/15 shadow-sm flex items-center justify-between">
          <div>
            <span className="text-xs font-bold text-stone-600 block mb-1">전체 축적 독서량</span>
            <span className="text-3xl font-serif font-black text-amber-900">{totalBooksCount}</span>
            <span className="text-xs text-stone-500 ml-1">권</span>
          </div>
          <div className="w-12 h-12 rounded-2xl bg-amber-200/80 text-amber-900 flex items-center justify-center border border-amber-300">
            <BookOpen className="w-6 h-6" />
          </div>
        </div>

        {/* KPI 2 */}
        <div className="bg-amber-50/80 p-6 rounded-3xl border border-amber-900/15 shadow-sm flex items-center justify-between">
          <div>
            <span className="text-xs font-bold text-stone-600 block mb-1">이달의 독서 기록</span>
            <span className="text-3xl font-serif font-black text-amber-800">{thisMonthCount}</span>
            <span className="text-xs text-stone-500 ml-1">건</span>
          </div>
          <div className="w-12 h-12 rounded-2xl bg-amber-200/80 text-amber-900 flex items-center justify-center border border-amber-300">
            <TrendingUp className="w-6 h-6" />
          </div>
        </div>

        {/* KPI 3 */}
        <div className="bg-amber-50/80 p-6 rounded-3xl border border-amber-900/15 shadow-sm flex items-center justify-between">
          <div>
            <span className="text-xs font-bold text-stone-600 block mb-1">최다 독서 학급</span>
            <span className="text-xl font-serif font-black text-amber-900">{topClass}</span>
            <span className="text-xs text-stone-500 block">{topClassCount}권 축적</span>
          </div>
          <div className="w-12 h-12 rounded-2xl bg-amber-200/80 text-amber-900 flex items-center justify-center border border-amber-300">
            <Award className="w-6 h-6" />
          </div>
        </div>

        {/* KPI 4 */}
        <div
          onClick={onOpenSettings}
          className="bg-amber-50/80 p-6 rounded-3xl border border-amber-900/15 shadow-sm flex items-center justify-between cursor-pointer hover:border-amber-700 transition"
        >
          <div>
            <span className="text-xs font-bold text-stone-600 block mb-1">구글 시트 연동</span>
            <span className={`text-base font-bold ${isConnected ? 'text-emerald-700' : 'text-amber-800'}`}>
              {isConnected ? '동기화 연결됨' : '설정 필요'}
            </span>
            <span className="text-[11px] text-stone-500 block mt-0.5">클릭하여 URL 관리</span>
          </div>
          <div className={`w-12 h-12 rounded-2xl flex items-center justify-center border ${isConnected ? 'bg-emerald-100 text-emerald-800 border-emerald-300' : 'bg-amber-200/80 text-amber-900 border-amber-300'}`}>
            <FileSpreadsheet className="w-6 h-6" />
          </div>
        </div>

      </div>

      {/* Analytics & Category Breakdown */}
      <div className="bg-amber-50/80 p-6 rounded-3xl border border-amber-900/15 shadow-sm space-y-4">
        <div className="flex items-center justify-between border-b border-amber-900/10 pb-3">
          <div className="flex items-center gap-2">
            <BarChart3 className="w-5 h-5 text-amber-800" />
            <h3 className="text-base font-serif font-bold text-stone-900">도서 분야별 읽기 비중</h3>
          </div>
          <span className="text-xs text-stone-500">다채로운 독서 습관 형성 지원</span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-3">
          {['문학', '인문/사회', '과학/IT', '역사/문화', '예술/체육', '기타'].map((cat) => {
            const count = categoryMap[cat] || 0;
            const pct = totalBooksCount > 0 ? Math.round((count / totalBooksCount) * 100) : 0;
            return (
              <div key={cat} className="bg-white p-3.5 rounded-2xl border border-stone-200 text-center shadow-sm">
                <span className="text-xs font-bold text-stone-700 block mb-1">{cat}</span>
                <span className="text-xl font-serif font-black text-amber-900 block">{count}<span className="text-xs font-medium text-stone-500">권</span></span>
                <div className="w-full bg-stone-100 h-1.5 rounded-full mt-2 overflow-hidden border border-stone-200">
                  <div
                    className="bg-amber-700 h-full rounded-full transition-all duration-500"
                    style={{ width: `${pct}%` }}
                  ></div>
                </div>
                <span className="text-[10px] text-stone-500 mt-1 block">{pct}%</span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Filter and View Controls */}
      <div className="bg-amber-50/80 p-5 rounded-3xl border border-amber-900/15 shadow-sm space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-3">
          
          {/* Grade filter */}
          <div className="lg:col-span-2">
            <label className="block text-[11px] font-bold text-stone-700 mb-1">학년 선택</label>
            <select
              value={selectedGrade}
              onChange={(e) => setSelectedGrade(e.target.value)}
              className="w-full bg-white border border-stone-300 focus:border-amber-700 rounded-xl px-3 py-2 text-xs font-semibold text-stone-900 shadow-sm"
            >
              <option value="전체">전체 학년</option>
              {[1, 2, 3, 4, 5, 6].map((g) => (
                <option key={g} value={String(g)}>{g}학년</option>
              ))}
            </select>
          </div>

          {/* Class filter */}
          <div className="lg:col-span-2">
            <label className="block text-[11px] font-bold text-stone-700 mb-1">반 선택</label>
            <select
              value={selectedClass}
              onChange={(e) => setSelectedClass(e.target.value)}
              className="w-full bg-white border border-stone-300 focus:border-amber-700 rounded-xl px-3 py-2 text-xs font-semibold text-stone-900 shadow-sm"
            >
              <option value="전체">전체 반</option>
              {[1, 2, 3, 4, 5].map((c) => (
                <option key={c} value={String(c)}>{c}반</option>
              ))}
            </select>
          </div>

          {/* Category filter */}
          <div className="lg:col-span-3">
            <label className="block text-[11px] font-bold text-stone-700 mb-1">분야 선택</label>
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="w-full bg-white border border-stone-300 focus:border-amber-700 rounded-xl px-3 py-2 text-xs font-semibold text-stone-900 shadow-sm"
            >
              <option value="전체">전체 분야</option>
              {['문학', '인문/사회', '과학/IT', '역사/문화', '예술/체육', '기타'].map((cat) => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
          </div>

          {/* Search bar */}
          <div className="lg:col-span-5 relative">
            <label className="block text-[11px] font-bold text-stone-700 mb-1">학생명 / 도서명 검색</label>
            <div className="relative">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="학생 이름 또는 도서 제목 입력"
                className="w-full bg-white border border-stone-300 focus:border-amber-700 rounded-xl pl-8 pr-3 py-2 text-xs text-stone-900 shadow-sm"
              />
              <Search className="w-3.5 h-3.5 text-stone-400 absolute left-2.5 top-2.5" />
            </div>
          </div>

        </div>

        {/* View Mode Switcher & Count */}
        <div className="flex items-center justify-between border-t border-amber-900/10 pt-3">
          <span className="text-xs font-semibold text-stone-700">
            총 <strong className="text-amber-800">{filteredRecords.length}</strong>건의 독서기록이 조회되었습니다.
          </span>

          <div className="flex items-center gap-1 bg-white p-1 rounded-xl border border-stone-200">
            <button
              onClick={() => setViewMode('table')}
              className={`px-3 py-1 rounded-lg text-xs font-bold transition cursor-pointer ${
                viewMode === 'table' ? 'bg-amber-800 text-amber-50 shadow-sm' : 'text-stone-600'
              }`}
            >
              목록 표 방식
            </button>
            <button
              onClick={() => setViewMode('card')}
              className={`px-3 py-1 rounded-lg text-xs font-bold transition cursor-pointer ${
                viewMode === 'card' ? 'bg-amber-800 text-amber-50 shadow-sm' : 'text-stone-600'
              }`}
            >
              도서 카드 방식
            </button>
          </div>
        </div>
      </div>

      {/* Main Records List / Table */}
      {viewMode === 'table' ? (
        /* Table View */
        <div className="bg-amber-50/80 rounded-3xl border border-amber-900/15 shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="bg-amber-100/70 border-b border-amber-900/15 text-stone-800 font-serif font-bold uppercase tracking-wider">
                  <th className="py-3.5 px-4">학생 정보</th>
                  <th className="py-3.5 px-4">도서명 / 지은이</th>
                  <th className="py-3.5 px-4">분야</th>
                  <th className="py-3.5 px-4">독서일자</th>
                  <th className="py-3.5 px-4">별점</th>
                  <th className="py-3.5 px-4">줄거리 & 소감</th>
                  <th className="py-3.5 px-4 text-center">교사 승인 / 우수작</th>
                  <th className="py-3.5 px-4 text-right">상세</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-amber-900/10 font-medium">
                {filteredRecords.map((r) => (
                  <tr key={r.id} className="hover:bg-white/90 transition">
                    <td className="py-3.5 px-4 whitespace-nowrap">
                      <span className="font-bold text-stone-900 block">{r.grade}학년 {r.classNum}반 {r.studentNum}번</span>
                      <span className="text-stone-600">{r.studentName}</span>
                    </td>
                    <td className="py-3.5 px-4">
                      <span className="font-serif font-bold text-amber-900 block max-w-xs truncate">{r.bookTitle}</span>
                      <span className="text-stone-500 text-[11px]">{r.author} ({r.publisher})</span>
                    </td>
                    <td className="py-3.5 px-4 whitespace-nowrap">
                      <span className="px-2 py-1 rounded-lg bg-amber-200/60 text-amber-950 font-bold text-[11px]">
                        {r.category}
                      </span>
                    </td>
                    <td className="py-3.5 px-4 whitespace-nowrap text-stone-600">
                      {r.readDate}
                    </td>
                    <td className="py-3.5 px-4 whitespace-nowrap">
                      <div className="flex items-center text-amber-600 font-bold">
                        <Star className="w-3.5 h-3.5 fill-amber-500 text-amber-500 mr-1" />
                        <span>{r.rating}.0</span>
                      </div>
                    </td>
                    <td className="py-3.5 px-4 max-w-xs">
                      <p className="line-clamp-1 text-stone-800 font-serif italic">"{r.review}"</p>
                    </td>
                    <td className="py-3.5 px-4 whitespace-nowrap text-center">
                      <div className="flex items-center justify-center gap-1.5">
                        <button
                          onClick={() => onToggleVerify(r.id)}
                          className={`px-2.5 py-1 rounded-lg text-[11px] font-bold transition flex items-center gap-1 cursor-pointer ${
                            r.isVerified
                              ? 'bg-emerald-100 text-emerald-800 border border-emerald-300'
                              : 'bg-white text-stone-500 border border-stone-200 hover:bg-stone-100'
                          }`}
                          title="교사 확인 상태 변경"
                        >
                          <Check className="w-3 h-3" />
                          <span>{r.isVerified ? '확인됨' : '미확인'}</span>
                        </button>

                        <button
                          onClick={() => onToggleFeatured(r.id)}
                          className={`px-2.5 py-1 rounded-lg text-[11px] font-bold transition flex items-center gap-1 cursor-pointer ${
                            r.isFeatured
                              ? 'bg-amber-200 text-amber-950 border border-amber-300'
                              : 'bg-white text-stone-500 border border-stone-200 hover:bg-stone-100'
                          }`}
                          title="우수 독후감 선정"
                        >
                          <Sparkles className="w-3 h-3 text-amber-700" />
                          <span>{r.isFeatured ? '우수작' : '일반'}</span>
                        </button>
                      </div>
                    </td>
                    <td className="py-3.5 px-4 text-right whitespace-nowrap">
                      <button
                        onClick={() => onSelectRecord(r)}
                        className="p-1.5 bg-amber-200/80 hover:bg-amber-300 text-amber-950 rounded-lg transition cursor-pointer"
                      >
                        <Eye className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      ) : (
        /* Card View */
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredRecords.map((r) => (
            <div key={r.id} className="bg-amber-50/80 p-5 rounded-3xl border border-amber-900/15 shadow-sm space-y-3">
              <div className="flex items-center justify-between">
                <span className="font-bold text-xs text-amber-900 bg-amber-200/70 px-2.5 py-1 rounded-lg">
                  {r.grade}학년 {r.classNum}반 {r.studentName}
                </span>
                <span className="text-xs text-stone-500">{r.readDate}</span>
              </div>

              <div>
                <h4 className="font-serif font-bold text-base text-stone-900 line-clamp-1">{r.bookTitle}</h4>
                <p className="text-xs text-stone-600">{r.author} 저</p>
              </div>

              <div className="p-3 bg-white rounded-2xl text-xs text-stone-800 leading-relaxed font-serif italic line-clamp-2 border border-amber-900/10">
                "{r.review}"
              </div>

              <div className="flex items-center justify-between pt-2 border-t border-amber-900/10">
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => onToggleVerify(r.id)}
                    className={`px-2 py-1 rounded text-[11px] font-bold cursor-pointer ${
                      r.isVerified ? 'bg-emerald-100 text-emerald-800' : 'bg-white text-stone-500 border border-stone-200'
                    }`}
                  >
                    {r.isVerified ? '✓ 확인완료' : '미확인'}
                  </button>
                  <button
                    onClick={() => onToggleFeatured(r.id)}
                    className={`px-2 py-1 rounded text-[11px] font-bold cursor-pointer ${
                      r.isFeatured ? 'bg-amber-200 text-amber-950' : 'bg-white text-stone-500 border border-stone-200'
                    }`}
                  >
                    {r.isFeatured ? '★ 우수작' : '일반'}
                  </button>
                </div>

                <button
                  onClick={() => onSelectRecord(r)}
                  className="text-xs font-bold text-amber-800 hover:underline cursor-pointer"
                >
                  상세보기
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

    </div>
  );
};

