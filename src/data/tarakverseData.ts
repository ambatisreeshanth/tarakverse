export type ViewId = 'filmography' | 'fan-wall' | 'release-tracker';

export type EraId = 'all' | 'pan-india' | 'comeback' | 'classic';

export interface FilmItem {
  id: string;
  era: Exclude<EraId, 'all'>;
  metaLine: string;
  metaColor?: 'primary' | 'secondary';
  title: string;
  badge?: string;
  imageUrl?: string;
  imageAlt?: string;
  imageHeightClass?: string;
  summary: string;
  footerTag: string;
  colSpanTwo?: boolean;
  cardBgVariant: 'low' | 'default';
  buttonBgVariant: 'high' | 'lowest';
  showArrow?: boolean;
  modalMeta: string;
  modalTitle: string;
  modalDesc: string;
  modalTrivia: string;
  signatureMoment: string;
  accolade: string;
}

export const HERO_POSTER_URL =
  'https://lh3.googleusercontent.com/aida/ALJJyrClwNfIjerMqIb93K3HldL-h_q2MVsLmLt9r7m8aM0KlIrmG5lh4RiF3kMKN-dfqYntkux52jVkiMVKgRTH8-NpbmcXa036NubBmD7YWF1Ex0n1Bxh8Zt4Agf4ULHdxN6HUMnQBN-NDWLM-e6VsSBkvTGFgDiJJow64egSx_AORbbioSkQFUCO-EAdi8vg7kc5o5USrAbRw-Q_9i1fjhsYw3DUzlV67r0_A4_iCaKCRkBMaZV6HenNGViLn';

export const ERA_FILTERS: { id: EraId; label: string }[] = [
  { id: 'all', label: 'All Eras (8)' },
  { id: 'pan-india', label: 'Pan-India (2022–2025)' },
  { id: 'comeback', label: 'Streak Era (2015–2018)' },
  { id: 'classic', label: 'Mass Classics (2003–2010)' },
];

export const FILMS: FilmItem[] = [
  {
    id: 'rrr',
    era: 'pan-india',
    metaLine: '2022 · SS RAJAMOULI · PAN-INDIA',
    metaColor: 'primary',
    title: 'RRR — Komaram Bheem',
    badge: 'GLOBAL PHENOMENON',
    imageUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrBIZiXnuz2vG4CjfSPgOCMB5mhijBhixrOQCOBSwNq0_UOJeNh2JSiSr0aku7INU0CBl1Da1PxbMYLySEvSXWyduhJrmi9938pNlItQyBSLOZoGaVTRWCDSW8eIcKErVrl0yGaYhgAiUxd2OW7y1u6gJ9OwUEG1xHje7dSasWEkC61tQiRv0nsinYmlCICqu4Nxk4JwS6tJ1PW_Se1j_GF6mxnKDO3iyHKYN2S3h_4mfIFZWDBU',
    imageAlt: 'Komaram Bheem poster illustration',
    imageHeightClass: 'h-56',
    summary:
      'Tarak’s turn as tribal protector Komaram Bheem delivered iconic interval action, raw emotion in "Komuram Bheemudo", and Oscars-stage Naatu Naatu energy.',
    footerTag: 'ROLE: KOMARAM BHEEM',
    colSpanTwo: true,
    cardBgVariant: 'low',
    buttonBgVariant: 'high',
    showArrow: true,
    modalMeta: '2022 · SS RAJAMOULI · KOMARAM BHEEM',
    modalTitle: 'RRR — Komaram Bheem',
    modalDesc:
      'Tarak learned Gondi nuances, trained intensely for the jungle-chase sequence, and sang/performed emotional beats that resonated from Hyderabad to Tokyo.',
    modalTrivia:
      'Most-clipped moments on TikTok/Reels: the animal-truck interval leap and the synchronized Naatu Naatu hook step.',
    signatureMoment: 'Komuram Bheemudo single-take vocal & whip sequence',
    accolade: 'Critics’ Choice Super Awards Nominee · Academy Award Winner (Naatu Naatu)',
  },
  {
    id: 'devara',
    era: 'pan-india',
    metaLine: '2024 · KORATALA SIVA',
    metaColor: 'secondary',
    title: 'Devara: Part 1',
    imageUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrB90cA0gQDFznVFBDvsEV-lTpoe4qMUDcYn6sqJTfNoop-ShRB-qy4iHs_t6ZN_7xbXIznqFe-HqFOUK4rPKp0xoKQ7G6XJ3ptBhAnAtqnkmWzHAzFu9RgKRDCGFjkNfYRJjbYMMxkRmgIo_UkFRmrvEiYabrq2kB908Fet81znrK_AjfYLrGGLPDonCzKWYva_TJBUqzwv1cnjaVrraG3HSctkm7Rm4mNwG48xxQ4KihsknCm0WI0v',
    imageAlt: 'Devara coastal cliffside poster art',
    imageHeightClass: 'h-44',
    summary:
      'Dual role as fierce coastal chieftain Devara and his son Vara, powered by Anirudh’s Red Sea score.',
    footerTag: 'DUAL ROLE',
    cardBgVariant: 'default',
    buttonBgVariant: 'lowest',
    modalMeta: '2024 · KORATALA SIVA · DEVARA / VARA',
    modalTitle: 'Devara: Part 1',
    modalDesc:
      'A dual-generation coastal action drama anchored by Anirudh’s Ayudha Pooja and Fear Song, ending on a cliffhanger for Part 2.',
    modalTrivia:
      'Gen Z edit favorite: the Red Sea storm silhouette synced with the Fear Song bass drop.',
    signatureMoment: 'Ayudha Pooja festival blade dance & Red Sea storm battle',
    accolade: '₹420Cr+ Worldwide Gross · Record Day-1 Telugu States Opening',
  },
  {
    id: 'war2',
    era: 'pan-india',
    metaLine: '2025 · AYAN MUKERJI',
    metaColor: 'primary',
    title: 'War 2',
    summary:
      'Hindi cinema debut in the YRF Spy Universe as Major Vikram Chelapathi, going toe-to-toe with Hrithik Roshan.',
    footerTag: 'STREAMING ON NETFLIX',
    cardBgVariant: 'low',
    buttonBgVariant: 'high',
    modalMeta: '2025 · AYAN MUKERJI · MAJOR VIKRAM CHELAPATHI',
    modalTitle: 'War 2',
    modalDesc:
      'Jr. NTR’s Hindi cinema debut in the YRF Spy Universe, bringing Telugu mass screen presence to a high-altitude spy face-off.',
    modalTrivia:
      'Now streaming on Netflix—fans still loop the high-octane climax showdown.',
    signatureMoment: 'Tactical helicopter duel & multi-lingual confrontation',
    accolade: 'YRF Spy Universe Pan-India Crossover Debut',
  },
  {
    id: 'temper',
    era: 'comeback',
    metaLine: '2015 · PURI JAGANNADH',
    metaColor: 'primary',
    title: 'Temper — Daya',
    imageUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrBof_JgpZGmZD-h9JNJEHtOCnmwPdukGK7aD4zUg2WUQk94rd3dc4lYFhi8JZQ2YMWKW1Ger5yh6RfoXtms4O-22dqTL9r7jTmJx7Yw-Y2bOQ5fjZSCk1FnEU0otdcq5grei5706tp9nZ4pqYfPPATTfTfYg1QodJvkNkOh3F_1wJHBfrMb6-QOO3YQeHq0QCVtG_fAkWt-zG9ObwOmxVoAFkrLYbipvjSu8di58IilSwTymqH_Z1rt',
    imageAlt: 'Temper Daya action hero illustration',
    imageHeightClass: 'h-40',
    summary:
      'The career-redefining pivot from ruthless corrupt cop to courtroom-storming redemption.',
    footerTag: 'STREAK OPENER',
    cardBgVariant: 'low',
    buttonBgVariant: 'high',
    modalMeta: '2015 · PURI JAGANNADH · DAYA',
    modalTitle: 'Temper — Daya',
    modalDesc:
      'The turning point of Tarak’s modern career, blending swaggering anti-hero energy with a gut-punch courtroom monologue.',
    modalTrivia:
      'Daya’s sunglasses walk and beach confrontation remain top-tier mass-edit templates.',
    signatureMoment: 'Vizag beach transformation & final courtroom confession',
    accolade: 'Launched 6-Film Consecutive Box-Office Hit Streak (2015–2024)',
  },
  {
    id: 'asvr',
    era: 'comeback',
    metaLine: '2018 · TRIVIKRAM',
    metaColor: 'primary',
    title: 'Aravinda Sametha',
    summary:
      'Restrained rage and Rayalaseema dialect mastery as Veera Raghava Reddy choosing peace over generational blood feuds.',
    footerTag: 'VEERA RAGHAVA',
    cardBgVariant: 'default',
    buttonBgVariant: 'lowest',
    modalMeta: '2018 · TRIVIKRAM · VEERA RAGHAVA REDDY',
    modalTitle: 'Aravinda Sametha Veera Raghava',
    modalDesc:
      'Opened with a brutal 15-minute action block before pivoting into an emotionally restrained meditation on ending cycle violence.',
    modalTrivia:
      'Celebrated for Tarak’s Rayalaseema diction and quiet, understated dialogue delivery.',
    signatureMoment: 'Opening ambush in bloodied shirt & peace negotiation at Basi Reddy’s den',
    accolade: 'Filmfare Critics & Santosham Best Actor Nominee · Career-Best Diction Praise',
  },
  {
    id: 'janatha',
    era: 'comeback',
    metaLine: '2016 · KORATALA SIVA',
    metaColor: 'primary',
    title: 'Janatha Garage',
    summary:
      'Environmental activist Anand teams up with Mohanlal’s Sathyam. Swept 7 Nandi Awards including Best Actor.',
    footerTag: 'NANDI BEST ACTOR',
    cardBgVariant: 'low',
    buttonBgVariant: 'high',
    modalMeta: '2016 · KORATALA SIVA · ANAND',
    modalTitle: 'Janatha Garage',
    modalDesc:
      'Paired Jr. NTR with Mohanlal in a story about protecting both nature and the powerless, sweeping 7 Nandi Awards.',
    modalTrivia:
      'The "Pranaamam" opening and "Pakka Local" dance number are perennial fan-fest staples.',
    signatureMoment: 'Police station confrontation & Janatha Garage oath with Mohanlal',
    accolade: 'Nandi Award for Best Actor · Filmfare Award South for Best Actor (Telugu)',
  },
  {
    id: 'jlk',
    era: 'comeback',
    metaLine: '2017 · BOBBY KOLLI',
    metaColor: 'primary',
    title: 'Jai Lava Kusa',
    summary:
      'A triple-role acting clinic—especially the stuttering, Raavan-worshipping Jai Kumar that became a Gen Z edit staple.',
    footerTag: 'TRIPLE ROLE',
    cardBgVariant: 'low',
    buttonBgVariant: 'high',
    modalMeta: '2017 · BOBBY KOLLI · JAI / LAVA / KUSA',
    modalTitle: 'Jai Lava Kusa',
    modalDesc:
      'Three distinct characters in one frame—most memorably Jai Kumar, whose stammer and Raavan monologue earned universal praise.',
    modalTrivia:
      'Jai’s "Raavana" intro edit still racks up millions of views on YouTube Shorts.',
    signatureMoment: 'Raavana throne monologue with controlled stutter cadence',
    accolade: 'Dual-track Triple Role Milestone · Highest First-Week Overseas for Tarak (2017)',
  },
  {
    id: 'yamadonga',
    era: 'classic',
    metaLine: '2003–2007 · SS RAJAMOULI',
    metaColor: 'primary',
    title: 'Simhadri & Yamadonga',
    summary:
      'The early Rajamouli-Tarak blockbusters: Simhadri’s mass-hysteria elevation and Yamadonga’s rapid-fire mythological monologues.',
    footerTag: 'EARLY CLASSICS',
    cardBgVariant: 'default',
    buttonBgVariant: 'lowest',
    modalMeta: '2003–2007 · SS RAJAMOULI',
    modalTitle: 'Simhadri & Yamadonga',
    modalDesc:
      'Early collaborations with SS Rajamouli that showcased Tarak’s unmatched dialogue speed, classical dance roots, and mass pull.',
    modalTrivia:
      'Yamadonga’s single-take Yamlokam monologue is still used as a benchmark for Telugu diction.',
    signatureMoment: 'Simhadri axe interval block & Yamlokam unbroken classical tirade',
    accolade: 'Filmfare Award South (Yamadonga) · All-Time Industry Hit (Simhadri)',
  },
];

export type FanCategory = 'all' | 'mass-edits' | 'dialogues' | 'dance-reels' | 'tributes';

export interface FanWallPost {
  id: string;
  handle: string;
  city: string;
  category: Exclude<FanCategory, 'all'>;
  filmRef: string;
  title: string;
  quoteOrNote: string;
  timestamp: string;
  hypes: number;
  aspectBadge: string;
}

export const INITIAL_FAN_POSTS: FanWallPost[] = [
  {
    id: 'fw-1',
    handle: '@bheem_velocity',
    city: 'HYDERABAD',
    category: 'mass-edits',
    filmRef: 'RRR (2022)',
    title: 'Interval Animal Leap — 60fps Audio Sync',
    quoteOrNote:
      'Synced the torch-flare silhouette right to Keeravaani’s brass swell. Three years later and the theater roar still gives chills.',
    timestamp: '2h ago',
    hypes: 1420,
    aspectBadge: '4K VELOCITY EDIT',
  },
  {
    id: 'fw-2',
    handle: '@rayalaseema_prose',
    city: 'VIJAYAWADA',
    category: 'dialogues',
    filmRef: 'ARAVINDA SAMETHA (2018)',
    title: '“Katti patte cheyiki nenu cheppe maata...”',
    quoteOrNote:
      'Most heroes raise their voice to show rage. Tarak dropped his pitch two octaves and made an entire hall go pin-drop silent.',
    timestamp: '5h ago',
    hypes: 984,
    aspectBadge: 'ICONIC MONOLOGUE',
  },
  {
    id: 'fw-3',
    handle: '@redsea_frames',
    city: 'CHENNAI',
    category: 'mass-edits',
    filmRef: 'DEVARA: PART 1 (2024)',
    title: 'Fear Song Bass Drop × Storm Blade Cut',
    quoteOrNote:
      'Matched the crimson horizon transition with Anirudh’s chorus hit. Pure nocturnal sea-folk cinema energy.',
    timestamp: '1d ago',
    hypes: 1890,
    aspectBadge: 'COLOR GRADE STUDY',
  },
  {
    id: 'fw-4',
    handle: '@kuchipudi_footwork',
    city: 'BENGALURU',
    category: 'dance-reels',
    filmRef: 'TEMPER / NAATU NAATU',
    title: 'Single-Take Grace vs Raw Mass Tempo',
    quoteOrNote:
      'Rewatching "Nachore" next to "Naatu Naatu" proves nobody else controls shoulder isolations and complex footwork at 140 BPM like NTR.',
    timestamp: '2d ago',
    hypes: 756,
    aspectBadge: 'CHOREOGRAPHY BREAKDOWN',
  },
  {
    id: 'fw-5',
    handle: '@raavana_archives',
    city: 'VIZAG',
    category: 'dialogues',
    filmRef: 'JAI LAVA KUSA (2017)',
    title: 'Jai Kumar’s Stammer Cadence',
    quoteOrNote:
      'Turning a speech hesitation into pure intimidation during the Raavana monologue remains one of the sharpest acting choices in Telugu cinema.',
    timestamp: '3d ago',
    hypes: 1132,
    aspectBadge: 'ACTING CLINIC',
  },
  {
    id: 'fw-6',
    handle: '@tokyo_bheem_club',
    city: 'TOKYO',
    category: 'tributes',
    filmRef: 'RRR JAPAN TOUR',
    title: 'Shibuya Screening Encore Note',
    quoteOrNote:
      'Even without knowing Telugu, the Komuram Bheemudo sequence had our entire cinema in tears before the credits rolled.',
    timestamp: '4d ago',
    hypes: 2340,
    aspectBadge: 'GLOBAL FANDOM',
  },
];

export interface TrackedRelease {
  id: string;
  codeName: string;
  title: string;
  year: string;
  status: 'IN PRODUCTION' | 'DEVELOPMENT' | 'NOW STREAMING';
  director: string;
  music: string;
  banner: string;
  targetWindow: string;
  progressPct: number;
  synopsis: string;
  milestones: { date: string; label: string; done: boolean }[];
  hypeMeters: string;
}

export const TRACKED_RELEASES: TrackedRelease[] = [
  {
    id: 'dragon-2027',
    codeName: 'NTRNEEL · PROJECT 31',
    title: 'Dragon',
    year: '2027',
    status: 'IN PRODUCTION',
    director: 'Prashanth Neel',
    music: 'Ravi Basrur',
    banner: 'Mythri Movie Makers · NTR Arts',
    targetWindow: 'Q2 2027 · Worldwide Theatrical',
    progressPct: 64,
    synopsis:
      'Jr. NTR and KGF/Salaar filmmaker Prashanth Neel unite for an explosive global action saga built on stark, high-contrast worldbuilding and relentless scale.',
    milestones: [
      { date: 'AUG 2024', label: 'Official Pooja & Title Launch Ceremony', done: true },
      { date: 'FEB 2025', label: 'Principal Photography Schedule I (Hyderabad)', done: true },
      { date: 'DEC 2026', label: 'International Action Block & Visual Effects', done: true },
      { date: 'Q1 2027', label: 'First Glimpse Teaser & Score Preview', done: false },
      { date: 'Q2 2027', label: 'Pan-India & Global IMAX Theatrical Release', done: false },
    ],
    hypeMeters: '1.8M+ Fan Watchlist Alerts',
  },
  {
    id: 'devara-part-2',
    codeName: 'RED SEA SAGA · SEQUEL',
    title: 'Devara: Part 2',
    year: '2027–2028',
    status: 'DEVELOPMENT',
    director: 'Koratala Siva',
    music: 'Anirudh Ravichander',
    banner: 'Yuvasudha Arts · NTR Arts',
    targetWindow: 'TBA · Post-Dragon Schedule',
    progressPct: 35,
    synopsis:
      'Picking up directly from Part 1’s cliffhanger revelation—unraveling why Vara struck Devara and the fate of the coastal villages.',
    milestones: [
      { date: 'SEP 2024', label: 'Part 1 Theatrical Cliffhanger Setup', done: true },
      { date: '2026', label: 'Script Lock & Coastal Set Expansion', done: true },
      { date: 'TBA', label: 'Principal Shoot Commencement', done: false },
    ],
    hypeMeters: '940K+ Theory Threads',
  },
  {
    id: 'war-2-streaming',
    codeName: 'YRF SPY UNIVERSE',
    title: 'War 2',
    year: '2025',
    status: 'NOW STREAMING',
    director: 'Ayan Mukerji',
    music: 'Pritam',
    banner: 'Yash Raj Films',
    targetWindow: 'Available Now · Streaming Globally',
    progressPct: 100,
    synopsis:
      'Major Vikram Chelapathi enters the Spy Universe in a relentless cat-and-mouse clash across Europe and South Asia.',
    milestones: [
      { date: 'AUG 2025', label: 'Worldwide Theatrical Release', done: true },
      { date: 'OCT 2025', label: '4K Dolby Atmos Streaming Premiere', done: true },
    ],
    hypeMeters: 'Streaming in 190+ Territories',
  },
];
