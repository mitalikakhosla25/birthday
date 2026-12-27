import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, RotateCcw, Sparkles, Unlock } from 'lucide-react';
import { SIXTEEN_THINGS, LoveReason } from '../data/scrapbookData';
import { ScrapbookSticker } from './ScrapbookArt';

interface SixteenThingsSectionProps {
  onCelebrate: () => void;
}

const TINT_CLASSES: Record<LoveReason['tint'], string> = {
  sage: 'bg-sage-100 border-sage-300',
  peach: 'bg-peach-100 border-peach-200',
  butter: 'bg-butter-200/75 border-butter-300',
  cream: 'bg-cream-50 border-kraft-200',
};

export const SixteenThingsSection: React.FC<SixteenThingsSectionProps> = ({ onCelebrate }) => {
  const [opened, setOpened] = useState<Set<number>>(new Set());

  const toggleNote = (num: number) => {
    setOpened((prev) => {
      const next = new Set(prev);
      if (next.has(num)) {
        next.delete(num);
      } else {
        next.add(num);
        if (next.size === SIXTEEN_THINGS.length) {
          onCelebrate();
        }
      }
      return next;
    });
  };

  const openAll = () => {
    setOpened(new Set(SIXTEEN_THINGS.map((item) => item.number)));
    onCelebrate();
  };

  const resetAll = () => setOpened(new Set());

  const allOpened = opened.size === SIXTEEN_THINGS.length;

  return (
    <section
      id="sixteen-things"
      className="relative bg-dot-grid py-16 sm:py-24 px-4 sm:px-6 overflow-hidden"
    >
      <div className="max-w-5xl mx-auto">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-10 sm:mb-12"
        >
          <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-sage-100 border border-sage-300 text-sage-600 font-note text-base">
            <Heart className="w-4 h-4 fill-peach-300 text-peach-400" />
            Section D • Har Saal Ke Liye Ek
          </span>
          <h2 className="font-serif text-3xl sm:text-5xl font-bold text-cocoa-900 mt-3">
            16 baatein jo mujhe <span className="italic text-peach-500">bahut pasand</span> hain
          </h2>
          <p className="font-hand text-2xl text-cocoa-700 mt-2">
            Har ek note pe tap karo aur dekho kyun tum itni special ho!
          </p>

          {/* Progress & Quick Actions */}
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-cream-50 border border-kraft-200 shadow-sm font-note text-base text-cocoa-800">
              <Sparkles className="w-4 h-4 text-butter-400 fill-butter-300" />
              Khule hain: <strong>{opened.size}</strong> / {SIXTEEN_THINGS.length}
            </span>
            <button
              type="button"
              onClick={openAll}
              className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-sage-500 text-cream-50 font-note text-base hover:bg-sage-600 transition-colors shadow-sm"
            >
              <Unlock className="w-3.5 h-3.5" />
              Saare 16 kholo
            </button>
            {opened.size > 0 && (
              <button
                type="button"
                onClick={resetAll}
                className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-cream-200 text-cocoa-800 font-note text-base hover:bg-peach-200 transition-colors"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                Reset
              </button>
            )}
          </div>
        </motion.div>

        {/* Celebration banner when all 16 are opened */}
        <AnimatePresence>
          {allOpened && (
            <motion.div
              initial={{ opacity: 0, y: -12, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              className="mb-8 p-4 rounded-2xl bg-peach-100 border-2 border-dashed border-peach-300 text-center shadow-sm"
            >
              <p className="font-hand text-2xl sm:text-3xl text-cocoa-900">
                Saare 16 notes khul gaye! Sach bolun toh main 1,600 aur likh sakti hoon tumhare baare mein, Piyuuu ♡
              </p>
            </motion.div>
          )}
        </AnimatePresence>

        {/* 16 Interactive Cards / Mini Envelopes */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-5">
          {SIXTEEN_THINGS.map((item, idx) => {
            const isOpen = opened.has(item.number);
            const tilt = idx % 3 === 0 ? -1.4 : idx % 3 === 1 ? 1.2 : -0.6;

            return (
              <motion.button
                key={item.number}
                type="button"
                onClick={() => toggleNote(item.number)}
                initial={{ opacity: 0, y: 20, rotate: tilt }}
                whileInView={{ opacity: 1, y: 0, rotate: tilt }}
                whileHover={{ scale: 1.04, rotate: 0, y: -4 }}
                whileTap={{ scale: 0.96 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{ duration: 0.35, delay: (idx % 4) * 0.04 }}
                className={`relative min-h-[158px] sm:min-h-[180px] rounded-xl border-2 p-3 sm:p-4 text-left shadow-paper paper-texture flex flex-col justify-between cursor-pointer transition-colors focus:outline-none focus-visible:ring-4 focus-visible:ring-sage-300 ${
                  isOpen
                    ? `${TINT_CLASSES[item.tint]} shadow-polaroid`
                    : 'bg-kraft-200/65 border-kraft-300 hover:bg-kraft-200/90'
                }`}
              >
                {/* Tiny decorative top tape */}
                <div
                  className={`washi-tape ${
                    idx % 2 === 0 ? 'washi-sage' : 'washi-peach'
                  } w-14 h-4 absolute -top-2 left-1/2 -translate-x-1/2`}
                />

                <AnimatePresence mode="wait">
                  {!isOpen ? (
                    <motion.div
                      key="sealed"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0, scale: 0.9 }}
                      className="flex flex-col items-center justify-center flex-1 text-center py-2"
                    >
                      <span className="font-serif italic text-3xl font-bold text-kraft-700">
                        {String(item.number).padStart(2, '0')}
                      </span>
                      <ScrapbookSticker
                        type={item.stamp}
                        className="w-8 h-8 my-2 drop-shadow-sm"
                      />
                      <span className="font-note text-sm text-cocoa-800 bg-cream-50/80 px-2.5 py-0.5 rounded-full">
                        Tap karo
                      </span>
                    </motion.div>
                  ) : (
                    <motion.div
                      key="revealed"
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="flex flex-col justify-between flex-1"
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-serif font-bold text-sm text-kraft-600">
                          #{String(item.number).padStart(2, '0')}
                        </span>
                        <ScrapbookSticker type={item.stamp} className="w-6 h-6" />
                      </div>
                      <h3 className="font-serif text-[14px] sm:text-base font-semibold text-cocoa-900 leading-tight mt-1">
                        {item.title}
                      </h3>
                      <p className="font-hand text-[17px] sm:text-[19px] leading-[1.22] sm:leading-snug text-cocoa-800 mt-1">
                        {item.message}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.button>
            );
          })}
        </div>
      </div>
    </section>
  );
};
