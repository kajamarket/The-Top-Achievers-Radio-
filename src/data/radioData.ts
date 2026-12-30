export const BRAND = {
  name: 'The Top Achievers Radio',
  tagline: 'Welcome To Our Online Radio!',
  logo: 'https://thetopachievers.org/img/top.png',
  favicon: 'https://thetopachievers.org/wp-content/uploads/2026/03/cropped-top-270x270.png',
  supportUrl: 'https://thetopachievers.org/',
  stationTimezone: 'WAT (UTC+1)',
  callInLine: '+234 (0) 800-ACHIEVER',
};

export const FAVICON_URL = BRAND.favicon;

/**
 * Live broadcast stream URLs (Zeno.fm).
 * Main direct stream is used for all in-browser audio playback.
 */
export const LIVE_STREAM_URL = 'https://stream.zeno.fm/7wj35elmrravv';

export const STREAM_PLAYLIST_URLS = {
  direct: 'https://stream.zeno.fm/7wj35elmrravv',
  m3u: 'https://stream.zeno.fm/7wj35elmrravv.m3u',
  pls: 'https://stream.zeno.fm/7wj35elmrravv.pls',
};

export const isLiveStreamConfigured = (url = LIVE_STREAM_URL): boolean => {
  return Boolean(url) && !url.includes('[LIVE_STREAM_URL]') && /^https?:\/\//i.test(url);
};

function higgsImage(id: string, w: number, q: number): string {
  return `https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261130_${id}.png&w=${w}&q=${q}`;
}

export const ROOM_IMAGE_URL = higgsImage('090202_4d0fafbd-23da-4c57-9c79-70ab572912b6', 2400, 88);

export interface CoverAsset {
  url: string;
  color: string;
}

export const FALLBACK_COVERS: CoverAsset[] = [
  { url: higgsImage('090400_76b6c330-8f70-4c36-835d-34f2bb31b76c', 800, 85), color: '#f2d312' },
  { url: higgsImage('091108_3bedfa0b-da92-44d1-88ea-c2f3a8693981', 800, 85), color: '#d8ccb0' },
  { url: higgsImage('090438_64a26b3b-b0ef-47e6-90e6-d972bca28c84', 800, 85), color: '#2c8c84' },
  { url: higgsImage('090504_0e399c06-9148-4e0c-bbd5-5535103f5ca0', 800, 85), color: '#e7c2c3' },
  { url: higgsImage('090544_acb269ad-4031-4c64-8d4b-ab755b86cec1', 800, 85), color: '#ee4f4d' },
  { url: higgsImage('091343_6b4e429d-c76b-47ba-b24a-32e075a56f13', 800, 85), color: '#18181a' },
  { url: higgsImage('090724_281119a3-bfb3-43e1-b1d9-115c6464875b', 800, 85), color: '#d65f2a' },
  { url: higgsImage('090751_d9ffd9d8-0b0c-4024-b6a5-b6eb642138a0', 800, 85), color: '#222a6c' },
  { url: higgsImage('090846_980d0c2a-fb8e-4042-b673-c450a322bbbd', 800, 85), color: '#d61f5b' },
  { url: higgsImage('091235_e3b77c94-f495-40b5-b2bb-949a99ba064a', 800, 85), color: '#b6995c' },
  { url: higgsImage('091006_ee5809cd-2a07-4a43-b98a-09c8250bb061', 800, 85), color: '#c5141d' },
  { url: higgsImage('091037_9f5d0ca4-8c4a-4348-85da-85a2153b2c61', 800, 85), color: '#0d0d0f' },
];

export interface ShowEpisode {
  id: string;
  title: string;
  url: string;
  duration?: string;
  date?: string;
}

export interface RadioShow {
  id: number;
  slug: string;
  title: string;
  subtitle?: string;
  host?: string;
  showTimes: string;
  days: string[];
  startTime: string;
  endTime: string;
  timezone: string;
  categorySlug: string;
  genreSlug?: string;
  coverUrl: string;
  spineColor: string;
  spineHeight: number;
  spineLean: number;
  summary: string;
  about: string[];
  callIn?: string;
  playlistSlugs: string[];
  episodes: ShowEpisode[];
}

export interface ScheduleSlot {
  id: string;
  day: string;
  timeRange: string;
  startHour: number;
  showSlug: string;
  showTitle: string;
  host: string;
  category: string;
}

export interface RadioCategory {
  slug: string;
  name: string;
  description: string;
  coverUrl: string;
  accentColor: string;
}

export interface FeaturePost {
  slug: string;
  title: string;
  eyebrow: string;
  date: string;
  author: string;
  readingTime: string;
  excerpt: string;
  coverUrl: string;
  accentColor: string;
  content: string[];
}

export interface RadioGenre {
  slug: string;
  name: string;
  description: string;
}

export interface PlaylistTrack {
  number: string;
  title: string;
  artist: string;
  album: string;
  duration: string;
  audioUrl?: string;
}

export interface RadioPlaylist {
  slug: string;
  title: string;
  curator: string;
  description: string;
  coverUrl: string;
  color: string;
  updated: string;
  tracks: PlaylistTrack[];
}

/** Deterministic luminance helper for spine text contrast */
export function getContrastTextColor(hex: string): string {
  const clean = hex.replace('#', '');
  const r = parseInt(clean.slice(0, 2), 16) / 255;
  const g = parseInt(clean.slice(2, 4), 16) / 255;
  const b = parseInt(clean.slice(4, 6), 16) / 255;
  const lum = 0.2126 * r + 0.7152 * g + 0.0722 * b;
  return lum > 0.52 ? '#17181c' : '#f6f3ec';
}

/** Deterministic height (101–111px) and lean (±0.85°) per index */
function spineGeometry(index: number): { height: number; lean: number } {
  const hSeed = Math.sin(index * 12.9898 + 4.1414) * 43758.5453;
  const hFrac = hSeed - Math.floor(hSeed);
  const lSeed = Math.sin(index * 78.233 + 1.618) * 19283.471;
  const lFrac = lSeed - Math.floor(lSeed);
  return {
    height: Math.round((101 + hFrac * 10) * 10) / 10,
    lean: Math.round(((lFrac * 2 - 1) * 0.85) * 100) / 100,
  };
}

const JUST_MUSIC_EPISODES: ShowEpisode[] = Array.from({ length: 7 }, (_, i) => {
  const num = 10 + i;
  return {
    id: `jm-${num}`,
    title: `Just Music Selection ${i + 1}`,
    url: LIVE_STREAM_URL,
    date: 'Live Stream',
  };
});

interface RawShowDef {
  slug: string;
  title: string;
  subtitle?: string;
  host?: string;
  showTimes: string;
  days: string[];
  startTime: string;
  endTime: string;
  categorySlug: string;
  genreSlug?: string;
  summary: string;
  about: string[];
  callIn?: string;
  playlistSlugs?: string[];
  episodes?: ShowEpisode[];
}

const RAW_SHOWS: RawShowDef[] = [
  {
    slug: 'morning-grace-devotional',
    title: 'Morning Grace',
    subtitle: 'Mon–Fri · 06:00',
    host: 'Pastor Daniel Okafor',
    showTimes: 'Mon–Fri · 06:00–07:00',
    days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
    startTime: '06:00',
    endTime: '07:00',
    categorySlug: 'devotional-and-inspirational',
    genreSlug: 'devotional',
    summary: 'Start each weekday grounded in scripture, quiet reflection, and purposeful prayer.',
    about: [
      'Morning Grace opens the broadcast day with a steady rhythm of Scripture reading, concise exposition, and guided prayer for families, work, and community.',
      'Designed for listeners commuting or beginning their morning quietly at home, each hour sets a calm, faith-centered foundation for the day ahead.',
    ],
  },
  {
    slug: 'worship-and-praise-hour',
    title: 'Worship Hour',
    subtitle: 'Daily · 07:00',
    host: 'Grace Mensah',
    showTimes: 'Daily · 07:00–08:30',
    days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
    startTime: '07:00',
    endTime: '08:30',
    categorySlug: 'worship-and-praise',
    genreSlug: 'worship',
    summary: 'Uninterrupted congregational worship and intimate acoustic praise.',
    about: [
      'Worship Hour gathers contemporary anthems, timeless sanctuary songs, and spontaneous acoustic moments from worship leaders across Africa and around the world.',
    ],
  },
  {
    slug: 'bible-study-deep-dive',
    title: 'Bible Study',
    subtitle: 'Tue & Thu · 09:00',
    host: 'Emmanuel Olu Falodun',
    showTimes: 'Tue & Thu · 09:00–10:00',
    days: ['Tuesday', 'Thursday'],
    startTime: '09:00',
    endTime: '10:00',
    categorySlug: 'bible-study-and-teaching',
    genreSlug: 'teaching',
    summary: 'Verse-by-verse exploration of Scripture with practical application for daily life.',
    about: [
      'Bible Study walks through books of the Old and New Testaments methodically, unpacking historical context, theological clarity, and everyday obedience.',
    ],
  },
  {
    slug: 'prayer-and-intercession-altar',
    title: 'Prayer Altar',
    subtitle: 'Mon–Fri · 12:00',
    host: 'Intercessors Team',
    showTimes: 'Mon–Fri · 12:00–13:00',
    days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
    startTime: '12:00',
    endTime: '13:00',
    categorySlug: 'prayer-and-meditation',
    genreSlug: 'prayer',
    summary: 'Midday corporate intercession for households, churches, and nations.',
    about: [
      'At the center of every weekday, Prayer Altar pauses the noise of the afternoon for focused biblical intercession, Scripture declarations, and listener prayer requests.',
    ],
    callIn: '+234 (0) 800-ACHIEVER',
  },
  {
    slug: 'christian-news-brief',
    title: 'News Brief',
    subtitle: 'Mon–Fri · 13:00',
    host: 'Samuel Adeyemi',
    showTimes: 'Mon–Fri · 13:00–13:30',
    days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
    startTime: '13:00',
    endTime: '13:30',
    categorySlug: 'christian-news-and-current-events',
    genreSlug: 'talk-and-news',
    summary: 'Thoughtful reporting on faith, culture, missions, and global community developments.',
    about: [
      'News Brief curates verified stories affecting the global Church and civic life, framing current events with biblical discernment and hopeful clarity.',
    ],
  },
  // 6th show (index 5) — Initial focused record on the Record Wall! Contains the 7 real audio files.
  {
    slug: 'just-music',
    title: 'Just Music',
    subtitle: 'Nonstop Selection',
    host: 'Station Curators',
    showTimes: 'Daily · 14:00–16:00',
    days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
    startTime: '14:00',
    endTime: '16:00',
    categorySlug: 'contemporary-christian-music-ccm',
    genreSlug: 'gospel',
    summary: 'Hand-picked gospel and Christian music selections playing straight through with zero clutter.',
    about: [
      'Just Music strips away commentary and puts uplifting gospel, soul, and contemporary Christian recordings front and center.',
      'Listen directly from the Record Wall turntable or browse all seven curated tracks below.',
    ],
    playlistSlugs: ['upcoming-gospel-artists'],
    episodes: JUST_MUSIC_EPISODES,
  },
  {
    slug: 'youth-ignite',
    title: 'Youth Ignite',
    subtitle: 'Wed & Sat · 16:00',
    host: 'Chidi & Ruth',
    showTimes: 'Wed & Sat · 16:00–17:30',
    days: ['Wednesday', 'Saturday'],
    startTime: '16:00',
    endTime: '17:30',
    categorySlug: 'youth-and-young-adults',
    genreSlug: 'youth',
    summary: 'Honest faith conversations, campus stories, and fresh Christian tracks for young adults.',
    about: [
      'Youth Ignite speaks directly to students and emerging leaders navigating calling, relationships, creativity, and resilient faith in a digital age.',
    ],
    playlistSlugs: ['upcoming-gospel-artists'],
  },
  {
    slug: 'kingdom-perspectives',
    title: 'Kingdom Talk',
    subtitle: 'Mon & Thu · 18:00',
    host: 'Dr. Miriam Bello',
    showTimes: 'Mon & Thu · 18:00–19:00',
    days: ['Monday', 'Thursday'],
    startTime: '18:00',
    endTime: '19:00',
    categorySlug: 'talk-shows-and-discussions',
    genreSlug: 'talk-and-news',
    summary: 'Candid roundtable discussions on leadership, ethics, work, and community renewal.',
    about: [
      'Guests from education, business, medicine, and ministry gather to ask how Christian conviction shapes everyday excellence.',
    ],
  },
  {
    slug: 'mission-field-dispatch',
    title: 'Mission Field',
    subtitle: 'Fri · 17:00',
    host: 'Rev. Thomas Kofi',
    showTimes: 'Fri · 17:00–18:00',
    days: ['Friday'],
    startTime: '17:00',
    endTime: '18:00',
    categorySlug: 'mission-and-outreach',
    genreSlug: 'missions',
    summary: 'Dispatches, testimonies, and practical reports from outreach teams serving communities.',
    about: [
      'Mission Field spotlights rural church planting, medical outreach, education initiatives, and cross-cultural gospel partnerships.',
    ],
  },
  {
    slug: 'hymns-of-the-ages',
    title: 'Classic Hymns',
    subtitle: 'Sun · 08:30',
    host: 'Eleanor Wright',
    showTimes: 'Sun · 08:30–10:00',
    days: ['Sunday'],
    startTime: '08:30',
    endTime: '10:00',
    categorySlug: 'classical-and-traditional',
    genreSlug: 'hymns',
    summary: 'Enduring hymns, choral arrangements, and the stories behind classic Christian poetry.',
    about: [
      'Classic Hymns pairs reverent choral and orchestral recordings with brief historical notes on the writers who penned them.',
    ],
  },
  {
    slug: 'contemporary-gospel-mix',
    title: 'Gospel Mix',
    subtitle: 'Daily · 19:00',
    host: 'DJ Covenant',
    showTimes: 'Daily · 19:00–20:00',
    days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
    startTime: '19:00',
    endTime: '20:00',
    categorySlug: 'contemporary-christian-music-ccm',
    genreSlug: 'gospel',
    summary: 'An energetic evening rotation of modern gospel, afrogospel, and urban praise.',
    about: [
      'Unwind from the workday with rhythmic contemporary releases, spotlighting established vocalists and standout independent voices.',
    ],
    playlistSlugs: ['upcoming-gospel-artists'],
  },
  {
    slug: 'evening-psalms',
    title: 'Evening Psalms',
    subtitle: 'Nightly · 21:00',
    host: 'Naomi Balogun',
    showTimes: 'Nightly · 21:00–22:00',
    days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
    startTime: '21:00',
    endTime: '22:00',
    categorySlug: 'prayer-and-meditation',
    genreSlug: 'meditation',
    summary: 'Quiet readings from the Psalms paired with gentle instrumental underscore.',
    about: [
      'Evening Psalms closes the bustle of the day with unhurried scripture meditation and peaceful prayers for rest.',
    ],
  },
  {
    slug: 'upcoming-gospel-artists',
    title: 'New Voices',
    subtitle: 'Sat · 11:00',
    host: 'Tobi Adebayo',
    showTimes: 'Sat · 11:00–12:30',
    days: ['Saturday'],
    startTime: '11:00',
    endTime: '12:30',
    categorySlug: 'contemporary-christian-music-ccm',
    genreSlug: 'gospel',
    summary: 'Spotlighting emerging gospel songwriters, choir directors, and independent releases.',
    about: [
      'Each Saturday we introduce fresh voices carrying sincere worship and lyrical craft from local studios to global listeners.',
    ],
    playlistSlugs: ['upcoming-gospel-artists'],
  },
  {
    slug: 'sunday-sanctuary',
    title: 'Sanctuary',
    subtitle: 'Sun · 10:00',
    host: 'Chapel Ensemble',
    showTimes: 'Sun · 10:00–11:30',
    days: ['Sunday'],
    startTime: '10:00',
    endTime: '11:30',
    categorySlug: 'worship-and-praise',
    genreSlug: 'worship',
    summary: 'Sunday morning liturgy, scripture reading, sermon highlight, and choral worship.',
    about: [
      'For listeners travelling, resting at home, or joining from afar, Sanctuary offers a complete Sunday morning gathering online.',
    ],
  },
  {
    slug: 'family-and-faith',
    title: 'Family & Faith',
    subtitle: 'Tue · 18:00',
    host: 'David & Sarah Eze',
    showTimes: 'Tue · 18:00–19:00',
    days: ['Tuesday'],
    startTime: '18:00',
    endTime: '19:00',
    categorySlug: 'talk-shows-and-discussions',
    genreSlug: 'talk-and-news',
    summary: 'Warm, practical encouragement for marriage, parenting, and multigenerational homes.',
    about: [
      'Rooted in real-life experience and biblical grace, Family & Faith addresses the joys and challenges of building strong households.',
    ],
  },
  {
    slug: 'choir-and-symphony',
    title: 'Choir Hour',
    subtitle: 'Sun · 15:00',
    host: 'Music Library',
    showTimes: 'Sun · 15:00–16:00',
    days: ['Sunday'],
    startTime: '15:00',
    endTime: '16:00',
    categorySlug: 'classical-and-traditional',
    genreSlug: 'hymns',
    summary: 'Sacred orchestral works, cathedral choirs, and traditional anthems.',
    about: [
      'An unhurried Sunday afternoon listening session dedicated to sacred choral craft across centuries and continents.',
    ],
  },
  {
    slug: 'wisdom-for-leaders',
    title: 'Leader Table',
    subtitle: 'Thu · 11:00',
    host: 'Emmanuel Olu Falodun',
    showTimes: 'Thu · 11:00–12:00',
    days: ['Thursday'],
    startTime: '11:00',
    endTime: '12:00',
    categorySlug: 'bible-study-and-teaching',
    genreSlug: 'teaching',
    summary: 'Biblical principles for integrity, stewardship, mentoring, and servant leadership.',
    about: [
      'Drawing from years of Christian leadership teaching, Leader Table equips pastors, entrepreneurs, and community organizers to lead with character.',
    ],
  },
  {
    slug: 'campus-revival',
    title: 'Campus Hour',
    subtitle: 'Fri · 20:00',
    host: 'Fellowship Collective',
    showTimes: 'Fri · 20:00–21:00',
    days: ['Friday'],
    startTime: '20:00',
    endTime: '21:00',
    categorySlug: 'youth-and-young-adults',
    genreSlug: 'youth',
    summary: 'Live recordings, testimonies, and prayer moments from university fellowships.',
    about: [
      'Campus Hour captures the energy of students gathering in song, Scripture study, and shared outreach.',
    ],
  },
  {
    slug: 'testimony-live',
    title: 'Testimony Live',
    subtitle: 'Sat · 18:00',
    host: 'Esther Nwosu',
    showTimes: 'Sat · 18:00–19:00',
    days: ['Saturday'],
    startTime: '18:00',
    endTime: '19:00',
    categorySlug: 'devotional-and-inspirational',
    genreSlug: 'devotional',
    summary: 'First-hand stories of perseverance, answered prayer, and renewed hope.',
    about: [
      'Ordinary believers share extraordinary journeys of grace, reminding listeners that no season is beyond restoration.',
    ],
  },
  {
    slug: 'gospel-classics',
    title: 'Gold Gospel',
    subtitle: 'Mon–Fri · 10:00',
    host: 'Station Archive',
    showTimes: 'Mon–Fri · 10:00–11:00',
    days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
    startTime: '10:00',
    endTime: '11:00',
    categorySlug: 'classical-and-traditional',
    genreSlug: 'hymns',
    summary: 'Timeless gospel recordings and beloved choir standards from past decades.',
    about: [
      'Revisit the classic arrangements and foundational voices that shaped generations of Christian worship music.',
    ],
  },
  {
    slug: 'outreach-stories',
    title: 'Hands & Feet',
    subtitle: 'Wed · 11:00',
    host: 'Mercy Network',
    showTimes: 'Wed · 11:00–12:00',
    days: ['Wednesday'],
    startTime: '11:00',
    endTime: '12:00',
    categorySlug: 'mission-and-outreach',
    genreSlug: 'missions',
    summary: 'Practical service stories from food banks, shelters, schools, and local volunteers.',
    about: [
      'Hands & Feet celebrates faithful, quiet compassion in neighborhoods near and far.',
    ],
  },
  {
    slug: 'night-watch-prayers',
    title: 'Night Watch',
    subtitle: 'Nightly · 23:00',
    host: 'Watchmen Desk',
    showTimes: 'Nightly · 23:00–00:00',
    days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
    startTime: '23:00',
    endTime: '00:00',
    categorySlug: 'prayer-and-meditation',
    genreSlug: 'prayer',
    summary: 'Late-night prayer companionship and serene instrumental worship.',
    about: [
      'For night-shift workers, travelers, and quiet intercessors, Night Watch keeps a steady lamp burning until midnight.',
    ],
  },
];

export const SHOWS: RadioShow[] = RAW_SHOWS.map((show, idx) => {
  const cover = FALLBACK_COVERS[idx % FALLBACK_COVERS.length];
  const geo = spineGeometry(idx);
  return {
    id: idx + 1,
    slug: show.slug,
    title: show.title,
    subtitle: show.subtitle,
    host: show.host,
    showTimes: show.showTimes,
    days: show.days,
    startTime: show.startTime,
    endTime: show.endTime,
    timezone: BRAND.stationTimezone,
    categorySlug: show.categorySlug,
    genreSlug: show.genreSlug,
    coverUrl: cover.url,
    spineColor: cover.color,
    spineHeight: geo.height,
    spineLean: geo.lean,
    summary: show.summary,
    about: show.about,
    callIn: show.callIn || BRAND.callInLine,
    playlistSlugs: show.playlistSlugs || [],
    episodes:
      show.episodes && show.episodes.length > 0
        ? show.episodes
        : [
            {
              id: `${show.slug}-live`,
              title: `${show.title} — Live Stream`,
              url: LIVE_STREAM_URL,
              date: 'Live Stream',
            },
          ],
  };
});

export function getShowBySlug(slug: string): RadioShow | undefined {
  return SHOWS.find((s) => s.slug === slug);
}

export const CATEGORIES: RadioCategory[] = [
  {
    slug: 'mission-and-outreach',
    name: 'Mission & Outreach',
    description: 'Field reports, service stories, and global gospel partnerships.',
    coverUrl: FALLBACK_COVERS[8].url,
    accentColor: FALLBACK_COVERS[8].color,
  },
  {
    slug: 'christian-news-and-current-events',
    name: 'Christian News & Current Events',
    description: 'Measured commentary on faith, society, and worldwide church life.',
    coverUrl: FALLBACK_COVERS[4].url,
    accentColor: FALLBACK_COVERS[4].color,
  },
  {
    slug: 'youth-and-young-adults',
    name: 'Youth & Young Adults',
    description: 'Honest conversations and fresh soundtracks for emerging generations.',
    coverUrl: FALLBACK_COVERS[6].url,
    accentColor: FALLBACK_COVERS[6].color,
  },
  {
    slug: 'prayer-and-meditation',
    name: 'Prayer & Meditation',
    description: 'Guided intercession, evening Psalms, and quiet spiritual reflection.',
    coverUrl: FALLBACK_COVERS[7].url,
    accentColor: FALLBACK_COVERS[7].color,
  },
  {
    slug: 'talk-shows-and-discussions',
    name: 'Talk Shows & Discussions',
    description: 'Long-form roundtables on family, vocation, and Christian leadership.',
    coverUrl: FALLBACK_COVERS[1].url,
    accentColor: FALLBACK_COVERS[1].color,
  },
  {
    slug: 'classical-and-traditional',
    name: 'Classical & Traditional',
    description: 'Beloved hymns, cathedral choirs, and foundational sacred repertoire.',
    coverUrl: FALLBACK_COVERS[9].url,
    accentColor: FALLBACK_COVERS[9].color,
  },
  {
    slug: 'devotional-and-inspirational',
    name: 'Devotional & Inspirational',
    description: 'Daily scripture readings and testimonies to steady the heart.',
    coverUrl: FALLBACK_COVERS[0].url,
    accentColor: FALLBACK_COVERS[0].color,
  },
  {
    slug: 'contemporary-christian-music-ccm',
    name: 'Contemporary Christian Music (CCM)',
    description: 'Modern praise, gospel selections, and independent artist spotlights.',
    coverUrl: FALLBACK_COVERS[5].url,
    accentColor: FALLBACK_COVERS[5].color,
  },
  {
    slug: 'bible-study-and-teaching',
    name: 'Bible Study & Teaching',
    description: 'Clear, verse-by-verse teaching rooted in historic Christian faith.',
    coverUrl: FALLBACK_COVERS[2].url,
    accentColor: FALLBACK_COVERS[2].color,
  },
  {
    slug: 'worship-and-praise',
    name: 'Worship & Praise',
    description: 'Uninterrupted worship hours and Sunday sanctuary gatherings.',
    coverUrl: FALLBACK_COVERS[3].url,
    accentColor: FALLBACK_COVERS[3].color,
  },
];

export const FEATURE_POSTS: FeaturePost[] = [
  {
    slug: 'easy-to-listen-to-any-time-and-any-where',
    title: 'Easy to Listen to, Any Time and Any Where',
    eyebrow: 'Station Note · 01',
    date: 'November 30, 2026',
    author: 'The Top Achievers Radio',
    readingTime: '3 min read',
    excerpt:
      'Whether you are commuting, studying, resting at home, or working abroad, tune in smoothly across desktop and mobile without losing your place.',
    coverUrl: FALLBACK_COVERS[0].url,
    accentColor: FALLBACK_COVERS[0].color,
    content: [
      'Online radio was built for real schedules. Instead of waiting for a fixed FM tower signal, The Top Achievers Radio travels wherever your day takes you—on a quiet morning desk, during a long drive, or late at night with headphones on.',
      'Our Record Wall player stays anchored across every page you browse. Start a live broadcast or pull a record from the shelf, then explore the weekly schedule, show notes, or playlists while the audio keeps flowing uninterrupted.',
      'Every program is crafted with clarity and restraint: warm teaching, faithful worship, and genuine encouragement for believers around the world.',
    ],
  },
  {
    slug: 'easy-to-listen-to-any-time-and-any-where-2',
    title: 'Built Around Quiet Focus and Curated Shows',
    eyebrow: 'Station Note · 02',
    date: 'November 24, 2026',
    author: 'Editorial Desk',
    readingTime: '3 min read',
    excerpt:
      'Twenty-two regular broadcasts organized like a living-room vinyl shelf—pull any spine to inspect show times, hosts, and available recordings.',
    coverUrl: FALLBACK_COVERS[2].url,
    accentColor: FALLBACK_COVERS[2].color,
    content: [
      'Great radio feels like stepping into a calm, well-lit room with a thoughtful shelf of records. Rather than burying programs under endless menus, we arranged all twenty-two station shows right along the wall.',
      'Use the cover row, drag sideways, step with your arrow keys, or pull a spine directly off the shelf. Shows with archived audio play right from the turntable sleeve; live broadcasts stream straight through one unified player.',
      'From Morning Grace at dawn to Night Watch before midnight, each program fits naturally into the rhythm of a week.',
    ],
  },
  {
    slug: 'easy-to-listen-to-any-time-and-any-where-3',
    title: 'Community Prayer, Music, and Practical Teaching',
    eyebrow: 'Station Note · 03',
    date: 'November 18, 2026',
    author: 'Programming Team',
    readingTime: '4 min read',
    excerpt:
      'From emerging gospel artists to midday intercession and Bible study, discover how the ten podcast series connect listeners worldwide.',
    coverUrl: FALLBACK_COVERS[7].url,
    accentColor: FALLBACK_COVERS[7].color,
    content: [
      'A Christian radio station is more than background music—it is a shared table. Our ten series span prayer and meditation, youth discussions, Christian news, classical hymns, missions dispatches, and contemporary gospel.',
      'Listeners can send prayer requests during Prayer Altar, discover new releases through the Upcoming Gospel Artists playlist, and revisit teaching outlines on individual show pages.',
      'Thank you for listening, praying with us, and sharing The Top Achievers Radio with friends and family.',
    ],
  },
];

export const GENRES: RadioGenre[] = [
  { slug: 'worship', name: 'Worship', description: 'Congregational songs and acoustic praise sets.' },
  { slug: 'gospel', name: 'Gospel & CCM', description: 'Contemporary gospel, soul, and curated music selections.' },
  { slug: 'hymns', name: 'Hymns & Choral', description: 'Classic hymns, orchestral arrangements, and choir hours.' },
  { slug: 'teaching', name: 'Bible Teaching', description: 'Expositional studies and leadership mentorship.' },
  { slug: 'prayer', name: 'Prayer & Devotional', description: 'Intercession, Psalms, and guided quiet hours.' },
  { slug: 'talk-and-news', name: 'Talk & News', description: 'Christian current events, family life, and roundtables.' },
  { slug: 'youth', name: 'Youth & Campus', description: 'Conversations and tracks for young adults.' },
  { slug: 'missions', name: 'Missions & Outreach', description: 'Reports and stories from outreach teams worldwide.' },
  { slug: 'meditation', name: 'Instrumental & Reflection', description: 'Quiet underscore for reading and evening rest.' },
  { slug: 'devotional', name: 'Devotional', description: 'Short daily encouragement and testimonies.' },
];

export const PLAYLISTS: RadioPlaylist[] = [
  {
    slug: 'upcoming-gospel-artists',
    title: 'Upcoming Gospel Artists',
    curator: 'The Top Achievers Radio',
    description:
      'A curated listening shelf introducing emerging gospel songwriters and fresh studio tracks featured on Just Music and New Voices.',
    coverUrl: FALLBACK_COVERS[5].url,
    color: FALLBACK_COVERS[5].color,
    updated: 'November 2026',
    tracks: JUST_MUSIC_EPISODES.map((ep, idx) => ({
      number: String(idx + 1).padStart(2, '0'),
      title: ep.title,
      artist: 'Featured Gospel Selection',
      album: 'Just Music Archive · Vol. 1',
      duration: 'Archive',
      audioUrl: ep.url,
    })),
  },
  {
    slug: 'morning-worship-essentials',
    title: 'Morning Worship Essentials',
    curator: 'Grace Mensah',
    description: 'Peaceful acoustic worship and reflective songs curated for quiet weekday mornings.',
    coverUrl: FALLBACK_COVERS[3].url,
    color: FALLBACK_COVERS[3].color,
    updated: 'November 2026',
    tracks: [],
  },
  {
    slug: 'evening-reflection-psalms',
    title: 'Evening Reflection & Psalms',
    curator: 'Naomi Balogun',
    description: 'Unplugged piano, strings, and scripture readings prepared for late-night stillness.',
    coverUrl: FALLBACK_COVERS[7].url,
    color: FALLBACK_COVERS[7].color,
    updated: 'October 2026',
    tracks: [],
  },
];

export const DAYS_OF_WEEK = [
  'Monday',
  'Tuesday',
  'Wednesday',
  'Thursday',
  'Friday',
  'Saturday',
  'Sunday',
];

export const SCHEDULE: ScheduleSlot[] = DAYS_OF_WEEK.flatMap((day) => {
  const dayShows = SHOWS.filter((s) => s.days.includes(day));
  return dayShows
    .map((s) => ({
      id: `${day.toLowerCase()}-${s.slug}`,
      day,
      timeRange: `${s.startTime}–${s.endTime}`,
      startHour: parseInt(s.startTime.split(':')[0], 10) || 0,
      showSlug: s.slug,
      showTitle: s.title,
      host: s.host || 'Station Host',
      category: CATEGORIES.find((c) => c.slug === s.categorySlug)?.name || 'Program',
    }))
    .sort((a, b) => a.startHour - b.startHour);
});

export function getCategoryBySlug(slug: string): RadioCategory | undefined {
  return CATEGORIES.find((c) => c.slug === slug);
}

export function getFeaturePostBySlug(slug: string): FeaturePost | undefined {
  return FEATURE_POSTS.find((p) => p.slug === slug);
}

export function getPlaylistBySlug(slug: string): RadioPlaylist | undefined {
  return PLAYLISTS.find((p) => p.slug === slug);
}

export function getShowsByCategory(categorySlug: string): RadioShow[] {
  return SHOWS.filter((s) => s.categorySlug === categorySlug);
}

export function getShowsByGenre(genreSlug: string): RadioShow[] {
  return SHOWS.filter((s) => s.genreSlug === genreSlug);
}

export function getCurrentScheduledShow(date = new Date()): RadioShow {
  const dayName = DAYS_OF_WEEK[(date.getDay() + 6) % 7];
  const hour = date.getHours();
  const candidates = SHOWS.filter((s) => s.days.includes(dayName));
  const match = candidates.find((s) => {
    const start = parseInt(s.startTime.split(':')[0], 10);
    const end = parseInt(s.endTime.split(':')[0], 10) || 24;
    return hour >= start && hour < end;
  });
  return match || SHOWS[5]; // default to Just Music if between scheduled slots
}
