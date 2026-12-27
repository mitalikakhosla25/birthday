import React, { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Camera, ChevronLeft, ChevronRight, Maximize2, MapPin, Calendar } from 'lucide-react';
import { PhotoCategory, SCRAPBOOK_PHOTOS } from '../data/scrapbookData';
import { ScrapbookSticker } from './ScrapbookArt';

interface FavouriteGallerySectionProps {
  onOpenLightbox: (globalIndex: number) => void;
}

const FILTERS: Array<{ id: PhotoCategory; label: string }> = [
  { id: 'all', label: 'All Moments' },
  { id: 'childhood', label: 'Little Piyuuu' },
  { id: 'adventures', label: 'Adventures' },
  { id: 'together', label: 'Us Together' },
];

export const FavouriteGallerySection: React.FC<FavouriteGallerySectionProps> = ({
  onOpenLightbox,
}) => {
  const [category, setCategory] = useState<PhotoCategory>('all');
  const [selectedId, setSelectedId] = useState<string>(SCRAPBOOK_PHOTOS[0].id);

  const filteredPhotos = useMemo(() => {
    if (category === 'all') return SCRAPBOOK_PHOTOS;
    return SCRAPBOOK_PHOTOS.filter((p) => p.category === category);
  }, [category]);

  const activePhotoIndexInFiltered = Math.max(
    0,
    filteredPhotos.findIndex((p) => p.id === selectedId)
  );
  const activePhoto = filteredPhotos[activePhotoIndexInFiltered] ?? SCRAPBOOK_PHOTOS[0];

  const handleCategoryChange = (cat: PhotoCategory) => {
    setCategory(cat);
    const list =
      cat === 'all' ? SCRAPBOOK_PHOTOS : SCRAPBOOK_PHOTOS.filter((p) => p.category === cat);
    if (list.length > 0 && !list.some((p) => p.id === selectedId)) {
      setSelectedId(list[0].id);
    }
  };

  const step = (dir: number) => {
    const nextIdx =
      (activePhotoIndexInFiltered + dir + filteredPhotos.length) % filteredPhotos.length;
    setSelectedId(filteredPhotos[nextIdx].id);
  };

  const openCurrentInLightbox = () => {
    const idx = SCRAPBOOK_PHOTOS.findIndex((p) => p.id === activePhoto.id);
    onOpenLightbox(idx >= 0 ? idx : 0);
  };

  return (
    <section
      id="gallery"
      className="relative bg-cream-100 paper-texture py-16 sm:py-24 px-4 sm:px-6 overflow-hidden"
    >
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-10"
        >
          <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-sage-100 border border-sage-300 text-sage-600 font-note text-base">
            <Camera className="w-4 h-4" />
            Section F • Vintage Camera Roll
          </span>
          <h2 className="font-serif text-3xl sm:text-5xl font-bold text-cocoa-900 mt-3">
            Our favourite <span className="italic text-sage-600">memories</span>
          </h2>
          <p className="font-hand text-2xl text-cocoa-700 mt-2">
            Flip through the camera viewfinder or tap any frame along the film roll!
          </p>

          {/* Filter Pills */}
          <div className="mt-6 flex flex-wrap items-center justify-center gap-2">
            {FILTERS.map((f) => (
              <button
                key={f.id}
                type="button"
                onClick={() => handleCategoryChange(f.id)}
                className={`px-4 py-1.5 rounded-full font-note text-base transition-all ${
                  category === f.id
                    ? 'bg-kraft-500 text-cream-50 shadow-sm'
                    : 'bg-cream-50 text-cocoa-800 border border-kraft-200 hover:bg-sage-100'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>
        </motion.div>

        {/* Retro Camera Body Viewfinder (Inspired by Reference Panel 3) */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.65 }}
          className="relative bg-[#3E332C] rounded-[28px] p-4 sm:p-7 shadow-[0_24px_60px_-14px_rgba(45,28,16,0.45)] border-4 border-[#57483F]"
        >
          {/* Decorative camera top plate details */}
          <div className="flex items-center justify-between px-2 pb-3 sm:pb-4 border-b border-cream-200/15 mb-4">
            <div className="flex items-center gap-2.5">
              <span className="w-3 h-3 rounded-full bg-peach-400 shadow-[0_0_8px_rgba(218,143,120,0.8)]" />
              <span className="font-mono text-xs tracking-widest text-cream-200/90 uppercase">
                PIYUUU CAM • 16MM
              </span>
            </div>
            <span className="font-mono text-xs text-butter-300 tracking-wider">
              FRAME {String(activePhotoIndexInFiltered + 1).padStart(2, '0')} /{' '}
              {String(filteredPhotos.length).padStart(2, '0')}
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-center">
            {/* LCD Viewfinder Screen */}
            <div className="md:col-span-8 relative">
              <div className="relative aspect-[4/3] sm:aspect-[16/11] w-full rounded-xl overflow-hidden bg-cocoa-900 border-4 border-[#27201B] shadow-inner">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={activePhoto.id}
                    src={activePhoto.src}
                    alt={activePhoto.title}
                    initial={{ opacity: 0.2, scale: 1.03 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0.2 }}
                    transition={{ duration: 0.35 }}
                    onClick={openCurrentInLightbox}
                    className="w-full h-full object-contain bg-[#2A221D] cursor-zoom-in"
                  />
                </AnimatePresence>

                {/* Viewfinder corner reticles */}
                <span className="absolute top-3 left-3 w-5 h-5 border-t-2 border-l-2 border-cream-100/60 pointer-events-none" />
                <span className="absolute top-3 right-3 w-5 h-5 border-t-2 border-r-2 border-cream-100/60 pointer-events-none" />
                <span className="absolute bottom-3 left-3 w-5 h-5 border-b-2 border-l-2 border-cream-100/60 pointer-events-none" />
                <span className="absolute bottom-3 right-3 w-5 h-5 border-b-2 border-r-2 border-cream-100/60 pointer-events-none" />

                {/* Vintage date stamp */}
                <span className="absolute bottom-3 left-5 font-mono text-[11px] sm:text-xs text-butter-300 drop-shadow-[0_1px_2px_rgba(0,0,0,0.95)] tracking-widest pointer-events-none">
                  ’26 • {activePhoto.date.toUpperCase()}
                </span>

                {/* Expand button */}
                <button
                  type="button"
                  onClick={openCurrentInLightbox}
                  aria-label="Open full screen"
                  className="absolute top-3 right-3 p-2 rounded-lg bg-cocoa-900/65 text-cream-50 hover:bg-cocoa-900 transition-colors"
                >
                  <Maximize2 className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Right Camera Control Dial & Caption Card */}
            <div className="md:col-span-4 flex flex-col justify-between gap-4">
              <div className="rounded-xl bg-cream-50 p-4 sm:p-5 shadow-paper relative">
                <ScrapbookSticker
                  type="star"
                  className="w-7 h-7 absolute -top-3 -right-3 pointer-events-none"
                />
                <div className="flex flex-wrap items-center gap-2 text-[11px] font-body font-semibold text-sage-600 mb-1">
                  <span className="inline-flex items-center gap-1">
                    <Calendar className="w-3 h-3" />
                    {activePhoto.date}
                  </span>
                  {activePhoto.location && (
                    <span className="inline-flex items-center gap-1 text-peach-500">
                      <MapPin className="w-3 h-3" />
                      {activePhoto.location}
                    </span>
                  )}
                </div>
                <h3 className="font-serif text-xl font-bold text-cocoa-900 leading-snug">
                  {activePhoto.title}
                </h3>
                <p className="font-hand text-xl text-cocoa-700 leading-snug mt-1.5">
                  {activePhoto.caption}
                </p>
              </div>

              {/* Camera Shutter / Prev-Next Controls */}
              <div className="flex items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={() => step(-1)}
                  aria-label="Previous memory"
                  className="p-3 min-w-[44px] min-h-[44px] flex items-center justify-center rounded-full bg-cream-200/20 text-cream-50 border border-cream-200/30 hover:bg-cream-200/35 active:scale-95 transition-all"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  type="button"
                  onClick={openCurrentInLightbox}
                  className="px-5 py-2.5 min-h-[44px] rounded-full bg-peach-300 text-cocoa-900 font-note text-lg shadow-sm hover:bg-peach-200 active:scale-95 transition-all"
                >
                  View full photo
                </button>
                <button
                  type="button"
                  onClick={() => step(1)}
                  aria-label="Next memory"
                  className="p-3 min-w-[44px] min-h-[44px] flex items-center justify-center rounded-full bg-cream-200/20 text-cream-50 border border-cream-200/30 hover:bg-cream-200/35 active:scale-95 transition-all"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>

          {/* Horizontal Scrollable 35mm Film Roll */}
          <div className="mt-6 bg-[#241D18] rounded-xl p-2.5 sm:p-3 overflow-x-auto no-scrollbar">
            <div className="flex items-center gap-2.5 min-w-max">
              {filteredPhotos.map((photo) => {
                const isSelected = photo.id === activePhoto.id;
                return (
                  <button
                    key={photo.id}
                    type="button"
                    onClick={() => setSelectedId(photo.id)}
                    className={`relative rounded-md p-1 transition-all focus:outline-none ${
                      isSelected
                        ? 'bg-butter-300 scale-105 shadow-md'
                        : 'bg-[#352B24] opacity-75 hover:opacity-100'
                    }`}
                  >
                    <div className="flex justify-between gap-2 px-1 pb-1">
                      <span className="w-2 h-1.5 rounded-[1px] bg-cream-200/80" />
                      <span className="w-2 h-1.5 rounded-[1px] bg-cream-200/80" />
                      <span className="w-2 h-1.5 rounded-[1px] bg-cream-200/80" />
                    </div>
                    <img
                      src={photo.src}
                      alt={photo.title}
                      loading="lazy"
                      className="w-20 h-16 sm:w-24 sm:h-16 object-cover object-top rounded-[2px]"
                    />
                    <div className="flex justify-between gap-2 px-1 pt-1">
                      <span className="w-2 h-1.5 rounded-[1px] bg-cream-200/80" />
                      <span className="w-2 h-1.5 rounded-[1px] bg-cream-200/80" />
                      <span className="w-2 h-1.5 rounded-[1px] bg-cream-200/80" />
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
