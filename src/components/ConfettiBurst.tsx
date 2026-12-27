import React, { useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface ConfettiBurstProps {
  triggerKey: number;
  withBalloons?: boolean;
  count?: number;
}

const PALETTE = ['#E8B3A0', '#B8CA9F', '#F0D78C', '#D88C7E', '#FAF2E1', '#9BB17E', '#E3C39E'];

export const ConfettiBurst: React.FC<ConfettiBurstProps> = ({
  triggerKey,
  withBalloons = false,
  count = 46,
}) => {
  const pieces = useMemo(() => {
    if (triggerKey === 0) return [];
    return Array.from({ length: count }, (_, i) => {
      const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.4;
      const dist = 120 + Math.random() * 260;
      return {
        id: `${triggerKey}-${i}`,
        dx: Math.cos(angle) * dist,
        dy: Math.sin(angle) * dist - 80 - Math.random() * 90,
        rotate: Math.random() * 540 - 270,
        color: PALETTE[i % PALETTE.length],
        shape: i % 4 === 0 ? 'circle' : i % 3 === 0 ? 'heart' : 'rect',
        size: 7 + Math.random() * 8,
        duration: 1.4 + Math.random() * 1.1,
        delay: Math.random() * 0.16,
      };
    });
  }, [triggerKey, count]);

  const balloons = useMemo(() => {
    if (!withBalloons || triggerKey === 0) return [];
    return Array.from({ length: 10 }, (_, i) => ({
      id: `bal-${triggerKey}-${i}`,
      left: `${6 + i * 9.5 + (i % 2 === 0 ? -2 : 2)}%`,
      color: PALETTE[i % PALETTE.length],
      delay: i * 0.12,
      duration: 3.4 + (i % 3) * 0.7,
      scale: 0.78 + (i % 3) * 0.16,
    }));
  }, [triggerKey, withBalloons]);

  return (
    <div className="fixed inset-0 pointer-events-none z-50 overflow-hidden" aria-hidden="true">
      <AnimatePresence>
        {pieces.map((p) => (
          <motion.div
            key={p.id}
            initial={{ x: '50vw', y: '50vh', opacity: 1, scale: 0.5, rotate: 0 }}
            animate={{
              x: `calc(50vw + ${p.dx}px)`,
              y: `calc(50vh + ${p.dy}px + 120px)`,
              opacity: 0,
              scale: 1,
              rotate: p.rotate,
            }}
            exit={{ opacity: 0 }}
            transition={{ duration: p.duration, delay: p.delay, ease: [0.16, 1, 0.3, 1] }}
            className="absolute top-0 left-0"
          >
            {p.shape === 'circle' ? (
              <span
                className="block rounded-full"
                style={{ width: p.size, height: p.size, backgroundColor: p.color }}
              />
            ) : p.shape === 'heart' ? (
              <svg width={p.size + 4} height={p.size + 4} viewBox="0 0 24 24" fill={p.color}>
                <path d="M12 20 C6 15 3 11.5 4.8 8 C6.4 5 10 5.5 12 8.5 C14 5.5 17.6 5 19.2 8 C21 11.5 18 15 12 20 Z" />
              </svg>
            ) : (
              <span
                className="block rounded-[2px]"
                style={{ width: p.size * 1.2, height: p.size * 0.65, backgroundColor: p.color }}
              />
            )}
          </motion.div>
        ))}

        {balloons.map((b) => (
          <motion.div
            key={b.id}
            initial={{ y: '108vh', opacity: 0.95, x: 0 }}
            animate={{ y: '-22vh', opacity: 0.92, x: b.delay % 0.24 > 0.1 ? 26 : -26 }}
            exit={{ opacity: 0 }}
            transition={{ duration: b.duration, delay: b.delay, ease: 'easeOut' }}
            className="absolute bottom-0"
            style={{ left: b.left, transform: `scale(${b.scale})` }}
          >
            <svg width="54" height="86" viewBox="0 0 54 86" fill="none">
              <path
                d="M27 56 C27 64 23 68 27 76 C30 81 26 84 26 86"
                stroke="#8A6B52"
                strokeWidth="1.4"
                opacity="0.7"
              />
              <ellipse cx="27" cy="27" rx="21" ry="25" fill={b.color} stroke="#7A5B42" strokeWidth="1.2" opacity="0.93" />
              <ellipse cx="20" cy="18" rx="5" ry="9" fill="#FFFDF8" opacity="0.35" transform="rotate(-18 20 18)" />
              <path d="M23 51 L31 51 L27 56 Z" fill={b.color} />
            </svg>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
};
