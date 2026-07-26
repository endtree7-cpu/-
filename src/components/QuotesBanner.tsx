import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Quote, Sparkles, ChevronLeft, ChevronRight, Play, Pause, Bookmark, BookOpen, RefreshCw } from 'lucide-react';
import { BOOK_QUOTES } from '../data/quotes';

export const QuotesBanner: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);

  useEffect(() => {
    if (!isPlaying) return;
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % BOOK_QUOTES.length);
    }, 6000);
    return () => clearInterval(interval);
  }, [isPlaying]);

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % BOOK_QUOTES.length);
  };

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + BOOK_QUOTES.length) % BOOK_QUOTES.length);
  };

  const currentQuote = BOOK_QUOTES[currentIndex];

  return (
    <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-amber-950 via-slate-900 to-indigo-950 border border-amber-900/40 text-amber-50 shadow-2xl my-6">
      
      {/* Aesthetic Background Ambient Elements */}
      <div className="absolute top-0 right-0 -mt-12 -mr-12 w-80 h-80 bg-amber-500/10 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 -mb-12 -ml-12 w-80 h-80 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none"></div>

      {/* Decorative Book Page Texture Overlay Line */}
      <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-amber-400 via-amber-200 to-indigo-400 opacity-80"></div>

      <div className="relative z-10 px-6 py-8 sm:px-10 sm:py-10">
        
        {/* Top Header Tag */}
        <div className="flex items-center justify-between gap-4 mb-6">
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/30 text-xs font-bold tracking-wider">
              <Sparkles className="w-3.5 h-3.5 text-amber-300 animate-pulse" />
              <span>오늘의 독서 명언 (Book Quote of the Day)</span>
            </span>
            <span className="hidden sm:inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-slate-800/80 text-amber-200/80 text-[11px] font-medium border border-slate-700">
              <Bookmark className="w-3 h-3 text-amber-400" />
              <span>{currentQuote.tag}</span>
            </span>
          </div>

          {/* Controls: Prev, Play/Pause, Next */}
          <div className="flex items-center gap-1.5 bg-slate-900/80 backdrop-blur-md p-1 rounded-2xl border border-slate-800/80">
            <button
              onClick={handlePrev}
              className="p-1.5 hover:bg-slate-800 text-amber-200 hover:text-white rounded-xl transition cursor-pointer"
              title="이전 명언"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              onClick={() => setIsPlaying(!isPlaying)}
              className="p-1.5 hover:bg-slate-800 text-amber-300 hover:text-amber-100 rounded-xl transition cursor-pointer"
              title={isPlaying ? "자동 재생 일시정지" : "자동 재생 시작"}
            >
              {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
            </button>
            <button
              onClick={handleNext}
              className="p-1.5 hover:bg-slate-800 text-amber-200 hover:text-white rounded-xl transition cursor-pointer"
              title="다음 명언"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Dynamic Animated Quote Section */}
        <div className="min-h-[120px] sm:min-h-[100px] flex flex-col justify-center my-2">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentQuote.id}
              initial={{ opacity: 0, y: 12, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -12, scale: 0.98 }}
              transition={{ duration: 0.45, ease: "easeOut" }}
              className="space-y-4"
            >
              <div className="relative pl-6 sm:pl-8 border-l-2 border-amber-400/80">
                <Quote className="w-6 h-6 text-amber-400/40 absolute -left-3 -top-2 scale-x-[-1]" />
                <blockquote className="text-base sm:text-xl lg:text-2xl font-serif font-medium leading-relaxed text-amber-50 tracking-wide italic">
                  "{currentQuote.quote}"
                </blockquote>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-amber-900/30">
                <div className="flex items-center gap-2 text-xs sm:text-sm font-semibold text-amber-300">
                  <BookOpen className="w-4 h-4 text-amber-400 shrink-0" />
                  <span>— {currentQuote.author}</span>
                  {currentQuote.source && (
                    <span className="text-slate-400 font-normal text-xs">
                      ({currentQuote.source})
                    </span>
                  )}
                </div>

                {/* Progress Indicators */}
                <div className="flex items-center gap-1.5">
                  {BOOK_QUOTES.map((_, idx) => (
                    <button
                      key={idx}
                      onClick={() => setCurrentIndex(idx)}
                      className={`h-1.5 rounded-full transition-all duration-300 ${
                        idx === currentIndex
                          ? 'w-6 bg-amber-400'
                          : 'w-1.5 bg-slate-700 hover:bg-slate-500'
                      }`}
                      aria-label={` 명언 ${idx + 1}`}
                    />
                  ))}
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

      </div>
    </div>
  );
};
