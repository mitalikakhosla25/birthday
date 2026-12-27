import React from 'react';
import { motion } from 'framer-motion';
import { Disc3, Pause, Play, Volume2, VolumeX, Music } from 'lucide-react';
import { BIRTHDAY_CONFIG, DEDICATED_TRACKS } from '../data/scrapbookData';
import { VinylTurntableSVG } from './ScrapbookArt';

interface MusicShowcaseSectionProps {
  isPlaying: boolean;
  isMuted: boolean;
  usingCustomAudio: boolean;
  onTogglePlay: () => void;
  onToggleMute: () => void;
}

export const MusicShowcaseSection: React.FC<MusicShowcaseSectionProps> = ({
  isPlaying,
  isMuted,
  usingCustomAudio,
  onTogglePlay,
  onToggleMute,
}) => {
  return (
    <section
      id="music"
      className="relative bg-gingham-sage py-16 sm:py-22 px-4 sm:px-6 overflow-hidden"
    >
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65 }}
          className="relative bg-cream-50/95 rounded-[26px] paper-texture stitch-border-dark shadow-polaroid p-6 sm:p-10 border border-cream-300"
        >
          <div className="washi-tape washi-sage w-28 -top-3 left-10 absolute -rotate-3" />

          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
            {/* Left: Speech Bubble + Turntable (Reference Panel 5!) */}
            <div className="md:col-span-6 flex flex-col items-center">
              <div className="relative bg-cream-50 border-2 border-kraft-300 rounded-2xl px-4 py-2 shadow-sm mb-3">
                <p className="font-note text-base sm:text-lg text-cocoa-900 tracking-wide">
                  YE GAANA TUMHARI YAAD DILATA HAI!
                </p>
                <span className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-3.5 h-3.5 bg-cream-50 border-r-2 border-b-2 border-kraft-300 rotate-45" />
              </div>

              <button
                type="button"
                onClick={onTogglePlay}
                aria-label={isPlaying ? 'Pause music' : 'Play music'}
                className="cursor-pointer focus:outline-none focus-visible:ring-4 focus-visible:ring-sage-300 rounded-2xl p-1 transition-transform hover:scale-105"
              >
                <VinylTurntableSVG
                  spinning={isPlaying && !isMuted}
                  className="w-60 sm:w-72 h-auto drop-shadow-md"
                />
              </button>

              <div className="mt-3 flex items-center gap-3">
                <button
                  type="button"
                  onClick={onTogglePlay}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-sage-500 text-cream-50 font-note text-lg shadow-paper hover:bg-sage-600 transition-colors"
                >
                  {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                  {isPlaying ? 'Pause karo' : 'Gaana chalao'}
                </button>
                <button
                  type="button"
                  onClick={onToggleMute}
                  aria-label={isMuted ? 'Unmute audio' : 'Mute audio'}
                  className="p-2.5 rounded-full bg-cream-200 text-cocoa-800 hover:bg-peach-200 transition-colors"
                >
                  {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {/* Right: Song Note & Mini Mixtape Tracklist */}
            <div className="md:col-span-6">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-peach-100 text-peach-500 font-note text-sm">
                <Disc3 className="w-4 h-4" />
                Little Soundtrack
              </span>
              <h3 className="font-serif text-2xl sm:text-3xl font-bold text-cocoa-900 mt-2">
                {BIRTHDAY_CONFIG.featuredSong.title}
              </h3>
              <p className="font-body text-xs text-sage-600 font-semibold mt-0.5">
                {usingCustomAudio
                  ? 'Tumhara custom MP3 chal raha hai'
                  : 'Sweet music box chal raha hai (apna song public/music/song.mp3 mein daalo!)'}
              </p>
              <p className="font-hand text-2xl text-cocoa-700 leading-snug mt-3">
                “{BIRTHDAY_CONFIG.featuredSong.dedication}”
              </p>

              <div className="mt-5 space-y-2.5">
                {DEDICATED_TRACKS.map((track, idx) => (
                  <div
                    key={track.title}
                    className={`flex items-start gap-3 p-3 rounded-xl border ${
                      idx === 0
                        ? 'bg-sage-50 border-sage-300'
                        : 'bg-cream-100/80 border-cream-300'
                    }`}
                  >
                    <span className="w-7 h-7 rounded-full bg-kraft-200 text-cocoa-900 flex items-center justify-center shrink-0 mt-0.5">
                      <Music className="w-3.5 h-3.5" />
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-2">
                        <p className="font-serif text-sm font-semibold text-cocoa-900 truncate">
                          {track.title}
                        </p>
                        <span className="font-mono text-[11px] text-cocoa-700/70 shrink-0">
                          {track.duration}
                        </span>
                      </div>
                      <p className="font-body text-xs text-cocoa-700/80">{track.note}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
