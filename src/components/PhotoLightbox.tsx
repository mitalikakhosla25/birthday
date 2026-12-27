import React, { useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, X, MapPin, Calendar } from 'lucide-react';
import { ScrapbookPhoto } from '../data/scrapbookData';

interface PhotoLightboxProps {
  photos: ScrapbookPhoto[];
  currentIndex: number | null;
  onClose: () => void;
  onChangeIndex: (index: number) => void;
}

export const PhotoLightbox: React.FC<PhotoLightboxProps> = ({
  photos,
  currentIndex,
  onClose,
  onChangeIndex,
}) => {
  const photo = currentIndex !== null ? photos[currentIndex] : null;
  const touchStartX = useRef<number | null>(null);

  useEffect(() => {
    if (currentIndex === null) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') onChangeIndex((currentIndex + 1) % photos.length);
      if (e.key === 'ArrowLeft') onChangeIndex((currentIndex - 1 + photos.length) % photos.length);
    };
    window.addEventListener('keydown', handleKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleKey);
      document.body.style.overflow = '';
    };
  }, [currentIndex, photos.length, onClose, onChangeIndex]);

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null || currentIndex === null) return;
    const delta = e.changedTouches[0].clientX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(delta) > 48) {
      if (delta < 0) {
        onChangeIndex((currentIndex + 1) % photos.length);
      } else {
        onChangeIndex((currentIndex - 1 + photos.length) % photos.length);
      }
    }
  };

  return (
    <AnimatePresence>
      {photo && currentIndex !== null && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          className="fixed inset-0 z-50 bg-cocoa-900/80 backdrop-blur-sm flex flex-col items-center justify-center p-3 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-label={photo.title}
        >
          {/* Close button */}
          <button
            type="button"
            onClick={onClose}
            aria-label="Close gallery"
            className="absolute top-3.5 right-3.5 sm:top-6 sm:right-6 p-2.5 min-w-[44px] min-h-[44px] flex items-center justify-center rounded-full bg-cream-50/95 text-cocoa-900 shadow-paper hover:bg-peach-200 transition-colors z-10"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Desktop side arrows */}
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onChangeIndex((currentIndex - 1 + photos.length) % photos.length);
            }}
            aria-label="Previous photograph"
            className="hidden sm:flex absolute left-6 p-3 rounded-full bg-cream-50/90 text-cocoa-900 shadow-paper hover:bg-sage-100 transition-colors z-10"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onChangeIndex((currentIndex + 1) % photos.length);
            }}
            aria-label="Next photograph"
            className="hidden sm:flex absolute right-6 p-3 rounded-full bg-cream-50/90 text-cocoa-900 shadow-paper hover:bg-sage-100 transition-colors z-10"
          >
            <ChevronRight className="w-6 h-6" />
          </button>

          {/* Polaroid Frame */}
          <motion.div
            key={photo.id}
            initial={{ opacity: 0, scale: 0.92, rotate: -1.5 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            exit={{ opacity: 0, scale: 0.94 }}
            transition={{ type: 'spring', stiffness: 220, damping: 22 }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-xl bg-cream-50 p-3 pb-4 sm:p-5 sm:pb-7 rounded-lg shadow-[0_30px_70px_rgba(0,0,0,0.45)] max-h-[78dvh] sm:max-h-[90dvh] flex flex-col"
          >
            {/* Washi tape top */}
            <div className={`washi-tape washi-${photo.tapeStyle} w-24 sm:w-28 -top-3 left-1/2 -translate-x-1/2 absolute z-10`} />

            <div className="relative overflow-hidden rounded-sm bg-cream-200 flex items-center justify-center max-h-[52dvh] sm:max-h-[60dvh]">
              <img
                src={photo.src}
                alt={photo.title}
                className="w-full h-full max-h-[52dvh] sm:max-h-[60dvh] object-contain"
              />
            </div>

            <div className="pt-3 sm:pt-4 px-1 text-center">
              <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 text-[11px] sm:text-xs font-body text-cocoa-700/80 mb-1">
                <span className="inline-flex items-center gap-1">
                  <Calendar className="w-3.5 h-3.5 text-sage-600" />
                  {photo.date}
                </span>
                {photo.location && (
                  <span className="inline-flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-peach-500" />
                    {photo.location}
                  </span>
                )}
                <span className="px-2 py-0.5 rounded-full bg-sage-100 text-sage-600 font-semibold">
                  {currentIndex + 1} / {photos.length}
                </span>
              </div>

              <h3 className="font-serif text-lg sm:text-2xl font-semibold text-cocoa-900">
                {photo.title}
              </h3>
              <p className="font-hand text-xl sm:text-2xl text-cocoa-700 mt-0.5 leading-snug">
                {photo.caption}
              </p>
            </div>
          </motion.div>

          {/* Mobile thumb-friendly navigation bar below Polaroid */}
          <div
            onClick={(e) => e.stopPropagation()}
            className="flex sm:hidden items-center justify-center gap-4 mt-4 z-10"
          >
            <button
              type="button"
              onClick={() => onChangeIndex((currentIndex - 1 + photos.length) % photos.length)}
              aria-label="Previous photograph"
              className="flex items-center gap-1 px-4 py-2.5 min-h-[44px] rounded-full bg-cream-50/95 text-cocoa-900 font-note text-base shadow-paper active:scale-95"
            >
              <ChevronLeft className="w-4 h-4" />
              Prev
            </button>
            <span className="font-hand text-lg text-cream-100/90">swipe photos</span>
            <button
              type="button"
              onClick={() => onChangeIndex((currentIndex + 1) % photos.length)}
              aria-label="Next photograph"
              className="flex items-center gap-1 px-4 py-2.5 min-h-[44px] rounded-full bg-cream-50/95 text-cocoa-900 font-note text-base shadow-paper active:scale-95"
            >
              Next
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
