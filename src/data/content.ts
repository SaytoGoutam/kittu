export interface MemoryPhoto {
  id: string;
  src: string;
  title: string;
  hinglishBefore: string;
  caption: string;
  description: string;
  mood: string;
  objectPosition?: string;
}

export interface CinematicScene {
  id: number;
  label: string;
  title: string;
  primaryText: string;
  secondaryText?: string;
  poeticLine?: string;
  accent: string;
}

export interface ShayariCardItem {
  id: string;
  tag: string;
  title: string;
  lines: string[];
  translationOrNote?: string;
  featuredQuote?: string;
}

export interface OpenWhenItem {
  id: string;
  title: string;
  subtitle: string;
  salutation: string;
  paragraphs: string[];
  closing: string;
}

export interface SevenDayItem {
  day: number;
  title: string;
  badge: string;
  headline: string;
  body: string[];
  actionHint?: string;
}

export interface SongTrack {
  id: string;
  title: string;
  artist: string;
  audioSrc?: string;
  searchQuery: string;
  note: string;
  albumGradient: string;
  accentHex: string;
  tempoBpm: number;
  scaleNotes: number[];
  isBeautyQuoteTrack?: boolean;
}

export interface HiddenNote {
  id: string;
  locationLabel: string;
  message: string;
}

export const MEMORIES: MemoryPhoto[] = [
  {
    id: 'memory-01',
    src: 'photos/photo-01.jpg',
    title: 'Midnight Blue Grace',
    mood: 'Mera Favourite Nazara',
    objectPosition: 'object-top',
    hinglishBefore:
      '“Jab tum yun mud kar dekhti ho na Kittu, toh waqt wahin tham sa jaata hai… aur dil bas tumhara hi naam leta hai.”',
    caption: 'My favourite view will always be you.',
    description: '',
  },
  {
    id: 'memory-02',
    src: 'photos/photo-02.jpg',
    title: 'Sunlit Gold & Sapphire Sky',
    mood: 'Woh Pyaari Si Smile',
    objectPosition: 'object-top',
    hinglishBefore:
      '“Teri yeh halki si muskaan aur jhumkon ki chamak, mere har aam din ko bhi khaas bana deti hai.”',
    caption: 'One picture, a thousand feelings.',
    description: '',
  },
  {
    id: 'memory-03',
    src: 'photos/photo-03.jpg',
    title: 'Our Forever Handwritten Promise',
    mood: 'Goutam & Payal — Gp.. ❤️',
    objectPosition: 'object-center',
    hinglishBefore:
      '“Kagaz par likhe yeh chand lafz nahi, mere liye poori zindagi ka bharosa hain — Gp.. ❤️ hamesha saath.”',
    caption: 'Some moments deserve to stay forever.',
    description: '',
  },
  {
    id: 'memory-04',
    src: 'photos/photo-04.jpg',
    title: 'Royal Turquoise Serenity',
    mood: 'Kittu Ka Noor',
    objectPosition: 'object-top',
    hinglishBefore:
      '“Aasmani rang mein saji meri Payal bilkul kisi rajkumari si lagti hai… bas nazrein hatane ka mann hi nahi karta.”',
    caption: 'Every little memory with you is special.',
    description: '',
  },
  {
    id: 'memory-05',
    src: 'photos/photo-05.jpg',
    title: 'Crimson Blossom Charm',
    mood: 'Sukoon & Saadgi',
    objectPosition: 'object-top',
    hinglishBefore:
      '“Laal saree mein yeh saadgi aur hothon ki pyari si hansi, dil ke har kone mein ghar jaisa sukoon bhar deti hai.”',
    caption: 'My favourite view will always be you.',
    description: '',
  },
  {
    id: 'memory-06',
    src: 'photos/photo-06.jpg',
    title: 'Blush Pink Sunshine',
    mood: 'Dhoop & Gulabi Andaaz',
    objectPosition: 'object-top',
    hinglishBefore:
      '“Dhoop mein chamakta tumhara yeh gulabi andaaz, mere saare khwabon se bhi zyada khoobsurat hai.”',
    caption: 'One picture, a thousand feelings.',
    description: '',
  },
  {
    id: 'memory-07',
    src: 'photos/photo-07.jpg',
    title: 'Quiet Comfort & Pure Grace',
    mood: 'Sacchi Saadgi',
    objectPosition: 'object-top',
    hinglishBefore:
      '“Bina kisi dikhawe ke, apni isi pyaari si saadgi mein tum duniya ki sabse khoobsurat ladki lagti ho.”',
    caption: 'Every little memory with you is special.',
    description: '',
  },
  {
    id: 'memory-08',
    src: 'photos/photo-08.jpg',
    title: 'Little Panda Innocence',
    mood: 'Cutest Mood',
    objectPosition: 'object-top',
    hinglishBefore:
      '“Black and white tasveer mein bhi tumhari masoomiyat ke saare rang saaf dikhte hain, meri cute Kittu.”',
    caption: 'Some moments deserve to stay forever.',
    description: '',
  },
  {
    id: 'memory-09',
    src: 'photos/photo-09.jpg',
    title: 'Ivory Petals & Mehndi',
    mood: 'Pyaara Sa Ehsaas',
    objectPosition: 'object-top',
    hinglishBefore:
      '“Haathon mein rachi mehndi aur safed suit par gulabi phool… bilkul meri Payal ke dil ki tarah saaf aur pyara.”',
    caption: 'Every little memory with you is special.',
    description: '',
  },
  {
    id: 'memory-10',
    src: 'photos/photo-10.jpg',
    title: 'Morning Sky & Marigold Glow',
    mood: 'Dua & Dhoop',
    objectPosition: 'object-top',
    hinglishBefore:
      '“Mandir ke paas, subah ki dhoop mein saji meri Kittu bilkul kisi qubool hui dua jaisi lagti hai.”',
    caption: 'My favourite view will always be you.',
    description: '',
  },
];

export const CINEMATIC_SCENES: CinematicScene[] = [
  {
    id: 1,
    label: 'Scene 01 · Shuruaat',
    title: 'Written in Destiny',
    primaryText:
      'Kuch log zindagi mein bas ittefaq se aa jaate hain, par kuch log aake yakeen dila dete hain ki har cheez kisi wajah se hoti hai.',
    secondaryText:
      'Tumhare aane se pehle din bas calendar par guzarte the, par jab se tum meri zindagi mein aayi ho Payal, har chhota sa lamha dil ke kareeb lagta hai.',
    accent: 'Prologue · 2026 Se Hamesha',
  },
  {
    id: 2,
    label: 'Scene 02 · Tumhari Khoobsurati',
    title: 'More Than What Eyes Can See',
    primaryText:
      'Tum sirf isliye khoobsurat nahi ho ki tum har saree ya simple suit mein itni pyaari lagti ho, Kittu—balki tumhari yeh masoomiyat, tumhari pyaari muskaan, chhoti-chhoti aadatein aur tumhara saaf dil sabse khaas hai.',
    secondaryText:
      'Chhoti chhoti baaton par tumhari aankhon ka chamakna, tumhari aawaz ki narmi, aur bas tumhara paas hona—woh sukoon mujhe kahin aur nahi milta.',
    poeticLine: 'How should I explain beauty... Akasamlo Oka Tara.',
    accent: 'Chapter I · Kittu Ki Saadgi',
  },
  {
    id: 3,
    label: 'Scene 03 · Chhoti Yaadein',
    title: 'Where My Heart First Fell',
    primaryText:
      '“Mujhe usse tab pyaar hua tha jab woh school uniform mein thi. Thode bikhre hue baal, bhaari sa school bag aur bina kisi wajah ke chhoti chhoti baaton par hasna...”',
    accent: 'Chapter II · School Uniform Wali Yaad',
  },
  {
    id: 4,
    label: 'Scene 04 · Dil Ki Shayari',
    title: 'Words From My Soul',
    primaryText: '“Hum jo mile tumse Itefaaq thodi hai...”',
    secondaryText:
      'Milna toh likha tha taqdeer ke kisi pyare panne par—kyunki tumhari ek muskaan par poori duniya haar jaana, koi aam baat thodi hai.',
    poeticLine: 'SOULMATE ❤️ ... I LOVE YOU SO MUCHHHHH!!',
    accent: 'Chapter III · Dil Se Likhe Alfaaz',
  },
  {
    id: 5,
    label: 'Scene 05 · Mera Wada',
    title: 'Every Season With You',
    primaryText:
      'Ek aur naya saal aa raha hai, par mere har saal ka sabse favourite hissa hamesha sirf tum rahogi.',
    secondaryText:
      'Khamosh raatein hon, humari silly hasi ho, ya koi mushkil waqt—tumhare uss note ki tarah hamesha har haal mein saath rehna hai.',
    accent: 'Chapter IV · Gp.. ❤️',
  },
  {
    id: 6,
    label: 'Scene 06 · Nayi Shuruaat',
    title: 'A New Chapter Begins',
    primaryText: 'Naya Saal 2027. Nayi yaadein. Naye khwab. Wahi insaan. Wahi pyaar. Sirf TUM. ❤️',
    secondaryText:
      '365 aur din apni Kittu ke saath hasne ke, bina kisi filter ke baatein karne ke, aur har din tumse thoda aur pyaar karne ke.',
    accent: 'Finale · 365 Aur Din Tumhare Saath',
  },
];

export const HEART_LETTERS = {
  beforeNewYear: {
    title: 'A Letter Before the New Year',
    salutation: 'To My Favourite Person ❤️',
    paragraphs: [
      'Ek naye saal mein kadam rakhne se pehle, main bas dil se thank you bolna chahta hoon.',
      'Thank you meri zindagi mein aane ke liye. Mujhe hasane ke liye, samajhne ke liye, mera saath dene ke liye aur itna pyaar aur care karne ke liye.',
      'Thank you uss waqt bhi mere saath khade rehne ke liye jab sab kuch theek nahi hota.',
      'Tum mere liye kitni khaas ho, yeh shabdon mein kabhi bayaan nahi ho sakta.',
      'Mujhe nahi pata aane wala saal humare liye kya laayega, par itna zaroor pata hai—mujhe tumhare saath aur yaadein banani hain, aur hasna hai, aur woh silly baatein aur khoobsurat lamhe jeene hain.',
      'Meri har aam si subah aur shaam ka sabse pyara hissa sirf tum ho, Kittu.',
    ],
    signature: 'I LOVE YOU SO MUCHHHHH!! ❤️',
  },
  supportiveLetter: {
    title: 'Whenever Your Days Feel Heavy',
    salutation: 'Meri Kittu Ke Liye, Hamesha 🫶🏻',
    paragraphs: [
      'I hope whenever your eyes gets heavy, ya jab bhi koi lamba din tumhein thaka de aur dil thoda bhaari lage, toh bas itna yaad rakhna ki tumhein kabhi kuch akela nahi jhelna hai.',
      'Tum bina soche apni saari thakaan aur tension mere paas rakh kar sukoon pa sakti ho. Jaise tumhare haath ke likhe note mein likha hai—“always with you in your toughest situation”—main hamesha tumhare saath khada hoon, tumhari har baat sunne aur tumhari smile bachane ke liye.',
      'Jis din mood thoda low bhi ho na, tab bhi tum meri sabse chamakti hui tara ho. Bas ek gehri saans lo, aur yaad rakho ki tum mere liye kitni keemti ho.',
    ],
    signature: 'Hamesha tumhara, har khushi aur har mushkil mein ❤️',
  },
  soulmateNote: {
    title: 'A Note for My Soulmate',
    salutation: 'Meri Pyari Payal ❤️',
    paragraphs: [
      'SOULMATE ❤️ ... I LOVE YOU SO MUCHHHHH!!',
      'How should I explain beauty... Akasamlo Oka Tara.',
      'Is poori duniya ke hazaaron chehron mein mere dil ne sirf tumhein chuna hai, aur har chhoti hasi, har message aur har dua mein sirf tumhein hi maangta hai.',
    ],
    signature: 'Hamesha meri favourite human, Kittu ❤️',
  },
};

export const HINGLISH_LOVE_LINES = [
  {
    id: 'hl-1',
    hinglish: '“Tum meri zindagi ki woh subah ho Kittu, jiske baad kisi aur roshni ki zaroorat nahi rehti.”',
    meaning: 'Tumhare hone se hi mera har din roshan aur sukoon bhara lagta hai.',
  },
  {
    id: 'hl-2',
    hinglish: '“Bheed mein hazaaron chehre hote hain, par meri nazar sirf apni Payal ko dhoondhti hai.”',
    meaning: 'Chahe duniya kahin bhi ho, mera dil aur meri nazrein sirf tum par aake rukti hain.',
  },
  {
    id: 'hl-3',
    hinglish: '“Tumhare saath bitaya ek chhota sa pal bhi, mere poore saal ki sabse keemti yaad ban jaata hai.”',
    meaning: 'Bas tumhara saath ho, toh aam se lamhe bhi zindagi bhar ke liye khaas ban jaate hain.',
  },
  {
    id: 'hl-4',
    hinglish: '“Chahe saal badle ya waqt, mera haath aur mera dil hamesha sirf tumhara rahega.”',
    meaning: '2026 ho, 2027 ho ya poori zindagi—mera bharosa aur saath kabhi nahi badlega.',
  },
  {
    id: 'hl-5',
    hinglish: '“Jab tum bina wajah muskurati ho na, tab lagta hai maine poori duniya jeet li hai.”',
    meaning: 'Tumhari ek chhoti si hansi meri saari thakaan pal bhar mein mita deti hai.',
  },
  {
    id: 'hl-6',
    hinglish: '“Har dua mein bas ek hi khwahish hai—2027 mein bhi meri Kittu hamesha khush aur mere paas rahe.”',
    meaning: 'Naye saal mein sirf ek hi aarzoo hai: tumhara chehra hamesha yun hi khilta rahe.',
  },
];

export const LITTLE_REMINDERS: string[] = [
  'Hey Kittu, aaj muskurayi ki nahi? Kyunki tumhari muskaan hi mera sabse pyara sukoon hai.',
  'Din kitna bhi busy kyun na ho, mere dil ka sabse pehla aur sabse pyara khayal sirf tum hoti ho.',
  'Ek pyaari si yaad Payal ke liye: tum jaisi ho bilkul perfect ho, aur bina kisi shart ke bohot zyada loved ho.',
  'Jab bhi tumhara likha hua “Gp.. ❤️” note dekhta hoon na, lagta hai har mushkil aasaan ho jaayegi.',
  'Tumne sirf 2026 ko hi khaas nahi banaya—tumhari wajah se aane wala har kal aur bhi pyara lagta hai.',
  'Khamoshi mein bhi, mera sabse sukoon bhara thikana sirf tumhare paas hai.',
  'Chahe din thoda heavy ho ya khushiyon wala, tum hi meri peace ho aur tum hi meri khushi.',
  'Is poore aasmaan mein, meri Kittu Akasamlo Oka Tara hai—ek anmol sitara jo sirf mera hai.',
];

export const SHAYARI_CARDS: ShayariCardItem[] = [
  {
    id: 'sh-1',
    tag: 'Dil Se · Itefaaq',
    title: 'Not By Chance, By Destiny',
    lines: [
      'Hum jo mile tumse Itefaaq thodi hai...',
      'Har mod par tera khayal aana koi mazaak thodi hai,',
      'Log kehte hain waqt guzar jaata hai yaadon ke saath,',
      'Par jo dil mein bas jaaye, uske bina guzara aasaan thodi hai.',
    ],
    translationOrNote: 'Humari sabse khaas line: “Hum jo mile tumse Itefaaq thodi hai...”',
  },
  {
    id: 'sh-2',
    tag: 'School Uniform Wali Yaad',
    title: 'Where Forever Began',
    lines: [
      'Mujhe usse tab pyaar hua tha jab woh school uniform mein thi.',
      'Thode bikhre hue baal, bhaari sa school bag,',
      'Aur bina kisi wajah ke chhoti chhoti baaton par hasna...',
    ],
    translationOrNote:
      'Woh bikhre baal, woh bhaari bag, woh masoom si hansi—mann karta hai waqt wahin rok kar phir se woh pal jee loon.',
  },
  {
    id: 'sh-3',
    tag: 'Mera Anmol Sitara',
    title: 'Akasamlo Oka Tara',
    lines: [
      'How should I explain beauty...',
      'Akasamlo Oka Tara.',
      'Raat ke gehre aasmaan mein ek aisa chamakta sitara,',
      'Jiski halki si roshni se meri poori duniya roshan ho jaati hai.',
    ],
    featuredQuote: 'SOULMATE ❤️ ... I LOVE YOU SO MUCHHHHH!!',
  },
  {
    id: 'sh-4',
    tag: 'Sirf Payal · Kittu Special',
    title: 'Chand & Chamak',
    lines: [
      'Na chand ki chahat hai, na sitaaron ki farmaish,',
      'Har janam mein tu mile Kittu, bas itni si hai khwahish.',
      'Teri hansi se roshan hai mere har kal ki subah,',
      'Tere bina adhoori si lagti hai zindagi ki har numaish.',
    ],
    translationOrNote: 'Dil ke har ehsaas ke saath sirf meri Payal (Kittu) ke liye.',
  },
  {
    id: 'sh-5',
    tag: 'New Year 2027 · Gp.. ❤️',
    title: 'Naya Saal, Wahi Pyaar',
    lines: [
      'Calendar badal jaayega kuch hi lamhon mein,',
      'Par mere dil ki har dhadkan par aaj bhi tera hi naam likha hai.',
      '2027 mein bhi bas itna sa saath nibhana Payal,',
      'Jitna tere uss note mein pyaar se likha hai.',
    ],
    translationOrNote: 'Tumhare haath ke likhe “Always with you in your toughest situation” note ki yaad mein.',
  },
];

export const REASONS_LIST: { title: string; detail: string }[] = [
  { title: 'Tumhari muskaan', detail: 'Jaise hi tumhare hothon par muskaan aati hai, mere dil ki saari thakaan aur tension gayab ho jaati hai.' },
  { title: 'Tumhari masoom expressions', detail: 'Tumhari aankhon mein jo saadgi aur masoomiyat hai, woh bina kuch kahe dil jeet leti hai.' },
  { title: 'Tumhare hasne ka andaaz', detail: 'Khaaskar jab tum chhoti-chhoti silly baaton par khul kar hasti ho—woh meri sabse favourite awaaz hai.' },
  { title: 'Tumhari khoobsurat aankhein', detail: 'Aankhein jinmein itni sachai aur apnapan hai ki unmein poori duniya sukoon lagti hai.' },
  { title: 'Tumhari care karne ki aadat', detail: 'Jis pyaar aur fikar se tum haal poochti ho aur apnon ka khayal rakhti ho, woh dil chhoo jaata hai.' },
  { title: 'Tumhare cute nakhre', detail: 'Tumhara chhota sa gussa aur cute sa muh banana bhi mujhe bohot pyara lagta hai.' },
  { title: 'Aam dinon ko khaas banana', detail: 'Ek bilkul normal sa din bhi yaadgaar ban jaata hai jab usmein tum shamil hoti ho.' },
  { title: 'Tumhari meethi aawaz', detail: 'Itni narm aur sukoon dene wali aawaz ki bas sunte hi mann shaant ho jaata hai.' },
  { title: 'Bas tumhara paas hona', detail: 'Sirf yeh jaan kar ki tum meri zindagi mein ho, poori duniya safe aur behtar lagti hai.' },
  { title: 'Sirf aur sirf TUM', detail: 'Tumhein kabhi badalne ya dikhawa karne ki zaroorat nahi—mera dil apni asli Payal se pyaar karta hai.' },
  { title: 'School-uniform wali masoomiyat', detail: 'Woh bikhre baal, masoom chehra aur bina wajah hasna—woh yaad aaj bhi dil mein taaza hai.' },
  { title: 'Mushkil waqt mein saath', detail: 'Tumhara likha wada—“always with you in your toughest situation”—mere dil par hamesha likha hai.' },
  { title: 'Saree mein tumhara noor', detail: 'Navy blue ho, laal, gulabi ya peeli saree—har rang tum par aake aur bhi khoobsurat ho jaata hai.' },
  { title: 'Tumhara cute panda side', detail: 'Beparwah, pyara aur playful andaaz jo mere bure se bure din ko bhi bright kar deta hai.' },
  { title: 'Dhyaan se baatein sunna', detail: 'Meri kahi chhoti-chhoti baatein bhi tum yaad rakhti ho—yeh chhoti si care mere liye bohot badi hai.' },
  { title: 'Tumhara sabr aur samajh', detail: 'Jab main chup hota hoon ya galtiyan karta hoon, tab bhi tum pyaar aur samajhdari chunti ho.' },
  { title: 'Tumhara sukoon aur apnapan', detail: 'Aisa ehsaas ki tumhare saath har toofan thoda dheema pad jaata hai.' },
  { title: 'Tumhari andar ki himmat', detail: 'Tumhari narm si muskaan ke peeche ek bohot hi mazboot aur brave dil dhadakta hai.' },
  { title: 'Humari late-night aur random baatein', detail: 'Jahan ghante minutes ki tarah guzar jaate hain kyunki tumse baatein karte hue kabhi mann nahi bharta.' },
  { title: 'Kittu ki har chhoti cheez', detail: 'Haathon ki mehndi, jhumke, chhoti si bindi—main har ek baat notice aur adore karta hoon.' },
  { title: 'Tumhari sachai', detail: 'Tumhare saath kuch bhi fake nahi lagta; har emotion seedha dil se aata hai.' },
  { title: 'Mera sabse pyara kal', detail: 'Kyunki 2027 ki taraf dekh kar tabhi excitement hoti hai jab usmein tum mere saath ho.' },
];

export const DEFAULT_PIANO_FALLBACK: SongTrack = {
  id: 'kittu-piano',
  title: 'Kittu Ki Pasand (Awaiting Your Songs)',
  artist: 'Apne favourite gaano ke naam bhejo ♪',
  searchQuery: '',
  note: 'Abhi yahan soft romantic piano baj raha hai—jaise hi tum apne gaane bhejogi, yahan add ho jaayenge.',
  albumGradient: 'from-[#4d142a] via-[#210a16] to-[#cfa04c]/40',
  accentHex: '#f7b2cb',
  tempoBpm: 64,
  scaleNotes: [261.63, 293.66, 329.63, 392.0, 440.0, 523.25],
};

export const PLAYLIST: SongTrack[] = [
  {
    id: 'kaabil-e-taareef',
    title: 'Kaabil-e-Taareef',
    artist: 'For My Kittu ❤️',
    audioSrc: 'audio/kaabil-e-taareef.mp3',
    searchQuery: 'Kaabil e Taareef Apsara Jaisi Hoobahoo',
    note: '“Kaabil-e-taareef tu, apsara jaisi hoobahoo…” — bilkul meri Payal par likha hua lagta hai.',
    albumGradient: 'from-[#59162d] via-[#260b16] to-[#edd196]/45',
    accentHex: '#f7b2cb',
    tempoBpm: 92,
    scaleNotes: [261.63, 293.66, 329.63, 392.0, 440.0, 523.25],
  },
  {
    id: 'banjaara',
    title: 'Banjaara (Aashiq Tha Baawla)',
    artist: 'Dedicated to Payal ❤️',
    audioSrc: 'audio/banjaara.mp3',
    searchQuery: 'Aashiq Tha Baawla Banjaara Main Tera',
    note: '“Aashiq tha baawla banaya tere pyaar ne re… Banjaara main tera.”',
    albumGradient: 'from-[#3a0d1d] via-[#170914] to-[#f28eb3]/40',
    accentHex: '#edd196',
    tempoBpm: 98,
    scaleNotes: [220.0, 261.63, 293.66, 329.63, 392.0, 440.0],
  },
  {
    id: 'jiyaara-laage-na',
    title: 'Jiyaara Laage Na (Kaamil Kar De)',
    artist: 'For My Kittu ❤️',
    audioSrc: 'audio/jiyaara-laage-na.mp3',
    searchQuery: 'Tu Chhoo Ke Mujhe Kaamil Kar De Jiyaara Laage Na',
    note: '“Tu chhoo ke mujhe kaamil kar de, tujhi mein kahin shaamil kar de… Jiyaara laage na, o yaara tere bina.”',
    albumGradient: 'from-[#28112b] via-[#140814] to-[#edd196]/40',
    accentHex: '#fbd0e0',
    tempoBpm: 84,
    scaleNotes: [261.63, 293.66, 329.63, 392.0, 440.0, 523.25],
  },
];

export const OPEN_WHEN_LETTERS: OpenWhenItem[] = [
  {
    id: 'ow-miss',
    title: 'Jab meri yaad aaye',
    subtitle: 'Lifafa I · Kisi Bhi Doori Ke Paar',
    salutation: 'Meri Pyari Kittu,',
    paragraphs: [
      'Bas paanch second ke liye aankhein band karo aur yaad karo ki jab hum bina ghadi dekhe baatein karte hain toh kitna sukoon milta hai.',
      'Agar is waqt main tumhare bilkul paas nahi bhi baitha hoon, tab bhi mera dil ek pal ke liye tumse door nahi jaata. Humari photos dekho aur yaad rakho ki is waqt shayad main bhi tumhein hi yaad kar raha hunga.',
    ],
    closing: 'Tumhein miss karne ka matlab hi hai door se bhi utna hi pyaar karna. ❤️',
  },
  {
    id: 'ow-sad',
    title: 'Jab tum udaas ho',
    subtitle: 'Lifafa II · Ek Apna Kandha',
    salutation: 'Hey Payal, Meri Jaan,',
    paragraphs: [
      'Pehle ek lambi aur dheemi saans lo. Aaj jis bhi baat ne tumhara dil bhaari kiya hai, woh hamesha nahi rahegi—aur mere saamne tumhein kabhi strong dikhne ka dikhawa nahi karna padega.',
      'I hope whenever your eyes gets heavy, tumhein yaad rahe ki tum kitni keemti ho. Mujhe text karo, call karo, aur dil ki har baat—achhi ya uljhi hui—bina soche bata do, kyunki main hamesha tumhare saath hoon in your toughest situation.',
    ],
    closing: 'Jab tak milke gale na laga loon, tab tak dil se ek bada sa hug bhej raha hoon. 🫶🏻',
  },
  {
    id: 'ow-smile',
    title: 'Jab tumhein ek smile chahiye ho',
    subtitle: 'Lifafa III · Turant Muskaan',
    salutation: 'Suno Duniya Ki Sabse Cute Ladki 🥹',
    paragraphs: [
      'Zara apna woh school uniform wala time yaad karo—thode bikhre hue baal, bhaari sa school bag, aur bina kisi wajah ke chhoti-chhoti silly baaton par khilkhila kar hasna.',
      'Yaad rakhna, tumhare paas woh jaadu hai ki tumhara ek message ya ek pyari si smile mera poora din roshan kar sakti hai. Ab chalo jaldi se ek chhoti si smile de do—tum jaanti ho main uske bina reh nahi paata!',
    ],
    closing: '2027 mein bhi tumhari muskaan mera sabse favourite view rahegi. ✨',
  },
  {
    id: 'ow-alone',
    title: 'Jab tum akela mehsoos karo',
    subtitle: 'Lifafa IV · Kabhi Akeli Nahi',
    salutation: 'Meri Pyari Soulmate,',
    paragraphs: [
      'Kabhi-kabhi aas-paas ki khamoshi kuch zyada hi shor karne lagti hai—par jab tak main is duniya mein hoon, meri Kittu kabhi sach mein akeli nahi ho sakti.',
      'Tumhare paas mera haath, meri duaaein, mera sabr aur mere dil ka har kona hai. Apni khud ki handwriting yaad hai na: “Gp.. ❤️ always with you.” Woh wada aaj bhi utna hi sachcha hai aur hamesha rahega.',
    ],
    closing: 'Khamoshi mein bhi bilkul tumhare bagal mein baitha hoon. ❤️',
  },
  {
    id: 'ow-loved',
    title: 'Jab tumhein loved feel karna ho',
    subtitle: 'Lifafa V · Sirf Pyaar',
    salutation: 'Meri Kittu Ke Naam ❤️',
    paragraphs: [
      'Chalo aaj phir se yaad dila doon: tumhein sirf kisi khaas din ya tayyar hone par nahi, balki tumhare sabse simple, roz ke andaaz mein bhi beintehaa chaaha jaata hai.',
      'SOULMATE ❤️ ... I LOVE YOU SO MUCHHHHH!! Tumhare saath har guzarta din kisi khubsurat tohfe jaisa lagta hai jiski main hamesha qadr karta hoon.',
    ],
    closing: 'Shabdon se kahin zyada, dil ki gehraai se pyaar karta hoon. 💌',
  },
  {
    id: 'ow-special',
    title: 'Jab jaanna ho main tumse kitna pyaar karta hoon',
    subtitle: 'Lifafa VI · Tum Kitni Khaas Ho',
    salutation: 'Meri Forever Person,',
    paragraphs: [
      'Kaise naapun ki tum mere liye kitni khaas ho? Tum Akasamlo Oka Tara ho—mere poore aasmaan ka sabse anmol sitara. Tum woh wajah ho jiski khatir mujhe aane wale 365 din aur bhi pyare lagte hain.',
      'Agar koi mujhse pooche ki asli zindagi mein perfection kya hota hai, toh main koi badi speech nahi dunga—bas muskura kar tumhara naam le lunga, Payal.',
    ],
    closing: 'Agar hazaar janam bhi milein, tab bhi har janam mein sirf tumhein hi chununga. ❤️',
  },
];

export const SEVEN_DAYS: SevenDayItem[] = [
  {
    day: 1,
    title: 'Naye Saal Ka Khat',
    badge: 'Day 01 · Shukriya',
    headline: '2026 Ki Sabse Pyari Yaad Banne Ke Liye Thank You',
    body: [
      'Har saal mein 365 din hote hain, par 2026 ko jaan sirf tumhare saath bitaye un chhote-chhote aam lamhon ne di.',
      '2027 mein kadam rakhte hue meri bas ek hi khwahish hai: har subah tumhare shukrane ke saath shuru ho, aur har raat tumhari muskaan ke khayal par khatam ho.',
    ],
  },
  {
    day: 2,
    title: 'Tumhare Naam Ek Geet',
    badge: 'Day 02 · Dhun',
    headline: 'Har Pyaari Dhun Tumhara Naam Leti Hai',
    body: [
      'Jab bhi koi dil ko chhoone wala gaana bajta hai, toh saamne sirf tumhari muskaan aur woh pyari aankhein aa jaati hain.',
      'Apne favourite gaano ke naam batao, unhein humare Music Room mein sajayenge taaki har sur tumhara ho.',
    ],
  },
  {
    day: 3,
    title: '10 Baatein Jo Mujhe Pasand Hain',
    badge: 'Day 03 · Pyaar',
    headline: 'Das Chhoti Chingaariyan Jo Tumhein Sabse Alag Banati Hain',
    body: [
      '1. Tumhari muskaan · 2. Tumhari masoomiyat · 3. Tumhari hasi · 4. Tumhari aankhein · 5. Tumhari care · 6. Tumhare cute nakhre · 7. Aam dinon ko khaas banana · 8. Tumhari meethi aawaz · 9. Tumhara sukoon · 10. Bas meri Kittu hona.',
    ],
  },
  {
    day: 4,
    title: 'Humari Pyari Yaadein',
    badge: 'Day 04 · Tasveerein',
    headline: 'Har Tasveer Humari Kahani Ka Ek Hissa Hai',
    body: [
      'Tumhare royal blue traditional look aur dhoop wali sarees se lekar tumhare likhe “Gp.. ❤️” note tak—gallery ki har tasveer mein ek aisi feeling hai jisse waqt kabhi mita nahi sakta.',
    ],
  },
  {
    day: 5,
    title: 'Ek Khaas Shayari',
    badge: 'Day 05 · Alfaaz',
    headline: 'Hum Jo Mile Tumse Itefaaq Thodi Hai...',
    body: [
      'Hum jo mile tumse Itefaaq thodi hai...',
      'Dil ke har panne par tera zikr hona koi aam baat thodi hai — tu meri duaaon ka sabse khoobsurat jawaab hai, Kittu.',
    ],
  },
  {
    day: 6,
    title: 'Kal Ke Liye 10 Wade',
    badge: 'Day 06 · Wada',
    headline: 'Das Wade Jo 2027 Mein Saath Chalenge',
    body: [
      'Tumhari muskaan bachaye rakhna, bina jaldi kiye tumhein sunna, tumhare sapnon ka saath dena, tumhare ehsaason ki qadr karna, mushkil dinon mein saath khade rehna, har chhoti jeet manana aur har subah phir se tumhein chunna.',
    ],
  },
  {
    day: 7,
    title: 'Meri Forever Person Ke Liye',
    badge: 'Day 07 · Hamesha',
    headline: '365 Aur Din — Aur Uske Baad Ka Har Saal',
    body: [
      'Calendars 2026 se 2027 aur uske aage bhi badalte rahenge, par jo ehsaas mere dil mein tumhare liye hai woh kisi tareekh ka mohtaj nahi—woh hamesha ke liye hai.',
      'SOULMATE ❤️ ... I LOVE YOU SO MUCHHHHH!!',
    ],
  },
];

export const PROMISES: { number: string; title: string; whisper: string }[] = [
  { number: '01', title: 'Wada hai tumhein hamesha hasata rahunga.', whisper: 'Chahe neend bhari subah ho ya thakaan wali shaam.' },
  { number: '02', title: 'Wada hai tumhari har baat dil se sununga.', whisper: 'Har badi kahani, har chhoti shikayat aur har khamoshi.' },
  { number: '03', title: 'Wada hai tumhare sapnon mein tumhara saath dunga.', whisper: 'Har mod par tumhara sabse bada cheerleader ban kar.' },
  { number: '04', title: 'Wada hai tumhari feelings ki hamesha izzat karunga.', whisper: 'Tumhare dil ko hamesha bohot sambhal kar aur pyaar se rakhunga.' },
  { number: '05', title: 'Wada hai mushkil dinon mein hamesha bagal mein khada rahunga.', whisper: 'Bilkul humare “Gp.. ❤️” wale wade ki tarah—kabhi peeche nahi hatunga.' },
  { number: '06', title: 'Wada hai tumhari chhoti-chhoti khushiyan bhi celebrate karunga.', whisper: 'Kyunki jo cheez tumhein khush kare, woh mere liye kabhi chhoti nahi.' },
  { number: '07', title: 'Wada hai tumhare saath khoobsurat yaadein banaunga.', whisper: 'Aam weekends ko bhi zindagi ki sabse pyari kahaniyan bana dunga.' },
  { number: '08', title: 'Wada hai tumhari qadr karna kabhi band nahi karunga.', whisper: 'Tumhari har koshish, tumhari khoobsurati aur saaf dil ko hamesha sarahunga.' },
  { number: '09', title: 'Wada hai tumhare liye hamesha waqt nikalunga.', whisper: 'Zindagi kitni bhi busy ho jaaye, meri Payal hamesha priority rahegi.' },
  { number: '10', title: 'Wada hai har haal mein sirf tumhein chunta rahunga.', whisper: '2027 mein, har mausam mein, aur har janam mein.' },
];

export const FUTURE_MILESTONES = [
  { step: '01', title: 'Aur zyada yaadein', desc: 'Aur pyari muskaanein, bina filter wali photos aur golden-hour lamhe saath.' },
  { step: '02', title: 'Aur zyada hasi', desc: 'Chhoti-chhoti silly baaton par itna hasna ki gaal dukh jaayein.' },
  { step: '03', title: 'Naye safar aur adventures', desc: 'Nayi jaghein, lambi walks, late snacks aur shaant shaamein saath.' },
  { step: '04', title: 'Aur zyada celebrations', desc: 'Har birthday, har tyohaar, har chhoti jeet aur har Naya Saal saath manana.' },
  { step: '05', title: 'Aur gehra pyaar', desc: 'Har guzarte mahine ke saath aur zyada narm, sachcha aur mazboot rishta.' },
  { step: '06', title: 'Hamesha saath', desc: 'Sirf 365 din nahi—aane wali poori zindagi ka har chapter saath.' },
];

export const HIDDEN_NOTES: HiddenNote[] = [
  { id: 'hn-1', locationLabel: 'Starlight Whisper', message: 'Mere phone par sabse pyara notification sirf tumhara naam hai.' },
  { id: 'hn-2', locationLabel: 'Rose Petal Secret', message: 'Tumhari muskaan mera sabse favourite nazara hai.' },
  { id: 'hn-3', locationLabel: 'Moonlight Spark', message: 'Sau baar poochoge toh bhi har baar tumhein hi chununga.' },
  { id: 'hn-4', locationLabel: 'Golden Promise', message: 'Tum aam se dinon ko bhi jadoo bana deti ho, Kittu.' },
  { id: 'hn-5', locationLabel: 'Kittu’s Treasure', message: 'Gp.. ❤️ Hamesha tumhare saath, meri Payal.' },
];
