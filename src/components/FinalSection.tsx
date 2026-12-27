import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Flame, Heart, RotateCcw, Sparkles, Wind } from 'lucide-react';
import { BIRTHDAY_CONFIG, FINAL_MESSAGE } from '../data/scrapbookData';
import { BirthdayCakeSVG, BotanicalCornerVine, ScrapbookSticker } from './ScrapbookArt';

interface FinalSectionProps {
  onCelebrate: () => void;
  onReplayOpening: () => void;
}

export const FinalSection: React.FC<FinalSectionProps> = ({
  onCelebrate,
  onReplayOpening,
}) => {
  const [candlesLit, setCandlesLit] = useState(true);
  const [showSmoke, setShowSmoke] = useState(false);

  const handleToggleCandles = () => {
    if (candlesLit) {
      setCandlesLit(false);
      setShowSmoke(true);
      onCelebrate();
      window.setTimeout(() => setShowSmoke(false), 1800);
    } else {
      setCandlesLit(true);
      setShowSmoke(false);
    }
  };

  return (
    <footer
      id="wish"
      className="relative bg-gradient-to-b from-cream-100 via-peach-100/70 to-sage-100 pt-16 sm:pt-20 pb-32 sm:pb-16 px-4 sm:px-6 overflow-hidden"
    >
      <BotanicalCornerVine className="absolute bottom-0 left-0 w-40 sm:w-56 -rotate-90 opacity-60 pointer-events-none" />
      <BotanicalCornerVine className="absolute bottom-0 right-0 w-40 sm:w-56 rotate-180 opacity-60 pointer-events-none" />

      <div className="max-w-3xl mx-auto relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7 }}
          className="relative bg-cream-50/92 paper-texture rounded-[30px] shadow-polaroid border-2 border-dashed border-kraft-300 px-6 py-12 sm:px-12 sm:py-14"
        >
          <div className="washi-tape washi-peach w-28 -top-3 left-1/2 -translate-x-1/2 absolute" />
          <ScrapbookSticker type="heart" className="w-9 h-9 -top-4 -right-3 absolute pointer-events-none" />
          <ScrapbookSticker type="flower" className="w-9 h-9 -bottom-4 -left-3 absolute pointer-events-none" />

          <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-butter-200/80 text-kraft-700 font-note text-base">
            <Sparkles className="w-4 h-4" />
            Ek sweet 16 wish maango
          </span>

          <h2 className="font-serif text-3xl sm:text-5xl font-bold text-cocoa-900 mt-4 leading-tight">
            {FINAL_MESSAGE.heading}
          </h2>

          {/* Interactive Birthday Cake */}
          <div className="mt-6 flex flex-col items-center">
            <motion.button
              type="button"
              onClick={handleToggleCandles}
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
              aria-label={candlesLit ? 'Blow out birthday candles' : 'Relight birthday candles'}
              className="cursor-pointer focus:outline-none focus-visible:ring-4 focus-visible:ring-butter-300 rounded-3xl p-2"
            >
              <BirthdayCakeSVG
                candlesLit={candlesLit}
                showSmoke={showSmoke}
                className="w-56 h-52 sm:w-64 sm:h-60 drop-shadow-md"
              />
            </motion.button>

            <button
              type="button"
              onClick={handleToggleCandles}
              className="mt-2 inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-kraft-500 text-cream-50 font-note text-lg shadow-paper hover:bg-kraft-600 transition-colors"
            >
              {candlesLit ? (
                <>
                  <Wind className="w-4 h-4" />
                  Candles bujha do
                </>
              ) : (
                <>
                  <Flame className="w-4 h-4 text-butter-200" />
                  Phir se jala do
                </>
              )}
            </button>

            <p className="font-hand text-xl sm:text-2xl text-sage-600 mt-3 min-h-[32px]">
              {candlesLit ? FINAL_MESSAGE.caption : FINAL_MESSAGE.wishedText}
            </p>
          </div>

          {/* Closing Personal Message (exact quote requested!) */}
          <blockquote className="mt-8 px-2 sm:px-6">
            <p className="font-serif italic text-xl sm:text-2xl text-cocoa-900 leading-relaxed">
              “{FINAL_MESSAGE.quote}”
            </p>
          </blockquote>

          <div className="mt-6 flex items-center justify-center gap-2 text-peach-400">
            <Heart className="w-4 h-4 fill-peach-300" />
            <span className="font-hand text-2xl sm:text-3xl text-kraft-600 font-bold">
              {BIRTHDAY_CONFIG.senderSignature}
            </span>
            <Heart className="w-4 h-4 fill-peach-300" />
          </div>

          {/* Replay Opening Button */}
          <div className="mt-9 pt-6 border-t border-dashed border-cream-300 flex flex-col sm:flex-row items-center justify-center gap-3">
            <button
              type="button"
              onClick={onReplayOpening}
              className="inline-flex items-center gap-1.5 px-5 py-2 rounded-full bg-sage-100 text-sage-600 border border-sage-300 font-note text-base hover:bg-sage-200 transition-colors"
            >
              <RotateCcw className="w-4 h-4" />
              Surprise phir se dekho
            </button>
          </div>
        </motion.div>

        <p className="font-body text-xs text-cocoa-700/70 mt-8">
          Pyaar se banaya sirf {BIRTHDAY_CONFIG.sisterName} ke {BIRTHDAY_CONFIG.age}th Birthday ke liye ♡
        </p>
      </div>
    </footer>
  );
};
