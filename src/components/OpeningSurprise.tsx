import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, Gift, Heart } from 'lucide-react';
import { BIRTHDAY_CONFIG } from '../data/scrapbookData';
import { BotanicalCornerVine, VintageGiftBoxSVG, ScrapbookSticker } from './ScrapbookArt';

interface OpeningSurpriseProps {
  onComplete: () => void;
  onTriggerBurst: () => void;
  onStartMusic: () => void;
  isMusicPlaying: boolean;
}

export const OpeningSurprise: React.FC<OpeningSurpriseProps> = ({
  onComplete,
  onTriggerBurst,
  onStartMusic,
  isMusicPlaying,
}) => {
  const [stage, setStage] = useState<'sealed' | 'opening' | 'revealed'>('sealed');

  const handleOpen = () => {
    if (stage !== 'sealed') return;
    onStartMusic();
    setStage('opening');
    onTriggerBurst();

    window.setTimeout(() => {
      setStage('revealed');
    }, 850);

    window.setTimeout(() => {
      onComplete();
    }, 2800);
  };

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.04 }}
      transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-0 h-[100dvh] z-40 bg-gingham-sage flex items-center justify-center p-3.5 sm:p-8 overflow-y-auto overflow-x-hidden"
    >
      {/* Delicate ambient sparkles */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        {[
          { top: '12%', left: '14%', d: 0 },
          { top: '18%', right: '16%', d: 0.7 },
          { bottom: '15%', left: '18%', d: 1.2 },
          { bottom: '20%', right: '12%', d: 0.4 },
          { top: '52%', left: '8%', d: 1.6 },
          { top: '44%', right: '7%', d: 0.9 },
        ].map((s, idx) => (
          <motion.div
            key={idx}
            className="absolute text-butter-400"
            style={{ top: s.top, left: s.left, right: s.right, bottom: s.bottom }}
            animate={{ scale: [0.7, 1.2, 0.7], opacity: [0.45, 1, 0.45], rotate: [0, 15, 0] }}
            transition={{ duration: 2.8, delay: s.d, repeat: Infinity, ease: 'easeInOut' }}
          >
            <Sparkles className="w-5 h-5 sm:w-6 sm:h-6 fill-butter-300" />
          </motion.div>
        ))}
      </div>

      {/* Main Warm Kraft Centerpiece Card (Inspired by Reference Panel 1) */}
      <motion.div
        initial={{ opacity: 0, y: 26, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="relative w-full max-w-2xl rounded-[24px] sm:rounded-[26px] bg-kraft-500 paper-texture stitch-border shadow-[0_24px_60px_-14px_rgba(61,42,30,0.42)] px-5 py-8 sm:px-12 sm:py-14 text-center my-auto"
      >
        {/* Botanical Corner Vines */}
        <BotanicalCornerVine className="absolute -top-3 -left-3 sm:-top-6 sm:-left-6 w-20 sm:w-36 pointer-events-none select-none drop-shadow-sm" />
        <BotanicalCornerVine className="absolute -bottom-3 -right-3 sm:-bottom-6 sm:-right-6 w-20 sm:w-36 rotate-180 pointer-events-none select-none drop-shadow-sm" />
        <ScrapbookSticker
          type="flower"
          className="absolute top-6 right-6 w-8 h-8 opacity-90 pointer-events-none animate-float-gentle"
        />
        <ScrapbookSticker
          type="heart"
          className="absolute bottom-7 left-7 w-7 h-7 opacity-85 pointer-events-none"
        />

        {/* Top Tagline */}
        <motion.p
          animate={stage === 'revealed' ? { opacity: 0, y: -10 } : { opacity: 1, y: 0 }}
          className="font-hand text-2xl sm:text-3xl text-cream-100/95 tracking-wide mb-1"
        >
          {BIRTHDAY_CONFIG.openingTagline}
        </motion.p>

        <motion.h1
          animate={stage === 'revealed' ? { opacity: 0, y: -10 } : { opacity: 1, y: 0 }}
          className="font-serif italic text-3xl sm:text-5xl text-cream-50 font-semibold leading-tight drop-shadow-sm"
        >
          For {BIRTHDAY_CONFIG.sisterName}, ab pure {BIRTHDAY_CONFIG.age} ki!
        </motion.h1>

        {/* Interactive Centerpiece Gift Box */}
        <div className="relative my-3 sm:my-7 flex items-center justify-center min-h-[185px] sm:min-h-[245px]">
          <AnimatePresence mode="wait">
            {stage !== 'revealed' ? (
              <motion.button
                key="gift-btn"
                type="button"
                onClick={handleOpen}
                aria-label="Open your birthday gift"
                whileHover={{ scale: 1.05, rotate: [-1.5, 1.5, -1, 0] }}
                whileTap={{ scale: 0.96 }}
                animate={
                  stage === 'sealed'
                    ? { y: [0, -7, 0] }
                    : { scale: [1, 1.08, 1.02] }
                }
                transition={
                  stage === 'sealed'
                    ? { duration: 3.1, repeat: Infinity, ease: 'easeInOut' }
                    : { duration: 0.6 }
                }
                className="relative cursor-pointer focus:outline-none focus-visible:ring-4 focus-visible:ring-cream-100/70 rounded-3xl p-2 group"
              >
                <VintageGiftBoxSVG
                  opened={stage === 'opening'}
                  ribbonPalette="sage"
                  className="w-40 h-40 sm:w-56 sm:h-56 drop-shadow-[0_12px_20px_rgba(45,28,16,0.35)]"
                />
                {stage === 'opening' && (
                  <motion.div
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{ scale: 1.35, opacity: 1 }}
                    className="absolute inset-0 flex items-center justify-center pointer-events-none"
                  >
                    <Sparkles className="w-16 h-16 text-butter-200 fill-butter-200 drop-shadow-lg" />
                  </motion.div>
                )}
              </motion.button>
            ) : (
              <motion.div
                key="birthday-reveal"
                initial={{ opacity: 0, scale: 0.8, y: 18 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
                className="px-4 py-6 rounded-2xl bg-cream-50/95 shadow-paper border-2 border-dashed border-kraft-300 max-w-md"
              >
                <div className="flex justify-center gap-2 text-peach-400 mb-2">
                  <Heart className="w-5 h-5 fill-peach-300" />
                  <Sparkles className="w-5 h-5 text-butter-400 fill-butter-300" />
                  <Heart className="w-5 h-5 fill-peach-300" />
                </div>
                <h2 className="font-serif text-3xl sm:text-4xl font-bold text-cocoa-900">
                  Happy {BIRTHDAY_CONFIG.age}th Birthday, {BIRTHDAY_CONFIG.sisterName}!
                </h2>
                <p className="font-note text-lg text-cocoa-700 mt-2">
                  Tumhara scrapbook khul raha hai…
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Subtitle & Action Button */}
        <AnimatePresence>
          {stage === 'sealed' && (
            <motion.div
              initial={{ opacity: 1 }}
              exit={{ opacity: 0, y: 12 }}
              transition={{ duration: 0.35 }}
              className="space-y-4"
            >
              <p className="font-body text-sm sm:text-base text-cream-100/90 max-w-md mx-auto leading-relaxed">
                {BIRTHDAY_CONFIG.openingSubtitle}
              </p>

              <motion.button
                type="button"
                onClick={handleOpen}
                whileHover={{ scale: 1.04, y: -2 }}
                whileTap={{ scale: 0.97 }}
                className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 min-h-[50px] rounded-full bg-cream-50 text-cocoa-900 font-note text-xl tracking-wide shadow-[0_10px_24px_-6px_rgba(45,28,16,0.45)] border-2 border-sage-300 hover:bg-sage-100 transition-colors"
              >
                <Gift className="w-5 h-5 text-peach-500" />
                Apna surprise kholo
              </motion.button>

              <p className="font-hand text-base text-cream-200/85">
                {isMusicPlaying ? '♪ sweet birthday music chal raha hai' : '♪ tap karo, gift & sweet music dono start honge!'}
              </p>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Quick skip button just in case */}
        {stage !== 'sealed' && (
          <button
            type="button"
            onClick={onComplete}
            className="mt-2 font-body text-xs text-cream-100/85 underline underline-offset-4 hover:text-cream-50"
          >
            Seedha scrapbook dekho →
          </button>
        )}
      </motion.div>
    </motion.div>
  );
};
