import React from 'react';
import { motion } from 'framer-motion';
import { Camera, Heart } from 'lucide-react';
import { FILM_STRIP_IDS, SCRAPBOOK_PHOTOS } from '../data/scrapbookData';
import { ScrapbookSticker } from './ScrapbookArt';

interface MemoriesSectionProps {
  onOpenPhoto: (index: number) => void;
}

export const MemoriesSection: React.FC<MemoriesSectionProps> = ({ onOpenPhoto }) => {
  const filmPhotos = FILM_STRIP_IDS.map((id) =>
    SCRAPBOOK_PHOTOS.find((p) => p.id === id)
  ).filter((p): p is (typeof SCRAPBOOK_PHOTOS)[number] => Boolean(p));

  const getGlobalIndex = (id: string) => SCRAPBOOK_PHOTOS.findIndex((p) => p.id === id);

  return (
    <section
      id="memories"
      className="relative bg-cream-100 paper-texture py-16 sm:py-24 px-4 sm:px-6 overflow-hidden"
    >
      {/* Top scalloped lace edge */}
      <div className="lace-divider absolute top-0 left-0 right-0 rotate-180 opacity-90" aria-hidden="true" />

      <div className="max-w-6xl mx-auto">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12 sm:mb-16"
        >
          <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-peach-100 border border-peach-200 text-peach-500 font-note text-base">
            <Camera className="w-4 h-4" />
            Section B • Scrapbook Spread
          </span>
          <h2 className="font-serif text-3xl sm:text-5xl font-bold text-cocoa-900 mt-3">
            Humari chhoti <span className="italic text-sage-600">yaadein</span>
          </h2>
          <p className="font-hand text-2xl text-cocoa-700 mt-2 max-w-xl mx-auto">
            Bachpan ki masti, pagal selfies, trips aur woh sab moments jo dil ke bahut kareeb hain.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* 35mm Film Strip: Horizontal Swipeable Roll on Mobile, Vertical Strip on Desktop */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.65 }}
            className="lg:col-span-4 mx-auto w-full lg:max-w-[290px]"
          >
            <div className="relative bg-cocoa-900 rounded-md p-2.5 sm:p-3 shadow-polaroid lg:-rotate-1">
              {/* Top & bottom vintage film text */}
              <div className="flex items-center justify-between text-[10px] tracking-[0.22em] font-mono text-butter-300/80 px-2 pb-2">
                <span>PIYU-400</span>
                <span>EXP 16</span>
              </div>

              <div className="flex flex-row lg:flex-col gap-3 overflow-x-auto lg:overflow-visible no-scrollbar snap-x snap-mandatory pb-1 lg:pb-0">
                {filmPhotos.map((photo, idx) => (
                  <button
                    key={photo.id}
                    type="button"
                    onClick={() => onOpenPhoto(getGlobalIndex(photo.id))}
                    className="group relative flex flex-col lg:flex-row items-stretch gap-1.5 lg:gap-2 bg-cocoa-900 shrink-0 w-[195px] sm:w-[215px] lg:w-auto snap-center focus:outline-none focus-visible:ring-2 focus-visible:ring-butter-300 rounded"
                  >
                    {/* Top Sprockets (mobile) / Left Sprockets (desktop) */}
                    <div className="flex flex-row lg:flex-col justify-between px-1 lg:px-0 lg:py-1 shrink-0">
                      <span className="film-sprocket-sm" />
                      <span className="film-sprocket-sm" />
                      <span className="film-sprocket-sm" />
                    </div>

                    {/* Film Frame */}
                    <div className="flex-1 aspect-[4/3] overflow-hidden rounded-[2px] bg-cream-200 relative">
                      <img
                        src={photo.src}
                        alt={photo.title}
                        loading="lazy"
                        className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                      />
                      <span className="absolute bottom-1 right-1.5 font-mono text-[9px] text-butter-200 drop-shadow-[0_1px_2px_rgba(0,0,0,0.9)]">
                        0{idx + 1}A
                      </span>
                    </div>

                    {/* Bottom Sprockets (mobile) / Right Sprockets (desktop) */}
                    <div className="flex flex-row lg:flex-col justify-between px-1 lg:px-0 lg:py-1 shrink-0">
                      <span className="film-sprocket-sm" />
                      <span className="film-sprocket-sm" />
                      <span className="film-sprocket-sm" />
                    </div>
                  </button>
                ))}
              </div>

              <div className="text-center font-hand text-lg text-cream-200 mt-2 lg:mt-3">
                <span className="lg:hidden">swipe karo &amp; tap karke zoom karo ♡</span>
                <span className="hidden lg:inline">zoom karne ke liye tap karo ♡</span>
              </div>
            </div>

            {/* Little handwritten note pinned beneath the film strip */}
            <div className="relative mt-6 bg-butter-200/75 p-4 rounded-sm shadow-paper rotate-2 border border-butter-300">
              <div className="washi-tape washi-sage w-20 -top-3 left-1/2 -translate-x-1/2 absolute" />
              <p className="font-hand text-xl text-cocoa-900 leading-snug text-center">
                “Har ek photo mein mere dil ka ek chhota sa tukda hai — kitni lucky hoon main ki tum meri behan ho.”
              </p>
            </div>
          </motion.div>

          {/* Right: Slightly Rotated Polaroid Collage Grid */}
          <div className="lg:col-span-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 sm:gap-9">
              {SCRAPBOOK_PHOTOS.map((photo, index) => (
                <motion.button
                  key={photo.id}
                  type="button"
                  onClick={() => onOpenPhoto(index)}
                  initial={{ opacity: 0, y: 26, rotate: photo.rotation }}
                  whileInView={{ opacity: 1, y: 0, rotate: photo.rotation }}
                  whileHover={{
                    rotate: 0,
                    scale: 1.035,
                    y: -6,
                    zIndex: 20,
                  }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{
                    type: 'spring',
                    stiffness: 180,
                    damping: 20,
                    delay: (index % 4) * 0.06,
                  }}
                  className="group relative bg-cream-50 p-2.5 pb-4 sm:p-3.5 sm:pb-6 rounded-sm shadow-polaroid text-left cursor-pointer max-w-[330px] sm:max-w-none mx-auto w-full focus:outline-none focus-visible:ring-4 focus-visible:ring-sage-300"
                >
                  {/* Washi tape */}
                  <div
                    className={`washi-tape washi-${photo.tapeStyle} w-24 absolute -top-3 left-1/2 -translate-x-1/2 z-10`}
                    style={{ transform: `translateX(-50%) rotate(${index % 2 === 0 ? -3 : 3}deg)` }}
                  />

                  {/* Corner sticker */}
                  {photo.sticker && (
                    <ScrapbookSticker
                      type={photo.sticker}
                      className="w-9 h-9 absolute -bottom-3 -right-3 z-20 drop-shadow-sm pointer-events-none transition-transform duration-300 group-hover:scale-110 group-hover:rotate-12"
                    />
                  )}

                  {/* Image */}
                  <div
                    className={`w-full overflow-hidden rounded-[2px] bg-cream-200 ${
                      photo.aspect === 'landscape' ? 'aspect-[4/3]' : 'aspect-[4/5]'
                    }`}
                  >
                    <img
                      src={photo.src}
                      alt={photo.title}
                      loading="lazy"
                      className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>

                  {/* Caption */}
                  <div className="pt-3.5 px-1">
                    <div className="flex items-center justify-between gap-2 text-[11px] font-body font-semibold uppercase tracking-wider text-sage-600">
                      <span>{photo.date}</span>
                      <Heart className="w-3.5 h-3.5 text-peach-400 fill-peach-200" />
                    </div>
                    <h3 className="font-serif text-lg font-semibold text-cocoa-900 mt-0.5 leading-snug">
                      {photo.title}
                    </h3>
                    <p className="font-hand text-xl text-cocoa-700 leading-tight mt-1">
                      {photo.caption}
                    </p>
                  </div>
                </motion.button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
