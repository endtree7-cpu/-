import React from 'react';
import { X, BookOpen, User, Calendar, Star, Tag, Printer, Sparkles, CheckCircle2, Bookmark, Library } from 'lucide-react';
import { ReadingRecord } from '../types';

interface RecordDetailModalProps {
  record: ReadingRecord | null;
  onClose: () => void;
  onToggleVerify?: (id: string) => void;
  onToggleFeatured?: (id: string) => void;
}

export const RecordDetailModal: React.FC<RecordDetailModalProps> = ({
  record,
  onClose,
  onToggleVerify,
  onToggleFeatured,
}) => {
  if (!record) return null;

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-stone-950/80 backdrop-blur-sm overflow-y-auto">
      <div className="relative w-full max-w-3xl bg-amber-50/95 border border-amber-900/20 rounded-3xl shadow-2xl text-stone-900 my-8 overflow-hidden print:m-0 print:border-none print:shadow-none print:w-full print:max-w-none">
        
        {/* Header - Hidden on Print */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-amber-900/10 bg-amber-100/60 print:hidden">
          <div className="flex items-center gap-2">
            <span className="px-3 py-1 rounded-full bg-amber-200 text-amber-950 text-xs font-bold flex items-center gap-1 border border-amber-300">
              <Bookmark className="w-3.5 h-3.5 text-amber-800" />
              <span>디지털 서재 독서 감상 카드</span>
            </span>
            {record.isVerified && (
              <span className="px-2.5 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold border border-emerald-300">
                ✓ 담임 교사 확인 완료
              </span>
            )}
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handlePrint}
              className="px-3.5 py-2 bg-amber-800 hover:bg-amber-900 text-amber-50 rounded-xl text-xs font-bold transition flex items-center gap-1.5 shadow-sm cursor-pointer"
            >
              <Printer className="w-4 h-4" />
              <span>독서 기록 인쇄 / PDF 저장</span>
            </button>
            <button
              onClick={onClose}
              className="p-2 text-stone-500 hover:text-stone-800 hover:bg-amber-200/50 rounded-xl transition cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Modal Content / Certificate Printable Layout */}
        <div className="p-6 sm:p-10 space-y-8">
          
          {/* Certificate Header Banner */}
          <div className="text-center border-b-2 border-amber-800 pb-6 space-y-2">
            <span className="text-xs font-bold text-amber-800 tracking-widest uppercase block">
              CLASSROOM READING JOURNAL & PORTFOLIO
            </span>
            <h1 className="text-2xl sm:text-3xl font-serif font-bold text-stone-900">
              학급 독서 활동 인증서
            </h1>
            <p className="text-xs text-stone-600">
              {record.grade}학년 {record.classNum}반 {record.studentNum}번 학생 : <strong className="text-stone-900 text-sm font-bold">{record.studentName}</strong>
            </p>
          </div>

          {/* Book Meta Box */}
          <div className="bg-white p-6 rounded-2xl border border-amber-900/10 space-y-4 shadow-sm">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              <div>
                <span className="text-stone-500 font-medium block mb-0.5">도서명 (책 제목)</span>
                <span className="font-serif font-bold text-base text-stone-900">{record.bookTitle}</span>
              </div>

              <div>
                <span className="text-stone-500 font-medium block mb-0.5">지은이 / 출판사</span>
                <span className="font-semibold text-stone-800 text-sm">{record.author} 저 · {record.publisher}</span>
              </div>

              <div>
                <span className="text-stone-500 font-medium block mb-0.5">분야 / 독서일자</span>
                <span className="font-semibold text-stone-800">[{record.category}] {record.readDate}</span>
              </div>

              <div>
                <span className="text-stone-500 font-medium block mb-0.5">독자 평점</span>
                <div className="flex items-center gap-1">
                  {[1, 2, 3, 4, 5].map((s) => (
                    <Star
                      key={s}
                      className={`w-4 h-4 ${
                        s <= record.rating ? 'text-amber-500 fill-amber-500' : 'text-stone-200'
                      }`}
                    />
                  ))}
                  <span className="font-bold text-stone-800 ml-1">{record.rating} / 5점</span>
                </div>
              </div>
            </div>
          </div>

          {/* Plot Summary */}
          <div className="space-y-2">
            <h3 className="font-serif font-bold text-sm text-amber-950 flex items-center gap-1.5 border-b border-amber-900/10 pb-2">
              <BookOpen className="w-4 h-4 text-amber-800" />
              <span>줄거리 및 주요 내용 개요</span>
            </h3>
            <p className="text-xs sm:text-sm text-stone-800 leading-relaxed whitespace-pre-wrap bg-white p-4 rounded-xl border border-amber-900/10 shadow-sm">
              {record.summary}
            </p>
          </div>

          {/* Impression / Reflection */}
          <div className="space-y-2">
            <h3 className="font-serif font-bold text-sm text-amber-950 flex items-center gap-1.5 border-b border-amber-900/10 pb-2">
              <Sparkles className="w-4 h-4 text-amber-800" />
              <span>마음에 와닿은 문장 및 독후 소감</span>
            </h3>
            <div className="text-xs sm:text-sm text-stone-900 font-serif leading-relaxed whitespace-pre-wrap bg-amber-100/60 p-5 rounded-2xl border border-amber-900/15 italic shadow-sm">
              "{record.review}"
            </div>
          </div>

          {/* Teacher Stamp / Sign Area */}
          <div className="pt-6 border-t border-amber-900/15 flex items-center justify-between text-xs text-stone-500">
            <div>
              <span>작성 등록일: {new Date(record.createdAt).toLocaleString('ko-KR')}</span>
            </div>
            <div className="text-right">
              <span className="font-bold text-stone-800 block">담임 교사 확인: ________________ (인)</span>
            </div>
          </div>

        </div>

        {/* Footer Actions (Hidden on Print) */}
        <div className="px-6 py-4 bg-amber-100/50 border-t border-amber-900/10 flex items-center justify-between print:hidden">
          <div className="flex items-center gap-2">
            {onToggleVerify && (
              <button
                onClick={() => onToggleVerify(record.id)}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition flex items-center gap-1 cursor-pointer ${
                  record.isVerified
                    ? 'bg-emerald-700 text-white'
                    : 'bg-white text-stone-700 border border-stone-300 hover:bg-stone-50'
                }`}
              >
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>{record.isVerified ? '교사 확인 취소' : '교사 확인 완료'}</span>
              </button>
            )}

            {onToggleFeatured && (
              <button
                onClick={() => onToggleFeatured(record.id)}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition flex items-center gap-1 cursor-pointer ${
                  record.isFeatured
                    ? 'bg-amber-400 text-stone-950'
                    : 'bg-white text-stone-700 border border-stone-300 hover:bg-stone-50'
                }`}
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>{record.isFeatured ? '우수작 해제' : '우수작 지정'}</span>
              </button>
            )}
          </div>

          <button
            onClick={onClose}
            className="px-5 py-2 bg-stone-900 hover:bg-stone-800 text-amber-50 text-xs font-bold rounded-xl transition cursor-pointer"
          >
            창 닫기
          </button>
        </div>

      </div>
    </div>
  );
};

