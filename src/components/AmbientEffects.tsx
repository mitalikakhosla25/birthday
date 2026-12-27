import React, { useMemo } from 'react';

interface PetalConfig {
  id: number;
  left: string;
  size: number;
  dur: string;
  delay: string;
  driftX: string;
  color: string;
  type: 'petal' | 'heart' | 'star';
}

export const AmbientEffects: React.FC<{ active?: boolean }> = ({ active = true }) => {
  const items = useMemo<PetalConfig[]>(() => {
    const colors = ['#F0C5B6', '#FBF4E4', '#C6D6AD', '#F4DD9D', '#E8B3A0'];
    return Array.from({ length: 14 }, (_, i) => ({
      id: i,
      left: `${(i * 7.3 + 4) % 94}%`,
      size: i % 3 === 0 ? 15 : 11 + (i % 4),
      dur: `${14 + (i % 5) * 3.2}s`,
      delay: `${-(i * 1.9)}s`,
      driftX: `${i % 2 === 0 ? 48 : -42}px`,
      color: colors[i % colors.length],
      type: i % 5 === 0 ? 'heart' : i % 4 === 0 ? 'star' : 'petal',
    }));
  }, []);

  if (!active) return null;

  return (
    <div
      className="fixed inset-0 pointer-events-none overflow-hidden z-10"
      aria-hidden="true"
    >
      {/* Softly falling petals, hearts & twinkling stars */}
      {items.map((item) => (
        <div
          key={item.id}
          className="absolute -top-6 animate-petal"
          style={
            {
              left: item.left,
              '--dur': item.dur,
              '--delay': item.delay,
              '--drift-x': item.driftX,
            } as React.CSSProperties
          }
        >
          {item.type === 'heart' ? (
            <svg width={item.size} height={item.size} viewBox="0 0 24 24" fill={item.color} opacity="0.72">
              <path d="M12 20 C6 15 3 11.5 4.8 8 C6.4 5 10 5.5 12 8.5 C14 5.5 17.6 5 19.2 8 C21 11.5 18 15 12 20 Z" />
            </svg>
          ) : item.type === 'star' ? (
            <svg width={item.size} height={item.size} viewBox="0 0 24 24" fill={item.color} opacity="0.78">
              <path d="M12 2 L14.5 9.5 L22 12 L14.5 14.5 L12 22 L9.5 14.5 L2 12 L9.5 9.5 Z" />
            </svg>
          ) : (
            <svg width={item.size} height={item.size} viewBox="0 0 24 24" opacity="0.72">
              <path
                d="M12 2 C19 6 20 15 12 22 C4 15 5 6 12 2 Z"
                fill={item.color}
              />
            </svg>
          )}
        </div>
      ))}

      {/* Two gentle fluttering butterflies drifting lazily across the page */}
      <div
        className="absolute top-[24%] left-0 animate-butterfly"
        style={{ '--b-dur': '26s', '--b-delay': '1s' } as React.CSSProperties}
      >
        <svg width="28" height="22" viewBox="0 0 36 28" fill="none">
          <g className="animate-wing">
            <ellipse cx="10" cy="10" rx="8" ry="7" fill="#E8B3A0" opacity="0.82" transform="rotate(-24 10 10)" />
            <ellipse cx="11" cy="18" rx="6" ry="5" fill="#F4CBB9" opacity="0.8" transform="rotate(20 11 18)" />
            <ellipse cx="26" cy="10" rx="8" ry="7" fill="#E8B3A0" opacity="0.82" transform="rotate(24 26 10)" />
            <ellipse cx="25" cy="18" rx="6" ry="5" fill="#F4CBB9" opacity="0.8" transform="rotate(-20 25 18)" />
          </g>
          <path d="M18 8 V21" stroke="#6E503B" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      </div>

      <div
        className="absolute top-[68%] left-0 animate-butterfly hidden sm:block"
        style={{ '--b-dur': '31s', '--b-delay': '11s' } as React.CSSProperties}
      >
        <svg width="24" height="19" viewBox="0 0 36 28" fill="none">
          <g className="animate-wing">
            <ellipse cx="10" cy="10" rx="8" ry="7" fill="#F0D78C" opacity="0.78" transform="rotate(-24 10 10)" />
            <ellipse cx="11" cy="18" rx="6" ry="5" fill="#F8EAC0" opacity="0.78" transform="rotate(20 11 18)" />
            <ellipse cx="26" cy="10" rx="8" ry="7" fill="#F0D78C" opacity="0.78" transform="rotate(24 26 10)" />
            <ellipse cx="25" cy="18" rx="6" ry="5" fill="#F8EAC0" opacity="0.78" transform="rotate(-20 25 18)" />
          </g>
          <path d="M18 8 V21" stroke="#6E503B" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      </div>
    </div>
  );
};
