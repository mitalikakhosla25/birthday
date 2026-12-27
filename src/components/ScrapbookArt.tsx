import React from 'react';
import { motion } from 'framer-motion';

/* =========================================================================
   BESPOKE HAND-DRAWN COTTAGECORE SCRAPBOOK ILLUSTRATIONS
   Crafted directly as crisp layered SVGs so every element matches our exact
   reference palette and animates smoothly at 60fps on phones and desktops!
   ========================================================================= */

/** Delicate leafy vine arching around corners (Reference Panel 1) */
export const BotanicalCornerVine: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg viewBox="0 0 180 180" fill="none" className={className} aria-hidden="true">
    <path
      d="M4 168C14 128 38 78 82 44C112 20 144 10 174 8"
      stroke="#7D9560"
      strokeWidth="2.6"
      strokeLinecap="round"
    />
    <path
      d="M28 112C22 92 26 70 42 54"
      stroke="#8DA36F"
      strokeWidth="1.8"
      strokeLinecap="round"
    />
    <path
      d="M74 52C88 64 108 66 126 56"
      stroke="#8DA36F"
      strokeWidth="1.8"
      strokeLinecap="round"
    />
    {/* Leaves */}
    {[
      { x: 18, y: 138, r: -48, s: 1.0, c: '#A3B887' },
      { x: 38, y: 108, r: -25, s: 0.9, c: '#B8CA9F' },
      { x: 24, y: 78, r: -68, s: 0.85, c: '#94AC75' },
      { x: 56, y: 76, r: -12, s: 1.05, c: '#A3B887' },
      { x: 84, y: 42, r: -35, s: 1.0, c: '#B8CA9F' },
      { x: 106, y: 60, r: 18, s: 0.85, c: '#94AC75' },
      { x: 122, y: 22, r: -55, s: 0.95, c: '#A3B887' },
      { x: 152, y: 14, r: -28, s: 0.85, c: '#B8CA9F' },
    ].map((leaf, i) => (
      <g key={i} transform={`translate(${leaf.x} ${leaf.y}) rotate(${leaf.r}) scale(${leaf.s})`}>
        <ellipse cx="0" cy="-10" rx="7" ry="12" fill={leaf.c} />
        <path d="M0 2V-18" stroke="#627649" strokeWidth="1" opacity="0.55" />
      </g>
    ))}
    {/* Tiny dusty peach & butter buds */}
    <circle cx="44" cy="52" r="4.5" fill="#E8B3A0" />
    <circle cx="44" cy="52" r="1.8" fill="#FDF9F1" />
    <circle cx="128" cy="56" r="4" fill="#F0D78C" />
    <circle cx="128" cy="56" r="1.5" fill="#9F6C48" />
    <circle cx="14" cy="154" r="3.5" fill="#E8B3A0" />
  </svg>
);

/** Isometric Kraft-Paper Gift Box with Gingham Bow & Dried Flowers (Reference Panel 1) */
export const VintageGiftBoxSVG: React.FC<{
  opened?: boolean;
  ribbonPalette?: 'sage' | 'peach' | 'butter' | 'cocoa';
  className?: string;
}> = ({ opened = false, ribbonPalette = 'sage', className = '' }) => {
  const ribbonColors = {
    sage: { main: '#C4D3AD', stripe: '#94AC75', knot: '#E8B3A0' },
    peach: { main: '#F0C7B8', stripe: '#D68973', knot: '#FDF5EA' },
    butter: { main: '#F6E1A4', stripe: '#D9B14C', knot: '#E8B3A0' },
    cocoa: { main: '#E8D5BE', stripe: '#8F603D', knot: '#D68973' },
  }[ribbonPalette];

  return (
    <svg viewBox="0 0 220 215" fill="none" className={className} aria-hidden="true">
      {/* Ground warm shadow */}
      <ellipse cx="110" cy="184" rx="68" ry="15" fill="#4A2F1C" opacity="0.18" />

      {/* Warm glow inside when opened */}
      {opened && (
        <motion.ellipse
          cx="110"
          cy="104"
          rx="52"
          ry="22"
          fill="#FFE8A3"
          initial={{ opacity: 0, scale: 0.6 }}
          animate={{ opacity: 0.9, scale: 1.25 }}
          transition={{ duration: 0.5 }}
        />
      )}

      {/* Box Body - Left face */}
      <path d="M44 98 L110 132 L110 184 L44 150 Z" fill="#C99F76" />
      {/* Box Body - Right face */}
      <path d="M110 132 L176 98 L176 150 L110 184 Z" fill="#B28459" />
      {/* Subtle kraft speckles */}
      <g fill="#7A4E2E" opacity="0.22">
        <circle cx="62" cy="126" r="1.4" />
        <circle cx="88" cy="152" r="1.2" />
        <circle cx="145" cy="144" r="1.5" />
        <circle cx="158" cy="124" r="1.1" />
        <circle cx="74" cy="148" r="1.1" />
      </g>

      {/* Vertical Ribbon Left Face */}
      <path d="M69 111 L85 119 L85 171 L69 163 Z" fill={ribbonColors.main} />
      <path d="M74 114 L80 117 L80 169 L74 166 Z" fill={ribbonColors.stripe} opacity="0.55" />

      {/* Vertical Ribbon Right Face */}
      <path d="M135 119 L151 111 L151 163 L135 171 Z" fill={ribbonColors.main} />
      <path d="M140 117 L146 114 L146 166 L140 169 Z" fill={ribbonColors.stripe} opacity="0.45" />

      {/* Dark hollow interior visible when lid lifts */}
      <path d="M44 98 L110 66 L176 98 L110 132 Z" fill="#6E4427" />
      {opened && (
        <motion.path
          d="M64 96 L110 74 L156 96 L110 118 Z"
          fill="#FFF3C9"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.35 }}
        />
      )}

      {/* Animated Lid Group */}
      <motion.g
        animate={
          opened
            ? { y: -54, x: 14, rotate: -14, opacity: 0.96 }
            : { y: 0, x: 0, rotate: 0, opacity: 1 }
        }
        transition={{ type: 'spring', stiffness: 140, damping: 14 }}
        style={{ transformOrigin: '110px 85px' }}
      >
        {/* Lid Top Face */}
        <path d="M36 86 L110 50 L184 86 L110 122 Z" fill="#DFBB93" />
        {/* Lid Left Skirt */}
        <path d="M36 86 L110 122 L110 140 L36 104 Z" fill="#C29367" />
        {/* Lid Right Skirt */}
        <path d="M110 122 L184 86 L184 104 L110 140 Z" fill="#A5764B" />

        {/* Ribbons across Lid Top */}
        <path d="M64 72 L139 108 L155 100 L80 64 Z" fill={ribbonColors.main} />
        <path d="M64 100 L80 108 L155 72 L139 64 Z" fill={ribbonColors.main} />
        {/* Stripes on top ribbons */}
        <path d="M70 69 L145 105" stroke={ribbonColors.stripe} strokeWidth="2.5" opacity="0.55" />
        <path d="M70 103 L145 67" stroke={ribbonColors.stripe} strokeWidth="2.5" opacity="0.55" />

        {/* Lid Ribbon Skirt Left */}
        <path d="M64 100 L80 108 L80 126 L64 118 Z" fill={ribbonColors.main} />
        {/* Lid Ribbon Skirt Right */}
        <path d="M139 108 L155 100 L155 118 L139 126 Z" fill={ribbonColors.main} />

        {/* Lush Bow Loops on Top */}
        <g transform="translate(110 78)">
          {/* Bow tails */}
          <path d="M-4 6 C-18 22 -28 24 -36 22 C-28 16 -20 12 -10 2 Z" fill={ribbonColors.main} />
          <path d="M4 6 C18 22 28 24 36 22 C28 16 20 12 10 2 Z" fill={ribbonColors.stripe} opacity="0.7" />
          {/* Left loop */}
          <path
            d="M-3 0 C-22 -26 -44 -14 -38 2 C-34 14 -14 10 -3 3 Z"
            fill={ribbonColors.main}
            stroke={ribbonColors.stripe}
            strokeWidth="1.2"
          />
          {/* Right loop */}
          <path
            d="M3 0 C22 -26 44 -14 38 2 C34 14 14 10 3 3 Z"
            fill={ribbonColors.main}
            stroke={ribbonColors.stripe}
            strokeWidth="1.2"
          />
          {/* Dried tiny flowers tucked beside bow */}
          <circle cx="-18" cy="-8" r="5" fill="#E8B3A0" />
          <circle cx="-18" cy="-8" r="2" fill="#FDF9F1" />
          <circle cx="17" cy="-9" r="4.5" fill="#F0D78C" />
          <circle cx="17" cy="-9" r="1.8" fill="#8E603D" />
          <circle cx="0" cy="-14" r="3.5" fill="#FDF9F1" />
          <circle cx="0" cy="-14" r="1.4" fill="#E8B3A0" />
          {/* Center knot */}
          <ellipse cx="0" cy="2" rx="9" ry="7.5" fill={ribbonColors.knot} stroke="#94623C" strokeWidth="1" />
        </g>

        {/* Crisp outline highlight */}
        <path d="M36 86 L110 50 L184 86" stroke="#F8E9D5" strokeWidth="1.4" opacity="0.65" />
      </motion.g>
    </svg>
  );
};

/** Cottagecore Vintage Gingham Bow (Reference Panels 4 & 6) */
export const GinghamBowSVG: React.FC<{ className?: string; color?: 'kraft' | 'peach' | 'sage' }> = ({
  className = '',
  color = 'kraft',
}) => {
  const palette = {
    kraft: { base: '#DFC09B', check: '#A47247', edge: '#6E472A' },
    peach: { base: '#F4CFC0', check: '#D68973', edge: '#8C4E3C' },
    sage: { base: '#D4DFC5', check: '#7D9560', edge: '#4E6238' },
  }[color];

  const patternId = `bow-check-${color}`;
  return (
    <svg viewBox="0 0 120 74" fill="none" className={className} aria-hidden="true">
      <defs>
        <pattern id={patternId} width="10" height="10" patternUnits="userSpaceOnUse">
          <rect width="10" height="10" fill={palette.base} />
          <rect width="5" height="10" fill={palette.check} opacity="0.38" />
          <rect width="10" height="5" fill={palette.check} opacity="0.38" />
        </pattern>
      </defs>
      {/* Left tail */}
      <path
        d="M54 32 C42 46 30 58 22 68 L36 62 L40 70 C48 56 54 44 58 34 Z"
        fill={`url(#${patternId})`}
        stroke={palette.edge}
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      {/* Right tail */}
      <path
        d="M66 32 C78 46 90 58 98 68 L84 62 L80 70 C72 56 66 44 62 34 Z"
        fill={`url(#${patternId})`}
        stroke={palette.edge}
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      {/* Left loop */}
      <path
        d="M56 26 C38 4 10 10 12 28 C14 44 40 42 56 32 Z"
        fill={`url(#${patternId})`}
        stroke={palette.edge}
        strokeWidth="1.9"
        strokeLinejoin="round"
      />
      {/* Right loop */}
      <path
        d="M64 26 C82 4 110 10 108 28 C106 44 80 42 64 32 Z"
        fill={`url(#${patternId})`}
        stroke={palette.edge}
        strokeWidth="1.9"
        strokeLinejoin="round"
      />
      {/* Center knot */}
      <rect
        x="50"
        y="20"
        width="20"
        height="18"
        rx="7"
        fill={`url(#${patternId})`}
        stroke={palette.edge}
        strokeWidth="1.9"
      />
      {/* Inner creases */}
      <path d="M26 24 Q42 26 50 28" stroke={palette.edge} strokeWidth="1.1" opacity="0.5" />
      <path d="M94 24 Q78 26 70 28" stroke={palette.edge} strokeWidth="1.1" opacity="0.5" />
    </svg>
  );
};

/** Retro Silver-and-Espresso Camera Illustration (Reference Panels 2 & 3) */
export const VintageCameraSVG: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg viewBox="0 0 180 130" fill="none" className={className} aria-hidden="true">
    {/* Shadow */}
    <ellipse cx="90" cy="116" rx="68" ry="9" fill="#3D2A1E" opacity="0.16" />
    {/* Top dials */}
    <rect x="34" y="18" width="22" height="14" rx="3" fill="#B8AEA1" stroke="#4D3A2D" strokeWidth="2" />
    <rect x="116" y="14" width="28" height="18" rx="4" fill="#E6DEC8" stroke="#4D3A2D" strokeWidth="2" />
    <circle cx="130" cy="23" r="4" fill="#9E8E7C" />
    <rect x="64" y="12" width="46" height="20" rx="5" fill="#D5CCB9" stroke="#4D3A2D" strokeWidth="2" />
    {/* Viewfinder window */}
    <rect x="74" y="17" width="26" height="10" rx="2" fill="#52463D" />
    <rect x="78" y="19" width="8" height="4" rx="1" fill="#DDE6E3" opacity="0.6" />
    {/* Main Body */}
    <rect x="18" y="28" width="144" height="82" rx="12" fill="#3F342D" stroke="#2D221B" strokeWidth="2.5" />
    {/* Silver top strip */}
    <path d="M18 40 C18 33 23 28 30 28 H150 C157 28 162 33 162 40 V50 H18 V40 Z" fill="#EAE2D2" />
    <line x1="18" y1="50" x2="162" y2="50" stroke="#2D221B" strokeWidth="2" />
    {/* Leather grip lines */}
    <rect x="26" y="57" width="28" height="45" rx="4" fill="#4D3F35" opacity="0.55" />
    {/* Red record/vintage dot */}
    <circle cx="42" cy="39" r="4" fill="#D67C6B" />
    {/* Lens Outer Ring */}
    <circle cx="96" cy="72" r="34" fill="#D8CFBE" stroke="#2D221B" strokeWidth="2.5" />
    <circle cx="96" cy="72" r="28" fill="#53473F" />
    <circle cx="96" cy="72" r="22" fill="#2A2421" />
    {/* Glass reflections */}
    <circle cx="96" cy="72" r="16" fill="#3D4C4A" />
    <path d="M84 62 A15 15 0 0 1 106 60" stroke="#E5F0EC" strokeWidth="2.4" strokeLinecap="round" opacity="0.65" />
    <circle cx="89" cy="64" r="3.5" fill="#FFFDF6" opacity="0.7" />
    <circle cx="103" cy="80" r="2" fill="#E8B3A0" opacity="0.5" />
    {/* Little flash window */}
    <rect x="132" y="34" width="18" height="10" rx="2" fill="#FFF7DE" stroke="#4D3A2D" strokeWidth="1.5" />
    {/* Tiny sparkles */}
    <path d="M164 20 L166 26 L172 28 L166 30 L164 36 L162 30 L156 28 L162 26 Z" fill="#F0D78C" />
  </svg>
);

/** Vintage Cream Suitcase Vinyl Turntable (Reference Panel 5) */
export const VinylTurntableSVG: React.FC<{ spinning?: boolean; className?: string }> = ({
  spinning = false,
  className = '',
}) => (
  <svg viewBox="0 0 230 190" fill="none" className={className} aria-hidden="true">
    {/* Peeking black vinyl record on left side */}
    <g
      style={{ transformOrigin: '62px 92px' }}
      className={spinning ? 'animate-vinyl-spin' : 'animate-vinyl-paused'}
    >
      <circle cx="62" cy="92" r="54" fill="#2B231E" />
      <circle cx="62" cy="92" r="46" stroke="#4A3D34" strokeWidth="1" opacity="0.6" />
      <circle cx="62" cy="92" r="38" stroke="#4A3D34" strokeWidth="1" opacity="0.6" />
      <circle cx="62" cy="92" r="30" stroke="#4A3D34" strokeWidth="1" opacity="0.55" />
      <circle cx="62" cy="92" r="19" fill="#E2A08D" />
      <circle cx="62" cy="92" r="4" fill="#FDF9F1" />
    </g>

    {/* Suitcase Turntable Body */}
    <ellipse cx="128" cy="173" rx="84" ry="11" fill="#3D2A1E" opacity="0.16" />
    {/* Open Lid */}
    <rect x="46" y="28" width="164" height="72" rx="10" fill="#DFCBB0" stroke="#6E4E37" strokeWidth="2.5" />
    <rect x="56" y="38" width="144" height="54" rx="6" fill="#F2E7D5" />
    {/* Subtle cute floral pattern inside lid */}
    <g opacity="0.65">
      <circle cx="84" cy="60" r="4" fill="#E8B3A0" />
      <circle cx="176" cy="54" r="3.5" fill="#B8CA9F" />
      <circle cx="128" cy="62" r="3.5" fill="#F0D78C" />
      <path d="M98 76 Q128 52 158 76" stroke="#9BB17E" strokeWidth="1.5" strokeLinecap="round" fill="none" />
    </g>

    {/* Turntable Base */}
    <rect x="38" y="96" width="180" height="70" rx="12" fill="#EDE0CC" stroke="#6E4E37" strokeWidth="2.5" />
    {/* Lower wood trim band */}
    <path d="M38 142 H218 V154 C218 161 213 166 206 166 H50 C43 166 38 161 38 154 V142 Z" fill="#C49A71" />
    <line x1="38" y1="142" x2="218" y2="142" stroke="#6E4E37" strokeWidth="2" />

    {/* Spinning platter record inside */}
    <g
      style={{ transformOrigin: '112px 120px' }}
      className={spinning ? 'animate-vinyl-spin' : 'animate-vinyl-paused'}
    >
      <ellipse cx="112" cy="120" rx="54" ry="18" fill="#322823" />
      <ellipse cx="112" cy="120" rx="42" ry="13.5" stroke="#594A41" strokeWidth="1" opacity="0.7" />
      <ellipse cx="112" cy="120" rx="28" ry="9" stroke="#594A41" strokeWidth="1" opacity="0.65" />
      <ellipse cx="112" cy="120" rx="16" ry="5.5" fill="#D99581" />
      <circle cx="112" cy="120" r="2.2" fill="#FDF9F1" />
    </g>

    {/* Tonearm pivoting gently */}
    <motion.g
      animate={{ rotate: spinning ? 14 : 0 }}
      transition={{ duration: 0.6, ease: 'easeInOut' }}
      style={{ transformOrigin: '188px 109px' }}
    >
      <circle cx="188" cy="109" r="9" fill="#9D724E" stroke="#523B2B" strokeWidth="1.5" />
      <path d="M188 109 L154 124 L144 122" stroke="#6E4E37" strokeWidth="3.5" strokeLinecap="round" />
      <rect x="137" y="119" width="10" height="6" rx="1.5" fill="#4B3626" />
    </motion.g>

    {/* Front Brass Latch & Knobs */}
    <rect x="114" y="148" width="28" height="10" rx="3" fill="#E3C172" stroke="#6E4E37" strokeWidth="1.5" />
    <circle cx="58" cy="154" r="5" fill="#FBF6EC" stroke="#6E4E37" strokeWidth="1.4" />
    <circle cx="74" cy="154" r="4" fill="#FBF6EC" stroke="#6E4E37" strokeWidth="1.4" />
    <circle cx="198" cy="154" r="5" fill="#E3C172" stroke="#6E4E37" strokeWidth="1.4" />
    <circle cx="182" cy="154" r="2.8" fill={spinning ? '#9BB17E' : '#D68973'} />
  </svg>
);

/** Retro Sealed Letter / Envelope Icon (Reference Panel 2) */
export const MiniEnvelopeSVG: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg viewBox="0 0 160 118" fill="none" className={className} aria-hidden="true">
    <ellipse cx="80" cy="108" rx="64" ry="8" fill="#3D2A1E" opacity="0.16" />
    <rect x="14" y="18" width="132" height="84" rx="8" fill="#EBD8BF" stroke="#7A5236" strokeWidth="2.5" />
    {/* Bottom flaps */}
    <path d="M16 99 L80 56 L144 99" fill="#E2C8A9" stroke="#9B7250" strokeWidth="1.5" />
    {/* Top flap */}
    <path d="M16 20 L80 68 L144 20" fill="#F5E9D6" stroke="#7A5236" strokeWidth="2.2" strokeLinejoin="round" />
    {/* Sage & Peach wax seal */}
    <circle cx="80" cy="64" r="14" fill="#DA8F78" stroke="#9E5744" strokeWidth="1.5" />
    <path
      d="M80 71 C74 66 72 62 74.5 59.5 C76.5 57.5 79 59 80 61 C81 59 83.5 57.5 85.5 59.5 C88 62 86 66 80 71 Z"
      fill="#FDF5EC"
    />
    {/* Tiny postage stamps */}
    <rect x="116" y="28" width="18" height="20" rx="2" fill="#D4DFC5" stroke="#7D9560" strokeDasharray="2 2" />
  </svg>
);

/** Retro Cassette Tape Illustration (Reference Panel 2) */
export const VintageCassetteSVG: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg viewBox="0 0 170 118" fill="none" className={className} aria-hidden="true">
    <ellipse cx="85" cy="108" rx="68" ry="8" fill="#3D2A1E" opacity="0.16" />
    <rect x="14" y="16" width="142" height="86" rx="10" fill="#4E3B30" stroke="#2D211A" strokeWidth="2.5" />
    {/* Label Sticker */}
    <rect x="26" y="26" width="118" height="50" rx="5" fill="#FBF4E7" />
    <rect x="26" y="26" width="118" height="14" rx="5" fill="#B8CA9F" />
    <rect x="26" y="34" width="118" height="6" fill="#E8B3A0" />
    {/* Tape Window */}
    <rect x="44" y="48" width="82" height="20" rx="9" fill="#3B2E26" />
    {/* Left & Right Spools */}
    <circle cx="62" cy="58" r="7" fill="#FBF4E7" />
    <circle cx="62" cy="58" r="3" fill="#4E3B30" />
    <circle cx="108" cy="58" r="7" fill="#FBF4E7" />
    <circle cx="108" cy="58" r="3" fill="#4E3B30" />
    <rect x="76" y="54" width="18" height="8" rx="2" fill="#8A7665" />
    {/* Bottom trapezoid */}
    <path d="M40 102 L48 82 H122 L130 102 Z" fill="#3B2E26" />
    <circle cx="60" cy="93" r="3" fill="#EDE0CC" />
    <circle cx="110" cy="93" r="3" fill="#EDE0CC" />
    <circle cx="24" cy="24" r="2.2" fill="#C49A71" />
    <circle cx="146" cy="24" r="2.2" fill="#C49A71" />
  </svg>
);

/** Adorable Cottagecore White Goose with Peach Ribbon Bow (Reference Panel 4!) */
export const CottageGooseSVG: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg viewBox="0 0 110 130" fill="none" className={className} aria-hidden="true">
    <ellipse cx="56" cy="118" rx="28" ry="6" fill="#6E503B" opacity="0.14" />
    {/* Feet */}
    <path d="M46 102 V115 L36 117 M46 115 L52 117" stroke="#DF965F" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M66 102 V115 L58 117 M66 115 L76 117" stroke="#DF965F" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
    {/* Body */}
    <path
      d="M28 74 C22 86 28 104 54 104 C80 104 92 92 86 76 C82 66 64 66 56 66 C56 54 58 40 58 28 C58 14 40 10 38 24 C36 36 42 54 40 66 C34 68 30 70 28 74 Z"
      fill="#FFFDF8"
      stroke="#7A6351"
      strokeWidth="2.2"
      strokeLinejoin="round"
    />
    {/* Wing detail */}
    <path d="M52 78 C64 74 78 82 72 92 C66 98 52 94 48 86" stroke="#D9CBB9" strokeWidth="2" strokeLinecap="round" />
    {/* Beak */}
    <path d="M39 22 L22 26 L38 30 Z" fill="#EB9B62" stroke="#9B5A2C" strokeWidth="1.4" strokeLinejoin="round" />
    {/* Eye & rosy cheek */}
    <circle cx="44" cy="22" r="2.2" fill="#3D2A1E" />
    <circle cx="48" cy="27" r="3" fill="#F0B7A5" opacity="0.7" />
    {/* Cute dusty-peach bow around neck */}
    <path d="M40 46 L29 41 L31 51 Z" fill="#E39E8A" stroke="#9F5F4C" strokeWidth="1.2" />
    <path d="M48 46 L59 41 L57 51 Z" fill="#E39E8A" stroke="#9F5F4C" strokeWidth="1.2" />
    <circle cx="44" cy="46" r="3.5" fill="#D5826B" stroke="#9F5F4C" strokeWidth="1.2" />
  </svg>
);

/** Cozy Matcha Latte Cup with Daisy (Reference Panel 4!) */
export const MatchaCupSVG: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg viewBox="0 0 96 92" fill="none" className={className} aria-hidden="true">
    {/* Steam wisps */}
    <path d="M34 22 C30 14 38 10 34 4" stroke="#C5B29E" strokeWidth="2" strokeLinecap="round" opacity="0.7" />
    <path d="M48 20 C44 12 52 8 48 2" stroke="#C5B29E" strokeWidth="2" strokeLinecap="round" opacity="0.7" />
    {/* Saucer */}
    <ellipse cx="46" cy="78" rx="34" ry="8" fill="#EEDDC9" stroke="#7A5B42" strokeWidth="2" />
    {/* Handle */}
    <path d="M68 42 C82 40 84 62 66 62" stroke="#FFFDF6" strokeWidth="7" strokeLinecap="round" />
    <path d="M68 42 C82 40 84 62 66 62" stroke="#7A5B42" strokeWidth="2" strokeLinecap="round" />
    {/* Cup body */}
    <path d="M20 34 H72 L66 68 C64 74 28 74 26 68 L20 34 Z" fill="#FFFDF6" stroke="#7A5B42" strokeWidth="2.2" />
    {/* Matcha foam surface */}
    <ellipse cx="46" cy="34" rx="26" ry="9" fill="#9BB17E" stroke="#627649" strokeWidth="1.8" />
    {/* Latte art heart */}
    <path
      d="M46 39 C41 35 39 32 41.5 30.5 C43.2 29.5 45 31 46 32.5 C47 31 48.8 29.5 50.5 30.5 C53 32 51 35 46 39 Z"
      fill="#FBF6EC"
    />
    {/* Little daisy painted on cup */}
    <circle cx="46" cy="54" r="4.5" fill="#FBF6EC" />
    <circle cx="46" cy="54" r="2.2" fill="#E5BF59" />
    <circle cx="40" cy="51" r="2.8" fill="#E8B3A0" opacity="0.8" />
    <circle cx="52" cy="51" r="2.8" fill="#E8B3A0" opacity="0.8" />
  </svg>
);

/** Cottagecore Animated 16th Birthday Cake with Clickable Flickering Candles */
export const BirthdayCakeSVG: React.FC<{
  candlesLit?: boolean;
  showSmoke?: boolean;
  className?: string;
}> = ({ candlesLit = true, showSmoke = false, className = '' }) => {
  const candlePositions = [78, 102, 126, 150];
  return (
    <svg viewBox="0 0 228 210" fill="none" className={className} aria-hidden="true">
      {/* Ground shadow */}
      <ellipse cx="114" cy="192" rx="76" ry="11" fill="#4B3626" opacity="0.14" />

      {/* Ceramic Scalloped Cake Stand */}
      <path d="M98 164 H130 L138 188 H90 L98 164 Z" fill="#F0E6D6" stroke="#8C6E54" strokeWidth="2" />
      <ellipse cx="114" cy="164" rx="78" ry="16" fill="#FFFDF7" stroke="#8C6E54" strokeWidth="2" />
      <ellipse cx="114" cy="162" rx="68" ry="11" fill="#F2E7D5" />

      {/* Cake Tier Base (Soft Vanilla & Buttercream) */}
      <path
        d="M52 106 V148 C52 161 176 161 176 148 V106 Z"
        fill="#FDF3E3"
        stroke="#8C6E54"
        strokeWidth="2.2"
      />
      {/* Peach Ribbon Band around base */}
      <path
        d="M52 138 C52 151 176 151 176 138 V147 C176 160 52 160 52 147 Z"
        fill="#E8B3A0"
        opacity="0.85"
      />
      {/* Delicate piped lace swag */}
      <path
        d="M54 126 Q72 138 90 126 Q114 140 138 126 Q156 138 174 126"
        stroke="#FFFDF9"
        strokeWidth="4"
        strokeLinecap="round"
        fill="none"
      />
      {/* Tiny sage leaf accents on side */}
      <ellipse cx="72" cy="134" rx="5" ry="2.5" fill="#9BB17E" transform="rotate(-22 72 134)" />
      <ellipse cx="114" cy="137" rx="5" ry="2.5" fill="#9BB17E" />
      <ellipse cx="156" cy="134" rx="5" ry="2.5" fill="#9BB17E" transform="rotate(22 156 134)" />

      {/* Cake Top Icing Oval */}
      <ellipse cx="114" cy="106" rx="62" ry="20" fill="#FFF9EE" stroke="#8C6E54" strokeWidth="2" />

      {/* Scalloped buttercream drips along top edge */}
      <path
        d="M54 106 C58 122 68 126 76 112 C84 128 96 128 104 114 C112 128 124 128 132 114 C140 128 152 126 160 112 C166 122 172 118 174 106"
        fill="#FFF9EE"
        stroke="#C8B098"
        strokeWidth="1.5"
      />

      {/* Little strawberries & pressed daisies on top */}
      {[
        { x: 68, y: 103 },
        { x: 160, y: 103 },
        { x: 92, y: 112 },
        { x: 136, y: 112 },
      ].map((b, i) => (
        <g key={i} transform={`translate(${b.x} ${b.y})`}>
          <circle cx="0" cy="0" r="6" fill="#D97E6E" />
          <path d="M-3 -5 L0 -8 L3 -5 Z" fill="#7D9560" />
          <circle cx="-1.5" cy="-1" r="0.9" fill="#FBE6C9" />
          <circle cx="1.8" cy="1.2" r="0.9" fill="#FBE6C9" />
        </g>
      ))}

      {/* Cute center "16" fondant tag */}
      <rect x="97" y="130" width="34" height="19" rx="9.5" fill="#FFFDF7" stroke="#C47C67" strokeWidth="1.4" />
      <text
        x="114"
        y="144"
        textAnchor="middle"
        fill="#6E472A"
        fontFamily="Fraunces, Georgia, serif"
        fontWeight="700"
        fontSize="12"
      >
        16
      </text>

      {/* Four Candles with Animated Flames / Smoke */}
      {candlePositions.map((cx, i) => (
        <g key={cx}>
          {/* Candle stick */}
          <rect
            x={cx - 4.5}
            y={64 - (i === 1 || i === 2 ? 7 : 0)}
            width="9"
            height={36 + (i === 1 || i === 2 ? 7 : 0)}
            rx="3.5"
            fill={i % 2 === 0 ? '#E8B3A0' : '#C5D5AD'}
            stroke="#7A5B42"
            strokeWidth="1.3"
          />
          {/* Stripes */}
          <path
            d={`M${cx - 4} ${78 - (i === 1 || i === 2 ? 4 : 0)} L${cx + 4} ${74 - (i === 1 || i === 2 ? 4 : 0)}`}
            stroke="#FFFDF9"
            strokeWidth="1.8"
            opacity="0.8"
          />
          <path
            d={`M${cx - 4} ${90 - (i === 1 || i === 2 ? 4 : 0)} L${cx + 4} ${86 - (i === 1 || i === 2 ? 4 : 0)}`}
            stroke="#FFFDF9"
            strokeWidth="1.8"
            opacity="0.8"
          />
          {/* Wick */}
          <line
            x1={cx}
            y1={64 - (i === 1 || i === 2 ? 7 : 0)}
            x2={cx}
            y2={58 - (i === 1 || i === 2 ? 7 : 0)}
            stroke="#4B3626"
            strokeWidth="1.5"
          />

          {/* Lit Flickering Flame */}
          {candlesLit && (
            <g className="animate-flicker" style={{ animationDelay: `${i * 0.22}s` }}>
              <circle
                cx={cx}
                cy={49 - (i === 1 || i === 2 ? 7 : 0)}
                r="13"
                fill="#FCE38A"
                opacity="0.32"
              />
              <path
                d={`M${cx} ${36 - (i === 1 || i === 2 ? 7 : 0)} C${cx - 7} ${46 - (i === 1 || i === 2 ? 7 : 0)} ${cx - 6} ${57 - (i === 1 || i === 2 ? 7 : 0)} ${cx} ${57 - (i === 1 || i === 2 ? 7 : 0)} C${cx + 6} ${57 - (i === 1 || i === 2 ? 7 : 0)} ${cx + 7} ${46 - (i === 1 || i === 2 ? 7 : 0)} ${cx} ${36 - (i === 1 || i === 2 ? 7 : 0)} Z`}
                fill="#F5A847"
              />
              <path
                d={`M${cx} ${43 - (i === 1 || i === 2 ? 7 : 0)} C${cx - 3.5} ${48 - (i === 1 || i === 2 ? 7 : 0)} ${cx - 3} ${54 - (i === 1 || i === 2 ? 7 : 0)} ${cx} ${54 - (i === 1 || i === 2 ? 7 : 0)} C${cx + 3} ${54 - (i === 1 || i === 2 ? 7 : 0)} ${cx + 3.5} ${48 - (i === 1 || i === 2 ? 7 : 0)} ${cx} ${43 - (i === 1 || i === 2 ? 7 : 0)} Z`}
                fill="#FFF8CD"
              />
            </g>
          )}

          {/* Smoke Wisps after blowing out */}
          {!candlesLit && showSmoke && (
            <g className="animate-smoke" style={{ animationDelay: `${i * 0.12}s` }}>
              <circle cx={cx} cy={52 - (i === 1 || i === 2 ? 7 : 0)} r="4" fill="#CFC4B8" />
              <circle cx={cx + 3} cy={45 - (i === 1 || i === 2 ? 7 : 0)} r="5" fill="#E0D6CA" />
            </g>
          )}
        </g>
      ))}
    </svg>
  );
};

/** Cute Scrapbook Sticker Chips for Polaroids & Cards */
export const ScrapbookSticker: React.FC<{
  type: 'flower' | 'heart' | 'star' | 'bow' | 'leaf' | 'stamp' | 'sparkle';
  className?: string;
}> = ({ type, className = '' }) => {
  switch (type) {
    case 'flower':
      return (
        <svg viewBox="0 0 40 40" className={className} aria-hidden="true">
          {[0, 60, 120, 180, 240, 300].map((deg) => (
            <ellipse
              key={deg}
              cx="20"
              cy="10"
              rx="6"
              ry="8"
              fill="#FFFDF6"
              stroke="#D5C5AE"
              strokeWidth="1"
              transform={`rotate(${deg} 20 20)`}
            />
          ))}
          <circle cx="20" cy="20" r="6" fill="#F0D78C" />
        </svg>
      );
    case 'heart':
      return (
        <svg viewBox="0 0 40 40" className={className} aria-hidden="true">
          <path
            d="M20 33 C10 25 6 19 8.5 13.5 C10.5 9.5 16 9.5 20 14.5 C24 9.5 29.5 9.5 31.5 13.5 C34 19 30 25 20 33 Z"
            fill="#E39E8A"
            stroke="#FFFDF6"
            strokeWidth="2.5"
          />
        </svg>
      );
    case 'star':
    case 'sparkle':
      return (
        <svg viewBox="0 0 40 40" className={className} aria-hidden="true">
          <path
            d="M20 4 L24 15 L36 16 L26.5 23.5 L29.5 35 L20 28.5 L10.5 35 L13.5 23.5 L4 16 L16 15 Z"
            fill="#F0D78C"
            stroke="#B68C3B"
            strokeWidth="1.4"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'bow':
      return <GinghamBowSVG color="peach" className={className} />;
    case 'leaf':
      return (
        <svg viewBox="0 0 40 40" className={className} aria-hidden="true">
          <path
            d="M8 32 C8 14 22 6 34 8 C32 22 24 34 8 32 Z"
            fill="#B8CA9F"
            stroke="#627649"
            strokeWidth="1.5"
          />
          <path d="M10 30 L28 12" stroke="#627649" strokeWidth="1.4" strokeLinecap="round" />
        </svg>
      );
    case 'stamp':
      return (
        <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
          <circle cx="24" cy="24" r="19" stroke="#9F6C48" strokeWidth="1.8" strokeDasharray="3 2" fill="#FDF9F1" opacity="0.9" />
          <circle cx="24" cy="24" r="14" stroke="#9F6C48" strokeWidth="1" fill="none" />
          <text
            x="24"
            y="28"
            textAnchor="middle"
            fill="#8F5D3A"
            fontFamily="Patrick Hand, cursive"
            fontSize="12"
            fontWeight="bold"
          >
            16!
          </text>
        </svg>
      );
  }
};
