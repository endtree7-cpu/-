import React from 'react';
import { Trophy, Award, Crown, Sparkles, BookOpen, Medal, Star, Flame, Zap, Heart, BookMarked } from 'lucide-react';
import confetti from 'canvas-confetti';
import { ReadingRecord } from '../types';

interface ReadingKingPodiumProps {
  records: ReadingRecord[];
}

export const ReadingKingPodium: React.FC<ReadingKingPodiumProps> = ({ records }) => {
  // Calculate rankings based on count of submitted records
  const studentMap: Record<string, {
    studentName: string;
    grade: string;
    classNum: string;
    count: number;
    books: string[];
  }> = {};

  records.forEach((r) => {
    const key = `${r.grade}-${r.classNum}-${r.studentName}`;
    if (!studentMap[key]) {
      studentMap[key] = {
        studentName: r.studentName,
        grade: r.grade,
        classNum: r.classNum,
        count: 0,
        books: []
      };
    }
    studentMap[key].count += 1;
    studentMap[key].books.push(r.bookTitle);
  });

  const sortedRankings = Object.values(studentMap).sort((a, b) => b.count - a.count);

  const firstPlace = sortedRankings[0] || { studentName: '김민준', grade: '5', classNum: '2', count: 8, books: ['아몬드', '코스모스'] };
  const secondPlace = sortedRankings[1] || { studentName: '이지은', grade: '5', classNum: '2', count: 6, books: ['마당을 나온 암탉', '시간을 파는 상점'] };
  const thirdPlace = sortedRankings[2] || { studentName: '박서준', grade: '5', classNum: '1', count: 5, books: ['어린 왕자'] };
  const runnerUps = sortedRankings.slice(3, 10);

  // Trigger celebration confetti
  const triggerCelebration = () => {
    const count = 200;
    const defaults = {
      origin: { y: 0.7 }
    };

    function fire(particleRatio: number, opts: confetti.Options) {
      confetti({
        ...defaults,
        ...opts,
        particleCount: Math.floor(count * particleRatio)
      });
    }

    fire(0.25, {
      spread: 26,
      startVelocity: 55,
    });
    fire(0.2, {
      spread: 60,
    });
    fire(0.35, {
      spread: 100,
      decay: 0.91,
      scalar: 0.8
    });
    fire(0.1, {
      spread: 120,
      startVelocity: 25,
      decay: 0.92,
      scalar: 1.2
    });
    fire(0.1, {
      spread: 120,
      startVelocity: 45,
    });
  };

  // Challenge Goal stats
  const totalGoal = 100;
  const currentTotal = records.length;
  const progressPercent = Math.min(Math.round((currentTotal / totalGoal) * 100), 100);

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 space-y-10">
      
      {/* Event Header Banner */}
      <div className="bg-gradient-to-r from-amber-950 via-stone-900 to-amber-950 rounded-3xl p-8 text-amber-50 shadow-2xl relative overflow-hidden text-center sm:text-left border border-amber-900/40">
        <div className="absolute top-0 right-0 p-8 opacity-15 pointer-events-none">
          <Trophy className="w-80 h-80 text-amber-400" />
        </div>

        <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-amber-500/20 text-amber-300 text-xs font-bold border border-amber-500/30">
              <Crown className="w-4 h-4 text-amber-300 animate-bounce" />
              <span>디지털 서재 명예의 전당 · 이달의 다독왕</span>
            </div>
            <h1 className="text-3xl sm:text-4xl font-serif font-bold tracking-tight text-amber-100">
              🏆 이달의 독서왕 챔피언십
            </h1>
            <p className="text-sm text-stone-300 leading-relaxed">
              가장 깊고 우직하게 책을 탐독하고 감동을 기록한 자랑스러운 어린이 독서가들입니다!
            </p>
          </div>

          <button
            onClick={triggerCelebration}
            className="px-6 py-3.5 bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-300 hover:to-amber-400 text-stone-950 font-bold rounded-2xl shadow-xl shadow-amber-500/25 transition-all text-sm flex items-center gap-2 cursor-pointer active:scale-95 shrink-0"
          >
            <Sparkles className="w-5 h-5 text-stone-950" />
            <span>축하 축포 터뜨리기! 🎉</span>
          </button>
        </div>
      </div>

      {/* Reading Goal Progress Card */}
      <div className="bg-amber-50/80 p-6 rounded-3xl border border-amber-900/15 shadow-sm space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Flame className="w-5 h-5 text-amber-600" />
            <h3 className="font-serif font-bold text-stone-900 text-base">우리 학급 100권 읽기 달성 진행도</h3>
          </div>
          <span className="text-xs font-bold text-amber-900 bg-amber-200/70 px-3 py-1 rounded-full border border-amber-300/60">
            목표까지 {Math.max(0, totalGoal - currentTotal)}권 남음
          </span>
        </div>

        <div className="w-full bg-stone-200 h-4 rounded-full overflow-hidden p-0.5 border border-stone-300">
          <div
            className="bg-gradient-to-r from-amber-800 via-amber-600 to-amber-400 h-full rounded-full transition-all duration-1000 shadow-inner"
            style={{ width: `${progressPercent}%` }}
          ></div>
        </div>

        <div className="flex items-center justify-between text-xs font-bold text-stone-600">
          <span>현재 {currentTotal}권 결실 ({progressPercent}%)</span>
          <span>최종 목표: {totalGoal}권</span>
        </div>
      </div>

      {/* PODIUM DISPLAY (Top 3) */}
      <div className="pt-6 pb-4">
        <h2 className="text-center font-serif font-bold text-2xl text-stone-900 mb-8 flex items-center justify-center gap-2">
          <span>👑 이달의 TOP 3 리더보드 👑</span>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-end max-w-5xl mx-auto">
          
          {/* 2nd Place (Silver) */}
          <div className="order-2 md:order-1 bg-amber-50/90 p-6 rounded-3xl border-2 border-stone-300 shadow-md text-center space-y-4 relative">
            <div className="w-12 h-12 bg-stone-200 text-stone-800 rounded-2xl mx-auto flex items-center justify-center font-serif font-bold text-lg border border-stone-300 shadow-sm absolute -top-6 left-1/2 -translate-x-1/2">
              2위
            </div>
            
            <div className="pt-3">
              <div className="w-20 h-20 mx-auto rounded-full bg-stone-200 border-4 border-stone-300 flex items-center justify-center shadow-md">
                <Medal className="w-10 h-10 text-stone-600" />
              </div>
              <h3 className="font-serif font-bold text-lg text-stone-900 mt-2">
                {secondPlace.grade}학년 {secondPlace.classNum}반 {secondPlace.studentName}
              </h3>
              <p className="text-xs text-stone-600 font-medium">은빛 지식 탐험가</p>
            </div>

            <div className="bg-white p-3 rounded-2xl border border-stone-200 shadow-sm">
              <span className="block text-2xl font-serif font-black text-stone-800">{secondPlace.count}권</span>
              <span className="text-[11px] text-stone-500">대표도서: {secondPlace.books[0] || '독서기록 완료'}</span>
            </div>
          </div>

          {/* 1st Place (Gold) - Taller Center Podium */}
          <div className="order-1 md:order-2 bg-gradient-to-b from-amber-100 via-amber-50 to-amber-200/80 p-8 rounded-3xl border-4 border-amber-500 shadow-2xl text-center space-y-4 relative scale-105 z-10">
            <div className="absolute -top-7 left-1/2 -translate-x-1/2">
              <div className="px-4 py-1.5 bg-gradient-to-r from-amber-400 to-amber-500 text-stone-950 rounded-full font-bold text-sm shadow-lg flex items-center gap-1 border border-amber-200">
                <Crown className="w-4 h-4 fill-stone-950" />
                <span>1위 GRAND CHAMPION</span>
              </div>
            </div>

            <div className="pt-4">
              <div className="w-24 h-24 mx-auto rounded-full bg-gradient-to-tr from-amber-400 to-amber-300 border-4 border-amber-200 flex items-center justify-center shadow-xl ring-4 ring-amber-400/30 animate-pulse">
                <Trophy className="w-12 h-12 text-stone-950 fill-stone-950/20" />
              </div>
              <h3 className="font-serif font-black text-xl text-stone-900 mt-3">
                {firstPlace.grade}학년 {firstPlace.classNum}반 {firstPlace.studentName}
              </h3>
              <p className="text-xs font-bold text-amber-800">황금빛 다독의 왕</p>
            </div>

            <div className="bg-white p-4 rounded-2xl border border-amber-300 shadow-sm">
              <span className="block text-3xl font-serif font-black text-amber-800">{firstPlace.count}권</span>
              <span className="text-xs font-bold text-stone-700">대표도서: {firstPlace.books[0] || '최다 독서왕'}</span>
            </div>
          </div>

          {/* 3rd Place (Bronze) */}
          <div className="order-3 bg-amber-50/90 p-6 rounded-3xl border-2 border-amber-800/30 shadow-md text-center space-y-4 relative">
            <div className="w-12 h-12 bg-amber-800/20 text-amber-900 rounded-2xl mx-auto flex items-center justify-center font-serif font-bold text-lg border border-amber-700/30 shadow-sm absolute -top-6 left-1/2 -translate-x-1/2">
              3위
            </div>

            <div className="pt-3">
              <div className="w-20 h-20 mx-auto rounded-full bg-amber-100 border-4 border-amber-600/40 flex items-center justify-center shadow-md">
                <Award className="w-10 h-10 text-amber-800" />
              </div>
              <h3 className="font-serif font-bold text-lg text-stone-900 mt-2">
                {thirdPlace.grade}학년 {thirdPlace.classNum}반 {thirdPlace.studentName}
              </h3>
              <p className="text-xs text-amber-800 font-medium">동빛 성실독서가</p>
            </div>

            <div className="bg-white p-3 rounded-2xl border border-amber-200 shadow-sm">
              <span className="block text-2xl font-serif font-black text-amber-900">{thirdPlace.count}권</span>
              <span className="text-[11px] text-stone-500">대표도서: {thirdPlace.books[0] || '독서기록 완료'}</span>
            </div>
          </div>

        </div>
      </div>

      {/* LEADERBOARD LIST (Ranks 4 - 10) */}
      <div className="bg-amber-50/80 p-6 sm:p-8 rounded-3xl border border-amber-900/15 shadow-sm space-y-4">
        <div className="flex items-center justify-between border-b border-amber-900/10 pb-4">
          <div className="flex items-center gap-2">
            <Star className="w-5 h-5 text-amber-600 fill-amber-500" />
            <h3 className="font-serif font-bold text-stone-900 text-lg">열정 독서 리더보드 (4위 ~ 10위)</h3>
          </div>
          <span className="text-xs text-stone-500 font-medium">지속해서 정진하는 어린이들</span>
        </div>

        {runnerUps.length > 0 ? (
          <div className="divide-y divide-amber-900/10">
            {runnerUps.map((item, idx) => (
              <div key={idx} className="py-3.5 flex items-center justify-between hover:bg-white/80 px-3 rounded-2xl transition">
                <div className="flex items-center gap-4">
                  <span className="w-8 h-8 rounded-xl bg-amber-200/70 text-amber-950 font-serif font-bold text-sm flex items-center justify-center shrink-0 border border-amber-300">
                    {idx + 4}위
                  </span>
                  <div>
                    <span className="font-serif font-bold text-stone-900 text-sm block">
                      {item.grade}학년 {item.classNum}반 {item.studentName}
                    </span>
                    <span className="text-xs text-stone-500">
                      대표 도서: {item.books[0] || '독서 작성자'}
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <span className="px-3 py-1 rounded-full bg-amber-200/80 text-amber-950 font-bold text-xs border border-amber-300/50">
                    {item.count}권 기록
                  </span>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-6 text-xs text-stone-500 font-medium">
            더 많은 학생들의 기록이 축적되면 순위표가 가득 채워집니다!
          </div>
        )}
      </div>

    </div>
  );
};

