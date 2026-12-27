import React from 'react';
import { motion } from 'framer-motion';
import { Heart, Sparkles } from 'lucide-react';
import { BIRTHDAY_CONFIG, SCRAPBOOK_PHOTOS } from '../data/scrapbookData';
import {
  BirthdayCakeSVG,
  BotanicalCornerVine,
  GinghamBowSVG,
  MiniEnvelopeSVG,
  ScrapbookSticker,
  VintageCameraSVG,
  VintageCassetteSVG,
} from './ScrapbookArt';

interface HeroSectionProps {
  onOpenPhoto: (index: number) => void;
  onJumpToMusic: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onOpenPhoto, onJumpToMusic }) => {
  const heroPhotoIndex = SCRAPBOOK_PHOTOS.findIndex((p) => p.id === 'baby-birthday');
  const heroPhoto = SCRAPBOOK_PHOTOS[heroPhotoIndex >= 0 ? heroPhotoIndex : 0];

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section
      id="top"
      className="relative bg-gingham-sage pt-8 sm:pt-24 pb-12 sm:pb-24 px-3.5 sm:px-6 overflow-hidden"
    >
      {/* Subtle corner vines */}
      <BotanicalCornerVine className="absolute top-0 left-0 w-24 sm:w-52 opacity-75 pointer-events-none" />
      <BotanicalCornerVine className="absolute top-0 right-0 w-24 sm:w-52 -scale-x-100 opacity-75 pointer-events-none" />

      <div className="max-w-5xl mx-auto relative z-10">
        {/* Main Parchment Scrapbook Card */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          className="relative bg-dot-grid rounded-[24px] sm:rounded-[28px] paper-texture stitch-border-dark shadow-polaroid px-5 py-8 sm:px-12 sm:py-14 border border-cream-300"
        >
          {/* Washi tape corners */}
          <div className="washi-tape washi-sage w-28 absolute -top-3 left-6 sm:left-12 -rotate-6" />
          <div className="washi-tape washi-peach w-28 absolute -top-3 right-6 sm:right-12 rotate-6" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            {/* Left Copy + Cake */}
            <div className="lg:col-span-7 text-center lg:text-left">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-sage-100 border border-sage-300 text-sage-600 font-note text-base mb-5 shadow-sm">
                <Sparkles className="w-4 h-4 text-butter-400 fill-butter-300" />
                <span>
                  EST. {BIRTHDAY_CONFIG.birthYear} • {BIRTHDAY_CONFIG.age} YEARS OF MAGIC
                </span>
              </div>

              <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold text-cocoa-900 leading-[1.12] tracking-tight">
                Happy{' '}
                <span className="italic text-peach-500 font-semibold">
                  {BIRTHDAY_CONFIG.age}th
                </span>{' '}
                Birthday,
                <br />
                <span className="relative inline-block mt-1">
                  {BIRTHDAY_CONFIG.sisterName}!
                  <span
                    className="absolute -bottom-1 left-0 right-0 h-3 bg-butter-200/70 -z-10 rounded-full -rotate-1"
                    aria-hidden="true"
                  />
                </span>
              </h1>

              <p className="font-hand text-2xl sm:text-3xl text-kraft-600 mt-4 leading-snug">
                To my sunshine, my giggle partner & my forever little sister ♡
              </p>

              <p className="font-body text-sm sm:text-base text-cocoa-700 mt-4 max-w-xl mx-auto lg:mx-0 leading-relaxed">
                {BIRTHDAY_CONFIG.heroSubtitle}
              </p>

              <div className="mt-7 flex flex-wrap items-center justify-center lg:justify-start gap-3">
                <button
                  type="button"
                  onClick={() => scrollToSection('memories')}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-kraft-500 text-cream-50 font-note text-lg shadow-paper hover:bg-kraft-600 transition-all hover:-translate-y-0.5"
                >
                  <Heart className="w-4 h-4 fill-peach-200 text-peach-200" />
                  Explore our memories
                </button>
                <button
                  type="button"
                  onClick={() => scrollToSection('letter')}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-cream-50 text-cocoa-800 border-2 border-sage-300 font-note text-lg hover:bg-sage-100 transition-all hover:-translate-y-0.5"
                >
                  Read your letter
                </button>
              </div>
            </div>

            {/* Right Featured Polaroid + Cute Birthday Cake */}
            <div className="lg:col-span-5 flex flex-col items-center relative">
              {/* Featured Sisters Polaroid */}
              <motion.button
                type="button"
                onClick={() => onOpenPhoto(heroPhotoIndex >= 0 ? heroPhotoIndex : 0)}
                whileHover={{ rotate: 0, scale: 1.03, y: -4 }}
                transition={{ type: 'spring', stiffness: 220, damping: 18 }}
                className="relative bg-cream-50 p-3 pb-5 rounded-md shadow-polaroid rotate-2 max-w-[270px] sm:max-w-[295px] w-full cursor-pointer group focus:outline-none focus-visible:ring-4 focus-visible:ring-peach-300"
              >
                <div className="washi-tape washi-butter w-24 absolute -top-3 left-1/2 -translate-x-1/2 -rotate-2 z-10" />
                <GinghamBowSVG
                  color="peach"
                  className="w-16 h-10 absolute -top-6 -right-5 rotate-12 z-20 pointer-events-none"
                />
                <div className="aspect-[4/5] w-full overflow-hidden rounded-[2px] bg-cream-200">
                  <img
                    src={heroPhoto.src}
                    alt="You will forever be my baby"
                    className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <p className="font-hand text-2xl text-cocoa-800 mt-3 text-center leading-tight">
                  You will forever be my baby
                </p>
                <p className="font-note text-xs text-cocoa-700/75 mt-1 text-center">
                  tap to open full photo ♡
                </p>
              </motion.button>

              {/* Little decorative birthday cake tucked at bottom-left corner */}
              <div className="-mt-10 -ml-48 sm:-mt-16 sm:-ml-64 z-20 pointer-events-none animate-float-gentle">
                <BirthdayCakeSVG candlesLit={true} className="w-20 h-20 sm:w-28 sm:h-28 drop-shadow-md" />
              </div>
              <ScrapbookSticker
                type="flower"
                className="w-9 h-9 absolute bottom-6 right-4 sm:right-2 pointer-events-none"
              />
            </div>
          </div>
        </motion.div>

        {/* Reference Panel 2: Warm Brown Plaid "Pick One Of My Gifts For You" Hub */}
        <motion.div
          initial={{ opacity: 0, y: 26 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65 }}
          className="relative mt-10 sm:mt-14 rounded-[24px] bg-plaid-kraft paper-texture stitch-border shadow-polaroid px-6 py-9 sm:px-10 sm:py-11 overflow-hidden"
        >
          {/* Peeking gingham corner accents */}
          <div className="absolute -top-5 -left-5 w-20 h-20 bg-gingham-peach rotate-12 rounded-lg shadow-sm opacity-90 pointer-events-none" />
          <div className="absolute -bottom-5 -right-5 w-20 h-20 bg-gingham-sage-sm -rotate-12 rounded-lg shadow-sm opacity-90 pointer-events-none" />

          {/* Gorgeous painted picnic basket resting at corner */}
          <img
            src="/illustrations/picnic-basket.jpg"
            alt=""
            aria-hidden="true"
            className="hidden md:block absolute -bottom-3 left-3 w-36 h-36 object-contain mix-blend-multiply opacity-95 pointer-events-none select-none"
          />

          <div className="relative z-10 text-center">
            <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-cream-50 drop-shadow-sm">
              Pick one of my gifts for you
            </h2>
            <p className="font-hand text-xl sm:text-2xl text-cream-100/95 mt-1">
              Click any keepsake below to explore a little corner of your scrapbook
            </p>

            <div className="grid grid-cols-3 gap-2.5 sm:gap-8 mt-6 sm:mt-8 max-w-3xl mx-auto md:pl-16">
              {[
                {
                  id: 'memories',
                  label: 'MEMENTOS',
                  sub: 'Our photos & film roll',
                  icon: <VintageCameraSVG className="w-20 h-16 sm:w-32 sm:h-24 mx-auto" />,
                  onClick: () => scrollToSection('memories'),
                },
                {
                  id: 'letter',
                  label: 'MESSAGE',
                  sub: 'Your sealed birthday letter',
                  icon: <MiniEnvelopeSVG className="w-20 h-16 sm:w-32 sm:h-24 mx-auto" />,
                  onClick: () => scrollToSection('letter'),
                },
                {
                  id: 'music',
                  label: 'MUSIC',
                  sub: 'Songs that feel like you',
                  icon: <VintageCassetteSVG className="w-20 h-16 sm:w-32 sm:h-24 mx-auto" />,
                  onClick: onJumpToMusic,
                },
              ].map((item) => (
                <motion.button
                  key={item.id}
                  type="button"
                  onClick={item.onClick}
                  whileHover={{ y: -7, scale: 1.04 }}
                  whileTap={{ scale: 0.96 }}
                  className="group flex flex-col items-center cursor-pointer focus:outline-none focus-visible:ring-4 focus-visible:ring-cream-100/70 rounded-xl sm:rounded-2xl p-2 sm:p-3 bg-cream-50/12 hover:bg-cream-50/20 backdrop-blur-[1px] transition-colors border border-cream-50/25"
                >
                  <div className="transition-transform duration-300 group-hover:-rotate-2">
                    {item.icon}
                  </div>
                  <span className="mt-1.5 sm:mt-2 inline-block px-2 sm:px-3.5 py-0.5 sm:py-1 rounded-full bg-cream-50 text-cocoa-900 font-note text-[11px] sm:text-base tracking-wide sm:tracking-wider shadow-sm whitespace-nowrap">
                    {item.label}
                  </span>
                  <span className="hidden sm:inline mt-1 font-body text-xs text-cream-100/95">
                    {item.sub}
                  </span>
                </motion.button>
              ))}
            </div>

            {/* Mobile picnic basket tucked softly at bottom */}
            <div className="flex justify-center mt-4 md:hidden">
              <img
                src="/illustrations/picnic-basket.jpg"
                alt=""
                aria-hidden="true"
                className="w-24 h-24 object-contain mix-blend-multiply opacity-95 pointer-events-none select-none"
              />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
