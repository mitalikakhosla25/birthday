import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Gift, X, Sparkles, Check } from 'lucide-react';
import { GIFT_SURPRISES, GiftSurprise } from '../data/scrapbookData';
import { VintageGiftBoxSVG } from './ScrapbookArt';

interface GiftBoxesSectionProps {
  onCelebrate: () => void;
}

export const GiftBoxesSection: React.FC<GiftBoxesSectionProps> = ({ onCelebrate }) => {
  const [openedIds, setOpenedIds] = useState<Set<string>>(new Set());
  const [activeGift, setActiveGift] = useState<GiftSurprise | null>(null);

  const handleOpenGift = (gift: GiftSurprise) => {
    const isNew = !openedIds.has(gift.id);
    setOpenedIds((prev) => new Set(prev).add(gift.id));
    if (isNew) {
      onCelebrate();
    }
    window.setTimeout(() => {
      setActiveGift(gift);
    }, isNew ? 340 : 80);
  };

  return (
    <section
      id="gifts"
      className="relative bg-gingham-peach py-16 sm:py-24 px-4 sm:px-6 overflow-hidden"
    >
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-cream-50 border border-peach-200 text-peach-500 font-note text-base shadow-sm">
            <Gift className="w-4 h-4" />
            Section E • Gift Chuno
          </span>
          <h2 className="font-serif text-3xl sm:text-5xl font-bold text-cocoa-900 mt-3">
            Chhote-chhote <span className="italic text-kraft-600">gifts</span> tumhare liye
          </h2>
          <p className="font-hand text-2xl text-cocoa-700 mt-2">
            Chaar gift boxes — vouchers, chhupi hui photo aur Didi ke vaade!
          </p>
        </motion.div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-6">
          {GIFT_SURPRISES.map((gift, i) => {
            const isOpened = openedIds.has(gift.id);
            return (
              <motion.button
                key={gift.id}
                type="button"
                onClick={() => handleOpenGift(gift)}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                whileHover={{ y: -8, scale: 1.03 }}
                whileTap={{ scale: 0.96 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: i * 0.08 }}
                className="group relative rounded-2xl bg-cream-50/92 border-2 border-dashed border-kraft-300 shadow-paper p-3.5 sm:p-5 text-center cursor-pointer paper-texture focus:outline-none focus-visible:ring-4 focus-visible:ring-peach-300"
              >
                {isOpened && (
                  <span className="absolute top-3 right-3 inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-sage-100 text-sage-600 text-[11px] font-semibold">
                    <Check className="w-3 h-3" />
                    Khul gaya
                  </span>
                )}

                <div className="flex justify-center pt-2">
                  <VintageGiftBoxSVG
                    opened={isOpened}
                    ribbonPalette={gift.ribbonColor}
                    className="w-28 h-28 sm:w-36 sm:h-36 drop-shadow-sm transition-transform duration-300 group-hover:scale-105"
                  />
                </div>

                <span className="mt-1 inline-block font-note text-sm uppercase tracking-wider text-sage-600">
                  {gift.tag}
                </span>
                <h3 className="font-serif text-lg font-semibold text-cocoa-900 mt-0.5">
                  {gift.label}
                </h3>
                <p className="font-hand text-xl text-kraft-600 mt-1">
                  {isOpened ? 'phir se dekho ♡' : 'unwrap karo!'}
                </p>
              </motion.button>
            );
          })}
        </div>
      </div>

      {/* Surprise Reveal Modal */}
      <AnimatePresence>
        {activeGift && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveGift(null)}
            className="fixed inset-0 z-50 bg-cocoa-900/65 backdrop-blur-sm flex items-center justify-center p-4"
            role="dialog"
            aria-modal="true"
            aria-label={activeGift.title}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.85, y: 20, rotate: -2 }}
              animate={{ opacity: 1, scale: 1, y: 0, rotate: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 12 }}
              transition={{ type: 'spring', stiffness: 220, damping: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-md max-h-[88dvh] overflow-y-auto rounded-3xl bg-cream-50 paper-texture stitch-border-dark shadow-[0_30px_70px_rgba(0,0,0,0.38)] p-5 sm:p-8 text-center border border-cream-300"
            >
              <button
                type="button"
                onClick={() => setActiveGift(null)}
                aria-label="Close surprise"
                className="absolute top-4 right-4 p-2 rounded-full bg-cream-200 text-cocoa-800 hover:bg-peach-200 transition-colors"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-butter-200/80 text-kraft-700 font-note text-sm mb-3">
                <Sparkles className="w-3.5 h-3.5" />
                {activeGift.tag}
              </div>

              <div className="text-4xl mb-2" aria-hidden="true">
                {activeGift.emoji}
              </div>

              <h3 className="font-serif text-2xl sm:text-3xl font-bold text-cocoa-900 leading-tight">
                {activeGift.title}
              </h3>

              {activeGift.imageSrc && (
                <div className="mt-4 bg-cream-50 p-2 pb-4 rounded shadow-paper -rotate-1 max-w-[210px] mx-auto border border-cream-300">
                  <img
                    src={activeGift.imageSrc}
                    alt={activeGift.title}
                    className="w-full aspect-[3/4] object-cover rounded-[2px]"
                  />
                </div>
              )}

              <p className="font-body text-sm sm:text-base text-cocoa-700 mt-4 leading-relaxed">
                {activeGift.message}
              </p>

              {activeGift.voucherCode && (
                <div className="mt-5 px-4 py-2.5 rounded-xl bg-sage-100 border-2 border-dashed border-sage-400">
                  <p className="text-[11px] font-body uppercase tracking-widest text-sage-600 font-semibold">
                    Redeem Code
                  </p>
                  <p className="font-mono text-base font-bold text-cocoa-900 tracking-wider mt-0.5">
                    {activeGift.voucherCode}
                  </p>
                </div>
              )}

              <button
                type="button"
                onClick={() => setActiveGift(null)}
                className="mt-6 px-6 py-2.5 rounded-full bg-kraft-500 text-cream-50 font-note text-lg hover:bg-kraft-600 transition-colors shadow-sm"
              >
                Ye gift sambhal ke rakho ♡
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
