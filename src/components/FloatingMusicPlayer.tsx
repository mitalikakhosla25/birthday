import React, { useCallback, useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Music, Pause, Play, Volume2, VolumeX, X } from 'lucide-react';
import { BIRTHDAY_CONFIG } from '../data/scrapbookData';
import { MusicBoxPlayer } from '../utils/musicBox';

interface FloatingMusicPlayerProps {
  isPlaying: boolean;
  onTogglePlay: () => void;
  isMuted: boolean;
  onToggleMute: () => void;
  usingCustomAudio: boolean;
}

export const useBirthdayAudio = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [usingCustomAudio, setUsingCustomAudio] = useState(false);

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const musicBoxRef = useRef<MusicBoxPlayer | null>(null);
  const userPausedRef = useRef(false);
  const isPlayingRef = useRef(false);
  const usingCustomRef = useRef(false);
  const isMutedRef = useRef(false);

  useEffect(() => {
    isPlayingRef.current = isPlaying;
  }, [isPlaying]);

  useEffect(() => {
    isMutedRef.current = isMuted;
  }, [isMuted]);

  const startMusic = useCallback(async () => {
    if (isPlayingRef.current || userPausedRef.current) return;

    if (usingCustomRef.current && audioRef.current) {
      try {
        audioRef.current.muted = isMutedRef.current;
        await audioRef.current.play();
        isPlayingRef.current = true;
        setIsPlaying(true);
        return;
      } catch {
        // Autoplay blocked or custom MP3 unavailable — fall through to music box
      }
    }

    if (musicBoxRef.current) {
      musicBoxRef.current.setMuted(isMutedRef.current);
      const started = await musicBoxRef.current.start();
      if (started) {
        isPlayingRef.current = true;
        setIsPlaying(true);
      }
    }
  }, []);

  useEffect(() => {
    const audio = new Audio(BIRTHDAY_CONFIG.musicFilePath);
    audio.loop = true;
    audio.volume = 0.55;
    audioRef.current = audio;

    const handleCanPlay = () => {
      usingCustomRef.current = true;
      setUsingCustomAudio(true);
      // If music box was running before custom MP3 finished loading, switch smoothly
      if (isPlayingRef.current && !userPausedRef.current) {
        audio.muted = isMutedRef.current;
        audio
          .play()
          .then(() => musicBoxRef.current?.stop())
          .catch(() => {});
      }
    };
    const handleError = () => {
      usingCustomRef.current = false;
      setUsingCustomAudio(false);
    };

    audio.addEventListener('canplaythrough', handleCanPlay);
    audio.addEventListener('error', handleError);

    musicBoxRef.current = new MusicBoxPlayer();

    // 1. Try playing immediately when the link opens (succeeds on browsers that permit it)
    startMusic();

    // 2. Also unlock & start instantly on the very first touch/click anywhere on the page
    const removeUnlockListeners = () => {
      window.removeEventListener('pointerdown', unlockOnFirstGesture);
      window.removeEventListener('touchstart', unlockOnFirstGesture);
      window.removeEventListener('click', unlockOnFirstGesture);
      window.removeEventListener('keydown', unlockOnFirstGesture);
    };

    const unlockOnFirstGesture = () => {
      if (isPlayingRef.current || userPausedRef.current) {
        removeUnlockListeners();
        return;
      }
      void startMusic().then(() => {
        if (isPlayingRef.current || userPausedRef.current) {
          removeUnlockListeners();
        }
      });
    };

    window.addEventListener('pointerdown', unlockOnFirstGesture, { passive: true });
    window.addEventListener('touchstart', unlockOnFirstGesture, { passive: true });
    window.addEventListener('click', unlockOnFirstGesture, { passive: true });
    window.addEventListener('keydown', unlockOnFirstGesture, { passive: true });

    return () => {
      removeUnlockListeners();
      audio.pause();
      audio.removeEventListener('canplaythrough', handleCanPlay);
      audio.removeEventListener('error', handleError);
      musicBoxRef.current?.dispose();
    };
  }, [startMusic]);

  const togglePlay = useCallback(async () => {
    if (isPlayingRef.current) {
      userPausedRef.current = true;
      audioRef.current?.pause();
      musicBoxRef.current?.stop();
      isPlayingRef.current = false;
      setIsPlaying(false);
      return;
    }

    userPausedRef.current = false;
    await startMusic();
  }, [startMusic]);

  const toggleMute = useCallback(() => {
    const next = !isMutedRef.current;
    isMutedRef.current = next;
    setIsMuted(next);
    if (audioRef.current) audioRef.current.muted = next;
    musicBoxRef.current?.setMuted(next);
  }, []);

  return { isPlaying, isMuted, usingCustomAudio, startMusic, togglePlay, toggleMute };
};

export const FloatingMusicPlayer: React.FC<FloatingMusicPlayerProps> = ({
  isPlaying,
  onTogglePlay,
  isMuted,
  onToggleMute,
  usingCustomAudio,
}) => {
  const [expanded, setExpanded] = useState(false);

  return (
    <div
      className="fixed right-3 sm:right-6 bottom-[4.75rem] sm:bottom-6 z-30 flex flex-col items-end gap-2.5"
      style={{ marginBottom: 'env(safe-area-inset-bottom)' }}
    >
      <AnimatePresence>
        {expanded && (
          <motion.div
            initial={{ opacity: 0, y: 12, scale: 0.92 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.92 }}
            transition={{ duration: 0.25 }}
            className="w-64 rounded-2xl bg-cream-50/95 backdrop-blur-md border-2 border-sage-300 shadow-polaroid p-4 paper-texture"
          >
            <div className="flex items-start justify-between gap-2 mb-2">
              <div className="min-w-0">
                <p className="font-hand text-base text-sage-600 leading-none mb-0.5">
                  Abhi chal raha hai
                </p>
                <p className="font-serif text-sm font-semibold text-cocoa-900 truncate">
                  {BIRTHDAY_CONFIG.featuredSong.title}
                </p>
                <p className="font-body text-[11px] text-cocoa-700/80 truncate">
                  {usingCustomAudio ? 'Custom song loaded' : 'Sweet music box'}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setExpanded(false)}
                aria-label="Close music panel"
                className="p-1 rounded-full text-cocoa-700 hover:bg-sage-100"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="flex items-center gap-3 mt-3">
              {/* Mini Spinning Vinyl */}
              <div
                className={`w-11 h-11 rounded-full bg-cocoa-900 flex items-center justify-center shrink-0 shadow-inner border border-cocoa-700 ${
                  isPlaying && !isMuted ? 'animate-vinyl-spin' : 'animate-vinyl-paused'
                }`}
              >
                <div className="w-4 h-4 rounded-full bg-peach-300 border-2 border-cream-50" />
              </div>

              <div className="flex items-center gap-2 flex-1">
                <button
                  type="button"
                  onClick={onTogglePlay}
                  className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-full bg-sage-500 text-cream-50 font-note text-base hover:bg-sage-600 transition-colors"
                >
                  {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                  {isPlaying ? 'Pause' : 'Play'}
                </button>
                <button
                  type="button"
                  onClick={onToggleMute}
                  aria-label={isMuted ? 'Unmute music' : 'Mute music'}
                  className="p-2 rounded-full bg-cream-200 text-cocoa-800 hover:bg-peach-200 transition-colors"
                >
                  {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Cute Floating Trigger Pill */}
      <motion.button
        type="button"
        onClick={() => setExpanded((prev) => !prev)}
        whileHover={{ scale: 1.06 }}
        whileTap={{ scale: 0.94 }}
        aria-label="Toggle birthday music player"
        className="flex items-center gap-2 px-3.5 py-2.5 rounded-full bg-cream-50/95 backdrop-blur-md border-2 border-kraft-300 shadow-polaroid text-cocoa-900 hover:border-sage-400 transition-colors"
      >
        <span
          className={`flex items-center justify-center w-8 h-8 rounded-full bg-kraft-500 text-cream-50 ${
            isPlaying && !isMuted ? 'animate-vinyl-spin' : ''
          }`}
        >
          <Music className="w-4 h-4" />
        </span>
        <span className="font-note text-base hidden sm:inline pr-1">
          {isPlaying ? 'Baj raha hai…' : 'Gaana chalao'}
        </span>
        {/* Subtle soundwave bars when playing */}
        {isPlaying && !isMuted && (
          <span className="flex items-end gap-0.5 h-3.5 pr-0.5" aria-hidden="true">
            {[0, 1, 2].map((bar) => (
              <motion.span
                key={bar}
                className="w-0.5 rounded-full bg-sage-500"
                animate={{ height: ['35%', '100%', '45%'] }}
                transition={{
                  duration: 0.75,
                  delay: bar * 0.16,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
              />
            ))}
          </span>
        )}
      </motion.button>
    </div>
  );
};
