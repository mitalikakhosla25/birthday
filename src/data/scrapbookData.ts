// =========================================================================
//  EDIT THIS FILE TO PERSONALISE PIYUUU'S 16TH BIRTHDAY SCRAPBOOK!
//  Saara text, photos, captions, letter, 16 notes, gifts, songs aur
//  final message yahin se easily change kar sakti ho.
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
  openingTagline: 'Sirf tumhare liye ek chhota sa surprise…',
  openingSubtitle:
    '16 saal ki masti, hansi, thodi nok-jhok aur meri zindagi ki sabse pyaari insaan hone ke naam.',
  heroSubtitle:
    'Ye chhota sa digital scrapbook maine pure pyaar se banaya hai — humari photos, purani yaadein, chhoti-chhoti baatein aur woh saari feelings jo bolne mein thodi sharm aati hai. Happy Sweet 16, jaan!',
  senderSignature: 'Hamesha tumhari, Didi',
  senderShort: 'Pyaar se, Didi',
  // Custom MP3 song yahan daalo: public/music/song.mp3
  musicFilePath: '/music/song.mp3',
  featuredSong: {
    title: 'Sweet 16 Music Box',
    artist: 'Sirf Piyuuu ke liye (apna song bhi daal sakti ho!)',
    dedication:
      'Ye pyari si dhun mujhe humari long drives, tumhari crazy hansi aur un sab afternoons ki yaad dilati hai jo kabhi khatam nahi honi chahiye thi.',
  },
};

// -------------------------------------------------------------------------
// 2. PHOTOGRAPHS & MEMORIES (Ab total 12 yaadein!)
// -------------------------------------------------------------------------
export const SCRAPBOOK_PHOTOS: ScrapbookPhoto[] = [
  {
    id: 'baby-birthday',
    src: '/photos/baby-birthday.jpg',
    title: 'You will forever be my baby',
    caption: 'Ye chhoti si birthday hat aur badi-badi curious aankhein… meri sabse cute baby girl!',
    date: 'Purani Yaad',
    location: 'Ghar pe',
    category: 'childhood',
    rotation: 2.3,
    tapeStyle: 'butter',
    sticker: 'star',
    aspect: 'portrait',
  },
  {
    id: 'sisters-together',
    src: '/photos/sisters-together.jpg',
    title: 'Meri Forever Favourite Insaan',
    caption: 'Tum kitni bhi badi ho jao, tumhare saath khade hoke hamesha ghar jaisa lagta hai.',
    date: 'Fav Frame',
    location: 'Tayaar-shayaar',
    category: 'together',
    rotation: -2.1,
    tapeStyle: 'peach',
    sticker: 'heart',
    aspect: 'portrait',
  },
  {
    id: 'us-childhood',
    src: '/photos/us.jpg',
    title: 'Chhotu Si Jodi, Hamesha Wali',
    caption: 'Sofa pe peace signs, zero tension, aur wohi purana bonding… kuch bhi nahi badla yaar!',
    date: 'Bachpan Throwback',
    location: 'Apna sofa',
    category: 'together',
    rotation: -2.4,
    tapeStyle: 'butter',
    sticker: 'heart',
    aspect: 'portrait',
  },
  {
    id: 'rabbit-hug',
    src: '/photos/rabbit.jpg',
    title: 'Fluffy Bunny & Cutie Piyu',
    caption: 'Itna bada white rabbit pakad ke bhi itni pyari smile — do-do cuties ek hi frame mein!',
    date: 'Cute Throwback',
    location: 'Garden outing',
    category: 'childhood',
    rotation: 1.9,
    tapeStyle: 'sage',
    sticker: 'flower',
    aspect: 'portrait',
  },
  {
    id: 'suit-rooftop',
    src: '/photos/suit.jpg',
    title: 'Desi Girl Vibes ✨',
    caption: 'Ye navy blue suit, khule baal aur rooftop wali vibe… nazar na lage meri behna ko!',
    date: 'Pretty Click',
    location: 'Chhat pe',
    category: 'adventures',
    rotation: -1.7,
    tapeStyle: 'peach',
    sticker: 'bow',
    aspect: 'portrait',
  },
  {
    id: 'sc-goofy',
    src: '/photos/sc.jpg',
    title: 'Humara Full Pagalpanti Mode',
    caption: 'Ajeeb shakal, heart crown filter aur unlimited nautanki — bina filter wali dosti sirf aisi hoti hai!',
    date: 'Crazy Selfie',
    location: 'Pagalpan HQ',
    category: 'together',
    rotation: 2.2,
    tapeStyle: 'kraft',
    sticker: 'star',
    aspect: 'landscape',
  },
  {
    id: 'riverside-bloom',
    src: '/photos/riverside-bloom.jpg',
    title: 'Pahad, Paani Aur Sunshine',
    caption: 'Pink shirt, thandi hawa aur nadi ke kinare woh sukoon bhari smile — bilkul postcard jaisi.',
    date: 'Mountain Trip',
    location: 'Nadi ke paas',
    category: 'adventures',
    rotation: -1.9,
    tapeStyle: 'sage',
    sticker: 'flower',
    aspect: 'portrait',
  },
  {
    id: 'sunset-swing',
    src: '/photos/sunset-swing.jpg',
    title: 'Shaam Ka Sukoon',
    caption: 'Pichhe sunset wala aasman aur beech mein meri shaant, dreamy si Piyuuu.',
    date: 'Golden Hour',
    location: 'Valley view',
    category: 'adventures',
    rotation: 2.0,
    tapeStyle: 'kraft',
    sticker: 'bow',
    aspect: 'portrait',
  },
  {
    id: 'little-knight',
    src: '/photos/little-knight.jpg',
    title: 'Sabse Brave Chhotu Knight',
    caption: 'Itni si age mein bhi full boss-lady energy — bina dare seedha armor ke saath pose!',
    date: 'Little Piyuuu',
    location: 'Museum trip',
    category: 'childhood',
    rotation: -2.5,
    tapeStyle: 'butter',
    sticker: 'stamp',
    aspect: 'portrait',
  },
  {
    id: 'mountain-sunglasses',
    src: '/photos/mountain-sunglasses.jpg',
    title: 'Pahadon Ki Sabse Cool Girl',
    caption: 'Shades on, full vacation mood, aur green-green pahad — ekdum heroines wali feel!',
    date: 'Summer Trip',
    location: 'Cottage view',
    category: 'adventures',
    rotation: 1.8,
    tapeStyle: 'peach',
    sticker: 'leaf',
    aspect: 'landscape',
  },
  {
    id: 'windy-smile',
    src: '/photos/windy-smile.jpg',
    title: 'Hawa Aur Woh Pyari Hansi',
    caption: 'Baalon mein hawa aur bilkul asli candid smile — meri sabse favourite photo vibes.',
    date: 'Candid Click',
    location: 'Pahadon mein',
    category: 'adventures',
    rotation: -1.6,
    tapeStyle: 'sage',
    sticker: 'flower',
    aspect: 'landscape',
  },
  {
    id: 'mountain-fence',
    src: '/photos/mountain-fence.jpg',
    title: '16 Saal Ki Chamak',
    caption: 'Pichhe unche pahad aur aage tumhare liye ek puri khoobsurat duniya intezaar kar rahi hai.',
    date: 'Trip Memory',
    location: 'White fence',
    category: 'adventures',
    rotation: 2.2,
    tapeStyle: 'kraft',
    sticker: 'star',
    aspect: 'portrait',
  },
];

// Film strip highlights in Section B (uses IDs from SCRAPBOOK_PHOTOS)
export const FILM_STRIP_IDS = ['baby-birthday', 'us-childhood', 'rabbit-hug', 'sc-goofy'];

// -------------------------------------------------------------------------
// 3. THE BIRTHDAY LETTER (Section C)
// -------------------------------------------------------------------------
export const BIRTHDAY_LETTER = {
  dateLabel: '27 December • Tumhare 16th Birthday par',
  greeting: 'Meri pyaari si Piyuuu,',
  paragraphs: [
    'Happy, happy 16th birthday meri sunshine! Sach bataun toh yakeen hi nahi hota ki tum 16 ki ho gayi. Aisa lagta hai abhi kal ki hi baat hai jab tum chhoti si birthday hat pehen kar cake ki candles ko dekhti rehti thi, aur hum dono sofa pe baith kar peace signs bana kar photos khinchwati thi.',
    'Tumhe itni pyaari, funny, samajhdar aur khubsurat bante dekhna meri zindagi ka sabse accha gift raha hai. Chahe hum kitna bhi lad lein ya ek-dusre ke kapde utha lein — mere din ki har chhoti-badi baat sabse pehle tumhe batane ka hi mann karta hai.',
    'Thank you yaar — un saare inside jokes ke liye, late-night baaton ke liye, ajeeb Snapchat selfies ke liye, aur bas mere saath hamesha rehne ke liye. Tum jis room mein jaati ho, wahan khud-ba-khud warmth aur khushi aa jaati hai.',
    'Is 16th year mein meri bas itni si dua hai ki tum hamesha khul ke haso, bade-bade sapne dekho, bina dare aage badho, aur kabhi apna yeh pyara sa dil mat chhota karna. Jab bhi thoda heavy lage, yaad rakhna tumhari Didi hamesha tumhare ekdum side mein khadi hai.',
    'Chahe tum kitni bhi badi ho jao — tum hamesha meri chhoti baby sister aur meri sabse favourite insaan rahogi.',
  ],
  closing: 'Dher saare pyaar aur jhappiyon ke saath,',
  signature: 'Tumhari Didi',
  postscript: 'P.S. Neeche ke 16 notes aur chaaron gift boxes kholna mat bhoolna! ♡',
};

// -------------------------------------------------------------------------
// 4. 16 THINGS I LOVE ABOUT YOU (Section D)
// -------------------------------------------------------------------------
export const SIXTEEN_THINGS: LoveReason[] = [
  {
    number: 1,
    title: 'Tumhari pagal si hansi',
    message: 'Ek chhoti si giggle aur 5 second mein hum dono has-has ke lotpot ho jaati hain.',
    stamp: 'sparkle',
    tint: 'peach',
  },
  {
    number: 2,
    title: 'Tumhara saaf sa dil',
    message: 'Chahe jitna bhi cool ban lo, tum apno ki dil se fikar karti ho — aur woh sabko dikhta hai.',
    stamp: 'heart',
    tint: 'cream',
  },
  {
    number: 3,
    title: 'Humara eye-contact code',
    message: 'Bina ek word bole sirf ek look mein puri 10-minute ki gossip exchange ho jaati hai.',
    stamp: 'star',
    tint: 'sage',
  },
  {
    number: 4,
    title: 'Tumhari pyaari si vibe',
    message: 'Navy blue suit ho ya mountain wala outfit, tum har look mein ekdum stunning lagti ho.',
    stamp: 'bow',
    tint: 'butter',
  },
  {
    number: 5,
    title: 'Tumhari himmat',
    message: 'Nayi cheezein aur challenges tum itni grace se handle karti ho — I’m always so proud.',
    stamp: 'leaf',
    tint: 'sage',
  },
  {
    number: 6,
    title: 'Chhotu Piyuuu energy',
    message: 'Woh knight ke saath pose karne wali aur rabbit pakadne wali cutie aaj bhi tumhare andar hai.',
    stamp: 'flower',
    tint: 'cream',
  },
  {
    number: 7,
    title: 'Mera safe space',
    message: 'Din kitna bhi thakane wala ya ajeeb ho, tumse baat karke sab halka lagne lagta hai.',
    stamp: 'heart',
    tint: 'peach',
  },
  {
    number: 8,
    title: 'Chhoti khushiyon ki qadar',
    message: 'Sunset, acchi coffee, pyaare phool, soft skies — tum sab chhoti aesthetic cheezein notice karti ho.',
    stamp: 'sparkle',
    tint: 'butter',
  },
  {
    number: 9,
    title: 'Best trip partner ever',
    message: 'Pahad, nadi, gaane aur snacks — tumhare bina koi trip utni mazedaar lagti hi nahi.',
    stamp: 'leaf',
    tint: 'cream',
  },
  {
    number: 10,
    title: 'Tumhari seedhi advice',
    message: 'Jab mujhe reality check chahiye hota hai, tum pyaar se ekdum sach bol deti ho.',
    stamp: 'star',
    tint: 'sage',
  },
  {
    number: 11,
    title: 'Late-night gup-shup',
    message: 'Sone ke time hi humari sabse gehri aur sabse funny baatein shuru hoti hain!',
    stamp: 'bow',
    tint: 'peach',
  },
  {
    number: 12,
    title: 'Humari goofy selfies',
    message: 'Heart crown filters, ajeeb munh banana aur zero judgement — best memories ever.',
    stamp: 'flower',
    tint: 'butter',
  },
  {
    number: 13,
    title: 'Tumhari loyalty',
    message: 'Jiske saath hoti ho dil se hoti ho — aur main bohot lucky hoon ki tum meri side pe ho.',
    stamp: 'heart',
    tint: 'sage',
  },
  {
    number: 14,
    title: 'Achanak wale jokes',
    message: 'Tumhare random one-liners bilkul out of nowhere aake mood instant better kar dete hain.',
    stamp: 'sparkle',
    tint: 'cream',
  },
  {
    number: 15,
    title: 'Main tumhari sabse badi fan hoon',
    message: 'Tumhare har chhote-bade sapne ke liye sabse zor se taali main hi bajane wali hoon.',
    stamp: 'star',
    tint: 'peach',
  },
  {
    number: 16,
    title: 'Bas tum, jaise tum ho',
    message: 'Main kisi bhi lifetime mein sirf tumhari hi badi behan banna chahungi. Happy Sweet 16, jaan!',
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
    title: 'Ek Café & Shopping Date Meri Taraf Se',
    message:
      'Tumhari favourite cold coffee, dessert, cute stationery/jhumka shopping, aur unlimited photos — full photographer duty meri!',
    voucherCode: 'PIYUUU-SWEET-16',
    emoji: '☕',
  },
  {
    id: 'throwback-treasure',
    label: 'Gift No. 2',
    ribbonColor: 'sage',
    tag: 'Pyari Yaad',
    title: 'Humari Sabse Cute Bachpan Wali Photo',
    message:
      'Dekho hum dono kitni chhoti aur adorable thi! Time kitni jaldi nikal gaya, par yeh bonding kabhi nahi badli.',
    imageSrc: '/photos/us.jpg',
    emoji: '🫶',
  },
  {
    id: 'midnight-pass',
    label: 'Gift No. 3',
    ribbonColor: 'butter',
    tag: 'VIP Pass',
    title: 'Midnight Snack & Movie Night Pass',
    message:
      'Kabhi bhi redeem kar lo! Movie tum choose karogi, snacks aur blankets mere, aur promise pehle 20 min mein nahi soungi.',
    voucherCode: 'COZY-NIGHT-2026',
    emoji: '🎬',
  },
  {
    id: 'sixteen-wish',
    label: 'Gift No. 4',
    ribbonColor: 'cocoa',
    tag: 'Ek Vaada',
    title: '16th Year Ke Liye Mera Promise',
    message:
      'Jab bhi kuch bolna ho, rona ho, ghoomna ho, kapde chahiye hon ya bas hug chahiye ho — Didi hamesha sirf ek call door hai.',
    emoji: '💌',
  },
];

// -------------------------------------------------------------------------
// 6. FAVOURITE SOUNDTRACK NOTES (Music Corner)
// -------------------------------------------------------------------------
export const DEDICATED_TRACKS: TrackItem[] = [
  {
    title: 'Sweet 16 Music Box',
    artist: 'Built-in Lullaby',
    note: 'Apna pasandida song daalne ke liye public/music/song.mp3 add karo',
    duration: 'Loop',
  },
  {
    title: 'Gaadi Wale Gaane',
    artist: 'Playlist Track 02',
    note: 'Woh gaana jo hum dono full volume pe gaate hain',
    duration: '3:28',
  },
  {
    title: 'Meri Chhoti Piyuuu',
    artist: 'Playlist Track 03',
    note: 'Ek soft si dhun jo tumhari yaad dilaye',
    duration: '4:05',
  },
];

// -------------------------------------------------------------------------
// 7. FINAL BIRTHDAY MESSAGE (Section F / Closing)
// -------------------------------------------------------------------------
export const FINAL_MESSAGE = {
  heading: '16 saal ki yeh khoobsurat shuruat',
  quote:
    'Meri forever favourite ladki, tum chahe kitni bhi badi ho jao, mere liye hamesha meri chhoti si baby rahogi. Dua hai ki tumhara 16th year utna hi khoobsurat aur special ho jitni tum ho. I love you endlessly!',
  caption: 'Aankhein band karo, wish maango aur cake pe tap karke candles bujha do ♡',
  wishedText: 'Wish taaron tak pahunch gayi! Tumhara har sapna poora ho, Piyuuu! ✨',
};
