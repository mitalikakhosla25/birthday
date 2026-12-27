// =========================================================================
//  EDIT THIS FILE TO PERSONALISE PIYUUU'S 16TH BIRTHDAY SCRAPBOOK!
//  Everything on the website — names, photos, captions, letter, 16 notes,
//  gift boxes, songs, and final message — lives right here.
// =========================================================================

export type PhotoCategory = 'all' | 'childhood' | 'adventures' | 'together';

export interface ScrapbookPhoto {
  id: string;
  src: string;
  title: string;
  caption: string;
  date: string;
  location?: string;
  category: Exclude<PhotoCategory, 'all'>;
  rotation: number; // subtle Polaroid tilt in degrees
  tapeStyle: 'sage' | 'peach' | 'kraft' | 'butter';
  sticker?: 'flower' | 'heart' | 'star' | 'bow' | 'leaf' | 'stamp';
  aspect?: 'portrait' | 'landscape';
}

export interface LoveReason {
  number: number;
  title: string;
  message: string;
  stamp: 'flower' | 'heart' | 'star' | 'bow' | 'sparkle' | 'leaf';
  tint: 'sage' | 'peach' | 'butter' | 'cream';
}

export interface GiftSurprise {
  id: string;
  label: string;
  ribbonColor: 'sage' | 'peach' | 'butter' | 'cocoa';
  tag: string;
  title: string;
  message: string;
  voucherCode?: string;
  imageSrc?: string;
  emoji: string;
}

export interface TrackItem {
  title: string;
  artist: string;
  note: string;
  duration: string;
}

// -------------------------------------------------------------------------
// 1. BASIC PERSONALISATION
// -------------------------------------------------------------------------
export const BIRTHDAY_CONFIG = {
  sisterName: 'Piyuuu',
  fullTitle: 'Happy 16th Birthday, Piyuuu!',
  age: 16,
  birthYear: 2010,
  currentYear: 2026,
  openingTagline: 'A little something made just for you...',
  openingSubtitle: 'Sixteen years of laughter, sunshine, and being my favourite person in the whole world.',
  heroSubtitle:
    'Welcome to your tiny corner of the internet — stitched together with photographs, giggles, late-night memories, and more love than one scrapbook could ever hold.',
  senderSignature: 'Always & endlessly, Your big sister',
  senderShort: 'With all my love, Didi',
  // Drop your custom MP3 at public/music/song.mp3 to replace the built-in music box!
  musicFilePath: '/music/song.mp3',
  featuredSong: {
    title: 'Sweet Sixteen Music Box',
    artist: 'Made for Piyuuu (replace with your song!)',
    dedication: 'This little melody reminds me of golden afternoons, your loud laugh, and every road trip we never wanted to end.',
  },
};

// -------------------------------------------------------------------------
// 2. PHOTOGRAPHS & MEMORIES
//    To add or swap a photo: put it in public/photos/ and update `src` below.
// -------------------------------------------------------------------------
export const SCRAPBOOK_PHOTOS: ScrapbookPhoto[] = [
  {
    id: 'sisters-together',
    src: '/photos/sisters-together.jpg',
    title: 'My Forever Favourite Person',
    caption: 'No matter how tall you grow, standing beside you will always feel like home.',
    date: 'Favourite Frame',
    location: 'All dressed up',
    category: 'together',
    rotation: -2.2,
    tapeStyle: 'peach',
    sticker: 'heart',
    aspect: 'portrait',
  },
  {
    id: 'baby-birthday',
    src: '/photos/baby-birthday.jpg',
    title: 'You will forever be my baby',
    caption: 'Look at that tiny birthday hat and those big curious eyes… my little baby girl!',
    date: 'Throwback',
    location: 'Home sweet home',
    category: 'childhood',
    rotation: 2.5,
    tapeStyle: 'butter',
    sticker: 'star',
    aspect: 'portrait',
  },
  {
    id: 'riverside-bloom',
    src: '/photos/riverside-bloom.jpg',
    title: 'Sunshine By The River',
    caption: 'The prettiest soft-pink sleeve shirt, mountain breeze, and that calm little smile.',
    date: 'Mountain Trip',
    location: 'By the riverside',
    category: 'adventures',
    rotation: -1.8,
    tapeStyle: 'sage',
    sticker: 'flower',
    aspect: 'portrait',
  },
  {
    id: 'sunset-swing',
    src: '/photos/sunset-swing.jpg',
    title: 'Golden Hour Daydreamer',
    caption: 'Candy-floss skies and the quiet peace you bring to every single place you go.',
    date: 'Sunset Evening',
    location: 'Overlooking the valley',
    category: 'adventures',
    rotation: 2.1,
    tapeStyle: 'kraft',
    sticker: 'bow',
    aspect: 'portrait',
  },
  {
    id: 'little-knight',
    src: '/photos/little-knight.jpg',
    title: 'Bravest Little Knight',
    caption: 'Even at this age you had main-character energy — zero fear, arms crossed, ready for the world.',
    date: 'Little Piyuuu',
    location: 'Museum adventure',
    category: 'childhood',
    rotation: -2.6,
    tapeStyle: 'butter',
    sticker: 'stamp',
    aspect: 'portrait',
  },
  {
    id: 'mountain-sunglasses',
    src: '/photos/mountain-sunglasses.jpg',
    title: 'Coolest Girl In The Hills',
    caption: 'Shades on, sunshine out, living her absolute best vacation life.',
    date: 'Summer Escape',
    location: 'Green valley cottages',
    category: 'adventures',
    rotation: 1.9,
    tapeStyle: 'peach',
    sticker: 'leaf',
    aspect: 'landscape',
  },
  {
    id: 'windy-smile',
    src: '/photos/windy-smile.jpg',
    title: 'Wind-In-Her-Hair Smiles',
    caption: 'Candid, effortless, and genuinely my favourite kind of smile in the whole universe.',
    date: 'Candid Capture',
    location: 'Up in the mountains',
    category: 'adventures',
    rotation: -1.5,
    tapeStyle: 'sage',
    sticker: 'flower',
    aspect: 'landscape',
  },
  {
    id: 'mountain-fence',
    src: '/photos/mountain-fence.jpg',
    title: 'Turning Heads & Turning 16',
    caption: 'Tall misty peaks behind you and a whole big, bright future waiting right ahead.',
    date: 'Trip Memory',
    location: 'White picket fence',
    category: 'adventures',
    rotation: 2.3,
    tapeStyle: 'kraft',
    sticker: 'star',
    aspect: 'portrait',
  },
];

// Film strip highlights in Section B (uses IDs from SCRAPBOOK_PHOTOS)
export const FILM_STRIP_IDS = ['baby-birthday', 'little-knight', 'riverside-bloom', 'sisters-together'];

// -------------------------------------------------------------------------
// 3. THE BIRTHDAY LETTER (Section C)
//    Edit any paragraph below to make it 100% yours!
// -------------------------------------------------------------------------
export const BIRTHDAY_LETTER = {
  dateLabel: 'December 27 • On your 16th Birthday',
  greeting: 'My dearest Piyuuu,',
  paragraphs: [
    'Happy, happy 16th birthday, my little sunshine. I still catch myself blinking twice because it feels like yesterday you were sitting at the dining table in a tiny party hat, blinking at glowing candles on your birthday cake.',
    'Watching you grow into the kind, funny, bright, and wonderfully yourself young woman you are today has been the greatest gift of my life. Even on the loud days when we bicker over the smallest things, you are still the very first person I want to tell everything to.',
    'Thank you for all our silly inside jokes, our shared playlists, the quiet car rides, the borrowed outfits, and the way you instantly make every room warmer just by walking into it.',
    'As you step into sixteen, I hope you always know how deeply loved you are. Chase every daydream, laugh until your stomach hurts, take the scenic route, and never let the world shrink your big, gentle heart. Whenever things feel heavy, I am always right beside you.',
    'You will always, always be my baby sister — my forever favourite person in every lifetime.',
  ],
  closing: 'With all the love in my heart,',
  signature: 'Your big sister',
  postscript: 'P.S. Don’t forget to open all 16 little notes and every single gift box below! ♡',
};

// -------------------------------------------------------------------------
// 4. 16 THINGS I LOVE ABOUT YOU (Section D)
//    Replace any placeholder message with your own personal memories & jokes!
// -------------------------------------------------------------------------
export const SIXTEEN_THINGS: LoveReason[] = [
  {
    number: 1,
    title: 'Your contagious laugh',
    message: 'The way one tiny giggle from you turns into both of us crying laughing in five seconds flat.',
    stamp: 'sparkle',
    tint: 'peach',
  },
  {
    number: 2,
    title: 'Your gentle heart',
    message: 'You care so deeply about the people you love — even when you try to act all cool about it.',
    stamp: 'heart',
    tint: 'cream',
  },
  {
    number: 3,
    title: 'Our secret eye contact',
    message: 'We can have an entire ten-minute conversation across a crowded room with just one look.',
    stamp: 'star',
    tint: 'sage',
  },
  {
    number: 4,
    title: 'Your glowing style',
    message: 'Whether it’s traditional kurtis or a mountain sweater, you always look effortlessly lovely.',
    stamp: 'bow',
    tint: 'butter',
  },
  {
    number: 5,
    title: 'Your quiet bravery',
    message: 'You face new chapters with so much grace, even on days when you’re secretly nervous.',
    stamp: 'leaf',
    tint: 'sage',
  },
  {
    number: 6,
    title: 'Little Piyuuu energy',
    message: 'You still have that same sparkle and curious soul from the kid who posed beside the knight.',
    stamp: 'flower',
    tint: 'cream',
  },
  {
    number: 7,
    title: 'You’re my safe space',
    message: 'No matter how weird, tired, or dramatic my day is, talking to you makes everything lighter.',
    stamp: 'heart',
    tint: 'peach',
  },
  {
    number: 8,
    title: 'Your dreamy eye for beauty',
    message: 'You notice pretty skies, cute corners, soft sunlight, and all the little details worth keeping.',
    stamp: 'sparkle',
    tint: 'butter',
  },
  {
    number: 9,
    title: 'Best travel buddy ever',
    message: 'Mountains, rivers, long drives, and snacks — every trip is ten times better with you beside me.',
    stamp: 'leaf',
    tint: 'cream',
  },
  {
    number: 10,
    title: 'Your honest advice',
    message: 'You tell me the truth kindly, even when I need a gentle reality check about my choices.',
    stamp: 'star',
    tint: 'sage',
  },
  {
    number: 11,
    title: 'Our late-night talks',
    message: 'Somehow the best conversations always happen when we’re supposed to be asleep an hour ago.',
    stamp: 'bow',
    tint: 'peach',
  },
  {
    number: 12,
    title: 'Your creative spark',
    message: 'The way you bring warmth, thought, and your own cute touch into everything you make.',
    stamp: 'flower',
    tint: 'butter',
  },
  {
    number: 13,
    title: 'Your loyalty',
    message: 'When you’re in someone’s corner, you’re there wholeheartedly — and I’m so lucky you’re in mine.',
    stamp: 'heart',
    tint: 'sage',
  },
  {
    number: 14,
    title: 'Your effortless humour',
    message: 'The funniest one-liners always come out of nowhere when nobody is expecting them.',
    stamp: 'sparkle',
    tint: 'cream',
  },
  {
    number: 15,
    title: 'How proud I am of you',
    message: 'Every single step you take, every dream you build — I’ll always be your loudest cheerleader.',
    stamp: 'star',
    tint: 'peach',
  },
  {
    number: 16,
    title: 'Simply being you',
    message: 'I wouldn’t trade a single second of growing up as your sister. Sixteen looks pure magic on you!',
    stamp: 'bow',
    tint: 'butter',
  },
];

// -------------------------------------------------------------------------
// 5. LITTLE GIFT BOXES (Section E)
// -------------------------------------------------------------------------
export const GIFT_SURPRISES: GiftSurprise[] = [
  {
    id: 'sister-date',
    label: 'Gift No. 1',
    ribbonColor: 'peach',
    tag: 'Sister Voucher',
    title: 'One Café & Shopping Date On Me',
    message:
      'Good for your favourite iced drink, dessert of your choice, cute stationery browsing, and unlimited photos taken by your personal photographer (me).',
    voucherCode: 'PIYUUU-SWEET-16',
    emoji: '☕',
  },
  {
    id: 'throwback-treasure',
    label: 'Gift No. 2',
    ribbonColor: 'sage',
    tag: 'Hidden Keepsake',
    title: 'My Favourite Throwback Of You',
    message:
      'Remember this little birthday queen? Somehow you got even sweeter, prettier, and way cooler — and still look adorable in every birthday photo.',
    imageSrc: '/photos/baby-birthday.jpg',
    emoji: '🎂',
  },
  {
    id: 'midnight-pass',
    label: 'Gift No. 3',
    ribbonColor: 'butter',
    tag: 'VIP Pass',
    title: 'Midnight Snack & Movie Night Pass',
    message:
      'Redeemable anytime! You pick the comfort movie, I bring the blankets and snacks, and I promise not to fall asleep during the first twenty minutes.',
    voucherCode: 'COZY-NIGHT-2026',
    emoji: '🎬',
  },
  {
    id: 'sixteen-wish',
    label: 'Gift No. 4',
    ribbonColor: 'cocoa',
    tag: 'A Promise',
    title: 'One Big Year-16 Promise',
    message:
      'Whenever you need someone to listen, hype you up, share clothes, rescue you from an awkward plan, or hug it out — I’m always one call away.',
    emoji: '💌',
  },
];

// -------------------------------------------------------------------------
// 6. FAVOURITE SOUNDTRACK NOTES (Music Corner)
// -------------------------------------------------------------------------
export const DEDICATED_TRACKS: TrackItem[] = [
  {
    title: 'Sweet Sixteen Music Box',
    artist: 'Built-in Lullaby',
    note: 'Add your favourite song as public/music/song.mp3',
    duration: 'Loop',
  },
  {
    title: 'Golden Hour Drive',
    artist: 'Placeholder Track 02',
    note: 'Replace with the song you both scream-sing in the car',
    duration: '3:28',
  },
  {
    title: 'Little Sister Magic',
    artist: 'Placeholder Track 03',
    note: 'Replace with a soft song that reminds you of Piyuuu',
    duration: '4:05',
  },
];

// -------------------------------------------------------------------------
// 7. FINAL BIRTHDAY MESSAGE (Section F / Closing)
// -------------------------------------------------------------------------
export const FINAL_MESSAGE = {
  heading: 'Here’s to sixteen sparkling years',
  quote:
    'To my forever favourite girl, no matter how old you get, you’ll always be my little one. I hope your 16th year is as beautiful and special as you are. I love you endlessly!',
  caption: 'Make a wish, close your eyes, and tap the cake to blow out your candles ♡',
  wishedText: 'Wish sealed in the stars! May every single dream of yours bloom this year, Piyuuu. ✨',
};
