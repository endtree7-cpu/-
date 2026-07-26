import React, { useState, useEffect } from 'react';
import { Star, BookOpen, User, Calendar, Tag, CheckCircle, Send, Sparkles, AlertCircle, RefreshCw, BookmarkPlus, Feather, Glasses, Library } from 'lucide-react';
import confetti from 'canvas-confetti';
import { ReadingRecord } from '../types';
import { sendRecordToGoogleSheets } from '../utils/googleAppsScript';
import { QuotesBanner } from './QuotesBanner';

interface StudentFormProps {
  onAddRecord: (record: ReadingRecord) => void;
  scriptUrl: string;
  onNavigateToMyRecords: () => void;
}

const CATEGORIES = ['문학', '인문/사회', '과학/IT', '역사/문화', '예술/체육', '기타'];

export const StudentForm: React.FC<StudentFormProps> = ({
  onAddRecord,
  scriptUrl,
  onNavigateToMyRecords,
}) => {
  // Student Saved Info (from localStorage)
  const [grade, setGrade] = useState('5');
  const [classNum, setClassNum] = useState('2');
  const [studentNum, setStudentNum] = useState('03');
  const [studentName, setStudentName] = useState('');

  // Book Form
  const [bookTitle, setBookTitle] = useState('');
  const [author, setAuthor] = useState('');
  const [publisher, setPublisher] = useState('');
  const [category, setCategory] = useState('문학');
  const [rating, setRating] = useState(5);
  const [readDate, setReadDate] = useState(new Date().toISOString().split('T')[0]);
  const [summary, setSummary] = useState('');
  const [review, setReview] = useState('');

  // Status
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedSuccess, setSubmittedSuccess] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  // Load saved student profile
  useEffect(() => {
    try {
      const savedProfile = localStorage.getItem('student_profile_info');
      if (savedProfile) {
        const parsed = JSON.parse(savedProfile);
        if (parsed.grade) setGrade(parsed.grade);
        if (parsed.classNum) setClassNum(parsed.classNum);
        if (parsed.studentNum) setStudentNum(parsed.studentNum);
        if (parsed.studentName) setStudentName(parsed.studentName);
      }
    } catch (e) {
      console.error(e);
    }
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);

    // Validation
    if (!studentName.trim()) {
      setErrorMessage('학생 이름을 입력해 주세요.');
      return;
    }
    if (!bookTitle.trim()) {
      setErrorMessage('도서명을 입력해 주세요.');
      return;
    }
    if (!summary.trim() || summary.trim().length < 10) {
      setErrorMessage('줄거리 내용을 최소 10자 이상 작성해 주세요.');
      return;
    }
    if (!review.trim() || review.trim().length < 10) {
      setErrorMessage('느낀 점이나 소감을 최소 10자 이상 작성해 주세요.');
      return;
    }

    setIsSubmitting(true);

    // Save profile to localStorage for convenience
    try {
      localStorage.setItem('student_profile_info', JSON.stringify({
        grade, classNum, studentNum, studentName
      }));
    } catch (err) {
      console.error(err);
    }

    const newRecord: ReadingRecord = {
      id: 'rec-' + Date.now(),
      grade: grade.trim(),
      classNum: classNum.trim(),
      studentNum: studentNum.trim(),
      studentName: studentName.trim(),
      bookTitle: bookTitle.trim(),
      author: author.trim() || '지은이 미상',
      publisher: publisher.trim() || '출판사 미상',
      category,
      rating,
      readDate,
      summary: summary.trim(),
      review: review.trim(),
      createdAt: new Date().toISOString(),
      isVerified: false,
      isFeatured: false
    };

    // 1. Add locally
    onAddRecord(newRecord);

    // 2. Push to Google Sheets if connected
    let syncMsg = '독서 기록이 성공적으로 등록되었습니다!';
    if (scriptUrl) {
      const result = await sendRecordToGoogleSheets(newRecord, scriptUrl);
      if (result.success) {
        syncMsg = '구글 스프레드시트와 앱에 실시간으로 기록되었습니다!';
      } else {
        syncMsg = result.message;
      }
    }

    setIsSubmitting(false);
    setSubmittedSuccess(syncMsg);

    // Confetti blast!
    try {
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.6 }
      });
    } catch (err) {
      console.log('Confetti effect failed', err);
    }

    // Reset Book Form (keep student profile)
    setBookTitle('');
    setAuthor('');
    setPublisher('');
    setSummary('');
    setReview('');
    setRating(5);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-6">
      
      {/* 1. Dynamic Emotional Book Quotes Banner */}
      <QuotesBanner />

      {/* Page Title Header */}
      <div className="mb-8 text-center sm:text-left flex flex-col sm:flex-row items-center justify-between gap-4 bg-gradient-to-r from-stone-900 via-amber-950 to-stone-900 text-stone-100 p-6 sm:p-8 rounded-3xl border border-amber-900/40 shadow-xl">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/20 text-amber-300 text-xs font-bold mb-3 border border-amber-500/30">
            <Feather className="w-3.5 h-3.5" />
            <span>오늘의 문장과 함께하는 독서 노하우</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-serif font-bold text-amber-50 tracking-tight flex items-center gap-2 justify-center sm:justify-start">
            <span>나만의 전자 독후감 작성</span>
          </h1>
          <p className="text-xs sm:text-sm text-stone-300 mt-2 leading-relaxed">
            한 권의 책 속에서 찾아낸 지혜와 감동을 차곡차곡 쌓아보세요.
          </p>
        </div>
        
        {scriptUrl ? (
          <div className="flex items-center gap-2 px-4 py-2.5 bg-emerald-950/80 border border-emerald-500/50 rounded-2xl text-emerald-300 text-xs font-semibold shadow-inner">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-ping"></span>
            <span>구글 시트 연동 중</span>
          </div>
        ) : (
          <div className="flex items-center gap-2 px-4 py-2.5 bg-amber-950/80 border border-amber-500/50 rounded-2xl text-amber-300 text-xs font-semibold shadow-inner">
            <AlertCircle className="w-4 h-4 text-amber-400" />
            <span>스마트 로컬 기록 보관</span>
          </div>
        )}
      </div>

      {/* Success Notification Banner */}
      {submittedSuccess && (
        <div className="mb-8 p-5 bg-emerald-500/10 border-2 border-emerald-500/30 rounded-3xl text-emerald-950 flex flex-col sm:flex-row items-center justify-between gap-4 shadow-md animate-fade-in">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-emerald-600 text-white flex items-center justify-center shrink-0 shadow-md">
              <CheckCircle className="w-6 h-6" />
            </div>
            <div>
              <p className="font-bold text-base text-emerald-950">등록 완료!</p>
              <p className="text-xs text-emerald-800 mt-0.5">{submittedSuccess}</p>
            </div>
          </div>
          <div className="flex items-center gap-2 w-full sm:w-auto">
            <button
              onClick={() => setSubmittedSuccess(null)}
              className="flex-1 sm:flex-initial px-4 py-2 bg-white text-slate-700 hover:bg-slate-100 font-semibold text-xs rounded-xl border border-slate-300 transition cursor-pointer"
            >
              계속 작성하기
            </button>
            <button
              onClick={onNavigateToMyRecords}
              className="flex-1 sm:flex-initial px-4 py-2 bg-amber-800 hover:bg-amber-900 text-amber-50 font-bold text-xs rounded-xl shadow transition flex items-center justify-center gap-1 cursor-pointer"
            >
              <BookOpen className="w-3.5 h-3.5" />
              <span>내 기록함 가기</span>
            </button>
          </div>
        </div>
      )}

      {/* Main Form */}
      <form onSubmit={handleSubmit} className="space-y-6">
        
        {/* Section 1: Student Profile Info */}
        <div className="bg-amber-50/60 backdrop-blur-sm p-6 sm:p-8 rounded-3xl border border-amber-900/15 shadow-md space-y-4">
          <div className="flex items-center gap-2 border-b border-amber-900/10 pb-3">
            <User className="w-5 h-5 text-amber-800" />
            <h2 className="text-lg font-serif font-bold text-stone-900">1. 독서가(학생) 정보</h2>
            <span className="text-xs text-stone-500 font-normal ml-auto">* 브라우저에 자동 기억됩니다</span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            <div>
              <label className="block text-xs font-bold text-stone-800 mb-1">학년</label>
              <select
                value={grade}
                onChange={(e) => setGrade(e.target.value)}
                className="w-full bg-white border border-stone-300 focus:border-amber-700 focus:ring-2 focus:ring-amber-600/20 rounded-xl px-3 py-2.5 text-sm font-semibold text-stone-900 shadow-sm"
              >
                {[1, 2, 3, 4, 5, 6].map((g) => (
                  <option key={g} value={g}>{g}학년</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-stone-800 mb-1">반</label>
              <input
                type="text"
                value={classNum}
                onChange={(e) => setClassNum(e.target.value)}
                placeholder="예: 2"
                className="w-full bg-white border border-stone-300 focus:border-amber-700 focus:ring-2 focus:ring-amber-600/20 rounded-xl px-3 py-2.5 text-sm font-semibold text-stone-900 shadow-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-stone-800 mb-1">번호</label>
              <input
                type="text"
                value={studentNum}
                onChange={(e) => setStudentNum(e.target.value)}
                placeholder="예: 15"
                className="w-full bg-white border border-stone-300 focus:border-amber-700 focus:ring-2 focus:ring-amber-600/20 rounded-xl px-3 py-2.5 text-sm font-semibold text-stone-900 shadow-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-stone-800 mb-1">학생 이름 *</label>
              <input
                type="text"
                value={studentName}
                onChange={(e) => setStudentName(e.target.value)}
                placeholder="예: 김민준"
                required
                className="w-full bg-white border border-stone-300 focus:border-amber-700 focus:ring-2 focus:ring-amber-600/20 rounded-xl px-3 py-2.5 text-sm font-bold text-stone-900 shadow-sm"
              />
            </div>
          </div>
        </div>

        {/* Section 2: Book Details */}
        <div className="bg-amber-50/60 backdrop-blur-sm p-6 sm:p-8 rounded-3xl border border-amber-900/15 shadow-md space-y-6">
          <div className="flex items-center gap-2 border-b border-amber-900/10 pb-3">
            <BookOpen className="w-5 h-5 text-amber-800" />
            <h2 className="text-lg font-serif font-bold text-stone-900">2. 도서 정보</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="md:col-span-2">
              <label className="block text-xs font-bold text-stone-800 mb-1">도서명 (책 제목) *</label>
              <input
                type="text"
                value={bookTitle}
                onChange={(e) => setBookTitle(e.target.value)}
                placeholder="예: 마당을 나온 암탉"
                required
                className="w-full bg-white border border-stone-300 focus:border-amber-700 focus:ring-2 focus:ring-amber-600/20 rounded-xl px-3.5 py-2.5 text-sm font-bold text-stone-900 placeholder-stone-400 shadow-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-stone-800 mb-1">분야 / 장르</label>
              <div className="relative">
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full bg-white border border-stone-300 focus:border-amber-700 focus:ring-2 focus:ring-amber-600/20 rounded-xl px-3.5 py-2.5 text-sm font-semibold text-stone-900 appearance-none shadow-sm"
                >
                  {CATEGORIES.map((cat) => (
                    <option key={cat} value={cat}>{cat}</option>
                  ))}
                </select>
                <Tag className="w-4 h-4 text-stone-400 absolute right-3 top-3 pointer-events-none" />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-stone-800 mb-1">지은이 (저자)</label>
              <input
                type="text"
                value={author}
                onChange={(e) => setAuthor(e.target.value)}
                placeholder="예: 황선미"
                className="w-full bg-white border border-stone-300 focus:border-amber-700 focus:ring-2 focus:ring-amber-600/20 rounded-xl px-3.5 py-2.5 text-sm text-stone-900 shadow-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-stone-800 mb-1">출판사</label>
              <input
                type="text"
                value={publisher}
                onChange={(e) => setPublisher(e.target.value)}
                placeholder="예: 사계절"
                className="w-full bg-white border border-stone-300 focus:border-amber-700 focus:ring-2 focus:ring-amber-600/20 rounded-xl px-3.5 py-2.5 text-sm text-stone-900 shadow-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-stone-800 mb-1">독서 완료 일자</label>
              <div className="relative">
                <input
                  type="date"
                  value={readDate}
                  onChange={(e) => setReadDate(e.target.value)}
                  className="w-full bg-white border border-stone-300 focus:border-amber-700 focus:ring-2 focus:ring-amber-600/20 rounded-xl px-3.5 py-2.5 text-sm font-medium text-stone-900 shadow-sm"
                />
              </div>
            </div>
          </div>

          {/* Rating */}
          <div className="bg-amber-100/50 p-4 rounded-2xl border border-amber-900/10 flex flex-col sm:flex-row items-center justify-between gap-3">
            <div>
              <span className="text-sm font-serif font-bold text-stone-800 block">이 책의 별점 평가</span>
              <span className="text-xs text-stone-600">책을 완독한 후 남기고 싶은 평점을 선택하세요</span>
            </div>
            <div className="flex items-center gap-1.5 bg-white px-4 py-2 rounded-xl border border-amber-900/10 shadow-sm">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  type="button"
                  onClick={() => setRating(star)}
                  className="p-1 hover:scale-125 transition-transform cursor-pointer"
                >
                  <Star
                    className={`w-6 h-6 ${
                      star <= rating
                        ? 'text-amber-500 fill-amber-500'
                        : 'text-stone-300'
                    }`}
                  />
                </button>
              ))}
              <span className="ml-2 text-sm font-bold text-amber-800">{rating} / 5점</span>
            </div>
          </div>

        </div>

        {/* Section 3: Summary & Impression */}
        <div className="bg-amber-50/60 backdrop-blur-sm p-6 sm:p-8 rounded-3xl border border-amber-900/15 shadow-md space-y-6">
          <div className="flex items-center gap-2 border-b border-amber-900/10 pb-3">
            <BookmarkPlus className="w-5 h-5 text-amber-800" />
            <h2 className="text-lg font-serif font-bold text-stone-900">3. 감상 및 생각 남기기</h2>
          </div>

          {/* Plot Summary */}
          <div>
            <div className="flex items-center justify-between mb-1.5">
              <label className="block text-xs font-bold text-stone-800">
                책의 주요 줄거리 및 개요 *
              </label>
              <span className="text-[11px] text-stone-500 font-medium">
                {summary.length}자 (최소 10자 이상)
              </span>
            </div>
            <textarea
              rows={3}
              value={summary}
              onChange={(e) => setSummary(e.target.value)}
              placeholder="책의 전체적인 줄거리나 핵심 내용을 간략히 정리해 보세요."
              required
              className="w-full bg-white border border-stone-300 focus:border-amber-700 focus:ring-2 focus:ring-amber-600/20 rounded-2xl p-4 text-sm text-stone-900 placeholder-stone-400 leading-relaxed shadow-sm font-sans"
            />
          </div>

          {/* Impression / Thoughts */}
          <div>
            <div className="flex items-center justify-between mb-1.5">
              <label className="block text-xs font-bold text-stone-800">
                인상 깊었던 구절 & 내 생각과 감상 *
              </label>
              <span className="text-[11px] text-stone-500 font-medium">
                {review.length}자 (최소 10자 이상)
              </span>
            </div>
            <textarea
              rows={4}
              value={review}
              onChange={(e) => setReview(e.target.value)}
              placeholder="마음에 와닿았던 장면, 인물의 행동에 대한 내 생각, 이 책이 나에게 남긴 변화를 정성껏 작성해 보세요."
              required
              className="w-full bg-white border border-stone-300 focus:border-amber-700 focus:ring-2 focus:ring-amber-600/20 rounded-2xl p-4 text-sm text-stone-900 placeholder-stone-400 leading-relaxed shadow-sm font-sans"
            />
          </div>
        </div>

        {/* Error message */}
        {errorMessage && (
          <div className="p-4 bg-rose-50 border border-rose-200 rounded-2xl text-rose-700 text-xs font-semibold flex items-center gap-2 shadow-sm">
            <AlertCircle className="w-4 h-4 shrink-0 text-rose-600" />
            <span>{errorMessage}</span>
          </div>
        )}

        {/* Submit Action Button */}
        <div className="flex items-center justify-end gap-3 pt-2">
          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full sm:w-auto px-10 py-4 bg-gradient-to-r from-amber-700 via-amber-800 to-stone-900 hover:from-amber-800 hover:to-stone-950 disabled:from-stone-400 disabled:to-stone-500 text-amber-50 font-bold rounded-2xl shadow-xl shadow-amber-950/20 transition-all text-base flex items-center justify-center gap-2.5 active:scale-98 cursor-pointer border border-amber-500/30"
          >
            {isSubmitting ? (
              <>
                <RefreshCw className="w-5 h-5 animate-spin" />
                <span>독서 기록 제출 및 시트 저장 중...</span>
              </>
            ) : (
              <>
                <Send className="w-5 h-5 text-amber-300" />
                <span>독서 기록장에 저장하기</span>
              </>
            )}
          </button>
        </div>

      </form>
    </div>
  );
};

