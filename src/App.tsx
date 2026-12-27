import React, { useState, useCallback } from 'react';
import { AnimatePresence, MotionConfig } from 'framer-motion';
import { Heart, Mail, Camera, Gift, Sparkles } from 'lucide-react';
import { BIRTHDAY_CONFIG, SCRAPBOOK_PHOTOS } from './data/scrapbookData';
import { OpeningSurprise } from './components/OpeningSurprise';
import { AmbientEffects } from './components/AmbientEffects';
import { ConfettiBurst } from './components/ConfettiBurst';
import { HeroSection } from './components/HeroSection';
import { MemoriesSection } from './components/MemoriesSection';
import { LetterSection } from './components/LetterSection';
import { SixteenThingsSection } from './components/SixteenThingsSection';
import { GiftBoxesSection } from './components/GiftBoxesSection';
import { FavouriteGallerySection } from './components/FavouriteGallerySection';
import { MusicShowcaseSection } from './components/MusicShowcaseSection';
import { FinalSection } from './components/FinalSection';
import { PhotoLightbox } from './components/PhotoLightbox';
import { FloatingMusicPlayer, useBirthdayAudio } from './components/FloatingMusicPlayer';

const NAV_ITEMS = [
  { id: 'memories', label: 'Yaadein', icon: Camera },
  { id: 'letter', label: 'Letter', icon: Mail },
  { id: 'sixteen-things', label: '16 Baatein', icon: Heart },
  { id: 'gifts', label: 'Gifts', icon: Gift },
  { id: 'wish', label: 'Wish', icon: Sparkles },
];

export function App() {
  const [showOpening, setShowOpening] = useState(true);
  const [confettiKey, setConfettiKey] = useState(0);
  const [confettiWithBalloons, setConfettiWithBalloons] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const audio = useBirthdayAudio();

  const triggerBurst = useCallback((withBalloons = false) => {
    setConfettiWithBalloons(withBalloons);
    setConfettiKey((k) => k + 1);
  }, []);

  const handleOpeningComplete = useCallback(() => {
    setShowOpening(false);
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  const handleReplayOpening = useCallback(() => {
    setShowOpening(true);
  }, []);

  const handleJumpToMusic = useCallback(() => {
    const el = document.getElementById('music');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    if (!audio.isPlaying) {
      audio.togglePlay();
    }
  }, [audio]);

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-cream-100 text-cocoa-900">
        {/* Global celebratory confetti & balloons */}
        <ConfettiBurst
          triggerKey={confettiKey}
          withBalloons={confettiWithBalloons}
          count={confettiWithBalloons ? 58 : 38}
        />

        {/* Opening Surprise Gift Box Experience */}
        <AnimatePresence>
          {showOpening && (
            <OpeningSurprise
              onTriggerBurst={() => triggerBurst(true)}
              onStartMusic={audio.startMusic}
              isMusicPlaying={audio.isPlaying}
              onComplete={handleOpeningComplete}
            />
          )}
        </AnimatePresence>

        {/* Ambient floating petals, hearts, stars & butterflies */}
        {!showOpening && <AmbientEffects active={true} />}

        {/* Top Floating Pill Navigation (Tablet & Desktop) */}
        {!showOpening && (
          <header className="hidden sm:block fixed top-3 left-1/2 -translate-x-1/2 z-30 max-w-[95vw]">
            <nav
              aria-label="Scrapbook sections"
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-cream-50/92 backdrop-blur-md border border-kraft-200 shadow-paper overflow-x-auto no-scrollbar"
            >
              <a
                href="#top"
                className="font-hand text-xl font-bold text-kraft-600 px-2.5 whitespace-nowrap shrink-0 hover:text-peach-500 transition-colors"
              >
                {BIRTHDAY_CONFIG.sisterName}’s 16th
              </a>
              <span className="h-4 w-px bg-kraft-200 shrink-0" aria-hidden="true" />
              {NAV_ITEMS.map(({ id, label, icon: Icon }) => (
                <a
                  key={id}
                  href={`#${id}`}
                  className="inline-flex items-center gap-1 px-3 py-1 rounded-full font-note text-[15px] text-cocoa-800 hover:bg-sage-100 hover:text-sage-600 transition-colors whitespace-nowrap shrink-0"
                >
                  <Icon className="w-3.5 h-3.5 text-peach-400" />
                  <span>{label}</span>
                </a>
              ))}
            </nav>
          </header>
        )}

        {/* Mobile Thumb-Friendly Bottom Dock Navigation */}
        {!showOpening && (
          <nav
            aria-label="Mobile scrapbook navigation"
            className="sm:hidden fixed bottom-0 inset-x-0 z-30 px-2.5 pt-1 pb-safe pointer-events-none"
          >
            <div className="pointer-events-auto mx-auto max-w-md flex items-center justify-around rounded-2xl bg-cream-50/95 backdrop-blur-md border-2 border-kraft-200 shadow-[0_-6px_26px_-8px_rgba(61,42,30,0.22)] py-1.5 px-1">
              {NAV_ITEMS.map(({ id, label, icon: Icon }) => (
                <a
                  key={id}
                  href={`#${id}`}
                  className="flex flex-col items-center justify-center gap-0.5 min-w-[54px] min-h-[44px] rounded-xl px-1.5 py-1 text-cocoa-800 active:bg-sage-100 active:scale-95 transition-all"
                >
                  <Icon className="w-4 h-4 text-peach-500" />
                  <span className="font-note text-[11px] leading-none tracking-tight whitespace-nowrap">
                    {label === '16 Baatein' ? '16 Notes' : label}
                  </span>
                </a>
              ))}
            </div>
          </nav>
        )}

        {/* Main Scrapbook Content */}
        <main>
          <HeroSection
            onOpenPhoto={(idx) => setLightboxIndex(idx)}
            onJumpToMusic={handleJumpToMusic}
          />
          <MemoriesSection onOpenPhoto={(idx) => setLightboxIndex(idx)} />
          <LetterSection />
          <SixteenThingsSection onCelebrate={() => triggerBurst(false)} />
          <GiftBoxesSection onCelebrate={() => triggerBurst(false)} />
          <FavouriteGallerySection onOpenLightbox={(idx) => setLightboxIndex(idx)} />
          <MusicShowcaseSection
            isPlaying={audio.isPlaying}
            isMuted={audio.isMuted}
            usingCustomAudio={audio.usingCustomAudio}
            onTogglePlay={audio.togglePlay}
            onToggleMute={audio.toggleMute}
          />
          <FinalSection
            onCelebrate={() => triggerBurst(true)}
            onReplayOpening={handleReplayOpening}
          />
        </main>

        {/* Full-screen Polaroid Lightbox */}
        <PhotoLightbox
          photos={SCRAPBOOK_PHOTOS}
          currentIndex={lightboxIndex}
          onClose={() => setLightboxIndex(null)}
          onChangeIndex={(idx) => setLightboxIndex(idx)}
        />

        {/* Floating Music Player Control */}
        {!showOpening && (
          <FloatingMusicPlayer
            isPlaying={audio.isPlaying}
            onTogglePlay={audio.togglePlay}
            isMuted={audio.isMuted}
            onToggleMute={audio.toggleMute}
            usingCustomAudio={audio.usingCustomAudio}
          />
        )}
      </div>
    </MotionConfig>
  );
}

export default App;
