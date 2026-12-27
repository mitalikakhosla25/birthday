import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, RotateCcw, Heart } from 'lucide-react';
import { BIRTHDAY_LETTER } from '../data/scrapbookData';
import { CottageGooseSVG, GinghamBowSVG, MatchaCupSVG, ScrapbookSticker } from './ScrapbookArt';

export const LetterSection: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <section
      id="letter"
      className="relative bg-gingham-sage py-16 sm:py-24 px-4 sm:px-6 overflow-hidden"
    >
      <div className="max-w-4xl mx-auto">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-10 sm:mb-14"
        >
          <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-cream-50 border border-kraft-200 text-kraft-600 font-note text-base shadow-sm">
            <Mail className="w-4 h-4 text-peach-500" />
            Section C • Pyaar Se Likha
          </span>
          <h2 className="font-serif text-3xl sm:text-5xl font-bold text-cocoa-900 mt-3 drop-shadow-[0_1px_0_rgba(255,255,255,0.6)]">
            Ek chhota <span className="italic text-kraft-600">letter</span> tumhare liye
          </h2>
          <p className="font-hand text-2xl text-cocoa-800 mt-2">
            {isOpen
              ? 'Aaraam se padhna, aur hamesha sambhal ke rakhna ♡'
              : 'Ribbon kholo aur apna birthday letter padho!'}
          </p>
        </motion.div>

        {/* Interactive Envelope Stage (Inspired by Reference Panels 4 & 6) */}
        <div className="relative flex flex-col items-center">
          <AnimatePresence mode="wait">
            {!isOpen ? (
              /* ---- CLOSED ENVELOPE (Reference Panel 6) ---- */
              <motion.button
                key="closed-envelope"
                type="button"
                onClick={() => setIsOpen(true)}
                initial={{ opacity: 0, scale: 0.92 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, y: 24, scale: 0.95 }}
                whileHover={{ scale: 1.03, y: -4 }}
                whileTap={{ scale: 0.97 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                className="relative w-full max-w-lg aspect-[1.28/1] sm:aspect-[1.48/1] rounded-2xl bg-kraft-600 shadow-[0_24px_55px_-14px_rgba(61,42,30,0.45)] overflow-hidden cursor-pointer group focus:outline-none focus-visible:ring-4 focus-visible:ring-cream-50"
                aria-label="Open birthday letter envelope"
              >
                {/* Stitched inner frame */}
                <div className="absolute inset-2.5 rounded-xl border-2 border-dashed border-kraft-200/45 pointer-events-none" />

                {/* Left & right angled fold shadows */}
                <svg
                  viewBox="0 0 400 270"
                  className="absolute inset-0 w-full h-full"
                  preserveAspectRatio="none"
                  aria-hidden="true"
                >
                  <polygon points="0,270 200,135 0,0" fill="#6D4326" opacity="0.55" />
                  <polygon points="400,270 200,135 400,0" fill="#653D21" opacity="0.55" />
                  <polygon points="0,270 200,122 400,270" fill="#8B5A38" />
                  {/* Top scalloped flap */}
                  <path
                    d="M0 0 H400 V16 L218 148 Q200 160 182 148 L0 16 Z"
                    fill="#A67149"
                    stroke="#5B361E"
                    strokeWidth="2"
                  />
                  {/* Scalloped lace highlight along flap edge */}
                  <path
                    d="M8 12 L186 142 Q200 152 214 142 L392 12"
                    stroke="#EEDDC9"
                    strokeWidth="1.8"
                    strokeDasharray="6 6"
                    fill="none"
                    opacity="0.7"
                  />
                </svg>

                {/* Cute Postage Stamp */}
                <div className="absolute top-4 right-5 hidden sm:block rotate-6 opacity-90">
                  <ScrapbookSticker type="stamp" className="w-12 h-12" />
                </div>

                {/* Prompt label + Gingham Bow right at clasp */}
                <div className="absolute inset-0 flex flex-col items-center justify-center pt-10 z-10">
                  <span className="font-note text-lg sm:text-xl text-cream-50 tracking-wider drop-shadow-sm mb-1 group-hover:scale-105 transition-transform">
                    CLICK ME :)
                  </span>
                  <motion.div
                    animate={{ rotate: [-2, 2, -2] }}
                    transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
                  >
                    <GinghamBowSVG color="kraft" className="w-28 sm:w-36 h-auto drop-shadow-lg" />
                  </motion.div>
                  <span className="mt-4 inline-flex items-center gap-1.5 px-5 py-2 rounded-full bg-cream-50 text-cocoa-900 font-note text-lg shadow-paper group-hover:bg-peach-100 transition-colors">
                    Mujhe kholo!
                  </span>
                </div>
              </motion.button>
            ) : (
              /* ---- OPENED LETTER ON LINED PAPER (Reference Panel 4) ---- */
              <motion.div
                key="open-letter"
                initial={{ opacity: 0, y: 40, scale: 0.94 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 24, scale: 0.95 }}
                transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                className="relative w-full max-w-2xl"
              >
                {/* Adorable Cottagecore Charms flanking the letter (Reference Panel 4!) */}
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.35 }}
                  className="hidden md:block absolute -left-24 bottom-20 z-20 pointer-events-none animate-float-gentle"
                >
                  <CottageGooseSVG className="w-28 h-32 drop-shadow-md" />
                </motion.div>
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.45 }}
                  className="hidden md:block absolute -right-24 bottom-24 z-20 pointer-events-none"
                >
                  <MatchaCupSVG className="w-24 h-24 drop-shadow-md" />
                </motion.div>

                {/* Lined Cream Notebook Sheet */}
                <div className="relative bg-lined-paper rounded-t-2xl rounded-b-lg shadow-[0_22px_50px_-14px_rgba(61,42,30,0.3)] border border-cream-300 px-4 sm:px-14 pt-9 pb-12 sm:pt-10 sm:pb-14 paper-texture z-10">
                  {/* Top washi tape */}
                  <div className="washi-tape washi-peach w-24 sm:w-28 absolute -top-3 left-1/2 -translate-x-1/2 -rotate-1" />

                  {/* Little corner flowers */}
                  <ScrapbookSticker type="flower" className="w-7 h-7 sm:w-8 sm:h-8 absolute top-4 right-4 sm:top-5 sm:right-5 opacity-90" />

                  <p className="font-note text-xs sm:text-base text-sage-600 mb-2 pl-4 sm:pl-6">
                    {BIRTHDAY_LETTER.dateLabel}
                  </p>

                  <h3 className="font-hand text-[28px] sm:text-4xl font-bold text-cocoa-900 mb-4 sm:mb-5 pl-4 sm:pl-6 leading-tight">
                    {BIRTHDAY_LETTER.greeting}
                  </h3>

                  <div className="space-y-4 font-hand text-[20px] sm:text-[25px] leading-[1.42] sm:leading-[1.45] text-cocoa-800 pl-4 sm:pl-6">
                    {BIRTHDAY_LETTER.paragraphs.map((para, i) => (
                      <motion.p
                        key={i}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.15 + i * 0.1, duration: 0.5 }}
                      >
                        {para}
                      </motion.p>
                    ))}
                  </div>

                  <div className="mt-8 pl-4 sm:pl-6">
                    <p className="font-hand text-2xl sm:text-3xl text-cocoa-700">
                      {BIRTHDAY_LETTER.closing}
                    </p>
                    <p className="font-serif italic text-2xl sm:text-3xl font-semibold text-kraft-600 mt-1 flex items-center gap-2">
                      {BIRTHDAY_LETTER.signature}
                      <Heart className="w-5 h-5 text-peach-400 fill-peach-300 inline" />
                    </p>
                    <p className="font-note text-base text-sage-600 mt-5 pt-3 border-t border-dashed border-sage-300">
                      {BIRTHDAY_LETTER.postscript}
                    </p>
                  </div>
                </div>

                {/* Unfolded Kraft Envelope Base Pouch with Bow (Reference Panel 4) */}
                <div className="relative -mt-6 bg-kraft-600 rounded-b-2xl h-24 sm:h-28 shadow-polaroid z-20 flex flex-col items-center justify-center overflow-visible">
                  <svg
                    viewBox="0 0 600 90"
                    className="absolute inset-x-0 top-0 w-full h-full opacity-55"
                    preserveAspectRatio="none"
                    aria-hidden="true"
                  >
                    <polygon points="0,0 300,68 0,90" fill="#5A361F" />
                    <polygon points="600,0 300,68 600,90" fill="#5A361F" />
                  </svg>
                  <GinghamBowSVG
                    color="kraft"
                    className="w-24 sm:w-28 h-auto -mt-12 relative z-10 drop-shadow-md"
                  />
                  <button
                    type="button"
                    onClick={() => setIsOpen(false)}
                    className="relative z-10 mt-1 inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-cream-50/95 text-cocoa-900 font-note text-sm shadow-sm hover:bg-peach-100 transition-colors"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    Wapas envelope mein rakho
                  </button>
                </div>

                {/* Mobile Goose & Matcha below envelope */}
                <div className="flex md:hidden items-end justify-center gap-8 mt-5">
                  <CottageGooseSVG className="w-20 h-24" />
                  <MatchaCupSVG className="w-20 h-20" />
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};
