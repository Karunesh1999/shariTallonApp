import type { AlbumItem, ConcertEventItem, LessonProgramItem, PlaylistItem, TrackItem } from '../types'
import shariHeroImg from '../assets/images/hero/shari-tallon-hero.jpg'
import shariLiveImg from '../assets/images/hero/shari-live-performance.jpg'
import sundaySerenadeImg from '../assets/images/concerts/sunday-serenade.jpg'
import liveSundaySerenadeImg from '../assets/images/concerts/live-sunday-serenade.png'
import flutePerformanceImg from '../assets/images/concerts/shari-flute-performance.jpg'
import enchanteeImg from '../assets/images/concerts/enchantee.jpg'
import fathersWaltzImg from '../assets/images/concerts/fathers-waltz.jpg'
import houseConcertsImg from '../assets/images/concerts/house-concerts.jpg'
import familyConcertsImg from '../assets/images/concerts/family-concerts.jpg'
import eduPreschoolImg from '../assets/images/education/preschool-music.jpg'
import eduLessonsImg from '../assets/images/education/music-lessons.jpg'
import eduSchoolsImg from '../assets/images/education/school-programs.jpg'
import eduExceptionalImg from '../assets/images/education/exceptional-students.jpg'

export const ARTIST_IMAGES = {
  portrait: shariHeroImg,
  livePerformance: shariLiveImg,
  sundaySerenade: sundaySerenadeImg,
  liveSundaySerenade: liveSundaySerenadeImg,
  flutePerformance: flutePerformanceImg,
  houseConcerts: houseConcertsImg,
  familyConcerts: familyConcertsImg,
  musicLessons: eduLessonsImg,
  enchantee: enchanteeImg,
  fathersWaltz: fathersWaltzImg,
}

export const ALL_TRACKS: TrackItem[] = [
  {
    id: 'rain-and-sunshine',
    title: 'Rain and Sunshine',
    artist: 'Shari Tallon',
    subtitle: 'Piano & Flute · 03:47',
    duration: '03:47',
    durationSec: 227,
    category: 'Piano & Flute',
    icon: 'water_drop',
    bgClass: 'bg-soft-lavender',
    textClass: 'text-primary',
    albumId: 'rain-and-sunshine-album',
    coverImage: sundaySerenadeImg,
    bandcampUrl: 'https://sharitallon.bandcamp.com/',
  },
  {
    id: 'evening-sanctuary',
    title: 'Evening Sanctuary',
    artist: 'Shari Tallon',
    subtitle: 'Solo Piano · 04:12',
    duration: '04:12',
    durationSec: 252,
    category: 'Piano',
    icon: 'nights_stay',
    bgClass: 'bg-warm-pink',
    textClass: 'text-on-warm-pink',
    albumId: 'evening-sanctuary-album',
    coverImage: liveSundaySerenadeImg,
    bandcampUrl: 'https://sharitallon.bandcamp.com/',
  },
  {
    id: 'morning-mist',
    title: 'Morning Mist',
    artist: 'Shari Tallon',
    subtitle: 'Flute Solo · 03:25',
    duration: '03:25',
    durationSec: 205,
    category: 'Flute',
    icon: 'spa',
    bgClass: 'bg-surface-container-high',
    textClass: 'text-primary',
    albumId: 'flute-meditations',
    coverImage: flutePerformanceImg,
    bandcampUrl: 'https://sharitallon.bandcamp.com/album/the-flow',
  },
  {
    id: 'quiet-meadow-breeze',
    title: 'Quiet Meadow Breeze',
    artist: 'Shari Tallon',
    subtitle: 'Piano & Flute · 05:04',
    duration: '05:04',
    durationSec: 304,
    category: 'Sleep',
    icon: 'air',
    bgClass: 'bg-soft-lavender',
    textClass: 'text-primary',
    albumId: 'quiet-horizons',
    coverImage: enchanteeImg,
    bandcampUrl: 'https://sharitallon.bandcamp.com/',
  },
  {
    id: 'silver-mist-at-dawn',
    title: 'Silver Mist at Dawn',
    artist: 'Shari Tallon',
    subtitle: 'Flute Solo · 04:05',
    duration: '04:05',
    durationSec: 245,
    category: 'Flute',
    icon: 'blur_on',
    bgClass: 'bg-kids-mint',
    textClass: 'text-on-kids-mint',
    albumId: 'rain-and-sunshine-album',
    coverImage: flutePerformanceImg,
    bandcampUrl: 'https://sharitallon.bandcamp.com/',
  },
  {
    id: 'softly-falling-leaves',
    title: 'Softly Falling Leaves',
    artist: 'Shari Tallon',
    subtitle: 'Solo Piano · 03:32',
    duration: '03:32',
    durationSec: 212,
    category: 'Piano',
    icon: 'eco',
    bgClass: 'bg-warm-pink',
    textClass: 'text-on-warm-pink',
    albumId: 'rain-and-sunshine-album',
    coverImage: fathersWaltzImg,
    bandcampUrl: 'https://sharitallon.bandcamp.com/album/my-piano-and-me',
  },
  {
    id: 'still-waters',
    title: 'Still Waters',
    artist: 'Shari Tallon',
    subtitle: 'Piano & Flute · 04:18',
    duration: '04:18',
    durationSec: 258,
    category: 'Sleep',
    icon: 'waves',
    bgClass: 'bg-soft-lavender',
    textClass: 'text-primary',
    albumId: 'rain-and-sunshine-album',
    coverImage: shariLiveImg,
    bandcampUrl: 'https://sharitallon.bandcamp.com/',
  },
  {
    id: 'whispering-pines',
    title: 'Whispering Pines (Flute)',
    artist: 'Shari Tallon',
    subtitle: 'Flute Meditation · 04:40',
    duration: '04:40',
    durationSec: 280,
    category: 'Flute',
    icon: 'forest',
    bgClass: 'bg-surface-container-high',
    textClass: 'text-primary',
    albumId: 'quiet-horizons',
    coverImage: flutePerformanceImg,
    bandcampUrl: 'https://sharitallon.bandcamp.com/',
  },
]

export const ALBUMS: AlbumItem[] = [
  {
    id: 'quiet-horizons',
    title: 'Quiet Horizons',
    subtitle: '10 Original Tracks · 38 min',
    year: '2024',
    trackCount: 10,
    durationLabel: '38 min',
    icon: 'album',
    bgClass: 'bg-soft-lavender',
    textClass: 'text-primary',
    coverImage: sundaySerenadeImg,
    tracks: ALL_TRACKS.filter((t) =>
      ['rain-and-sunshine', 'quiet-meadow-breeze', 'whispering-pines', 'still-waters'].includes(t.id),
    ),
  },
  {
    id: 'evening-sanctuary-album',
    title: 'Evening Sanctuary',
    subtitle: '2024 · 12 Tracks',
    year: '2024',
    trackCount: 12,
    durationLabel: '45 min',
    icon: 'piano',
    bgClass: 'bg-soft-lavender',
    textClass: 'text-primary',
    coverImage: liveSundaySerenadeImg,
    tracks: ALL_TRACKS.filter((t) =>
      ['evening-sanctuary', 'softly-falling-leaves', 'still-waters'].includes(t.id),
    ),
  },
  {
    id: 'rain-and-sunshine-album',
    title: 'Rain and Sunshine',
    subtitle: '2023 · 9 Tracks',
    year: '2023',
    trackCount: 9,
    durationLabel: '34 min',
    icon: 'water_drop',
    bgClass: 'bg-warm-pink',
    textClass: 'text-on-warm-pink',
    coverImage: enchanteeImg,
    tracks: ALL_TRACKS.filter((t) => t.albumId === 'rain-and-sunshine-album'),
  },
  {
    id: 'flute-meditations',
    title: 'Flute Meditations',
    subtitle: '2022 · 8 Tracks',
    year: '2022',
    trackCount: 8,
    durationLabel: '30 min',
    icon: 'spa',
    bgClass: 'bg-surface-container-high',
    textClass: 'text-primary',
    coverImage: flutePerformanceImg,
    tracks: ALL_TRACKS.filter((t) =>
      ['morning-mist', 'silver-mist-at-dawn', 'whispering-pines'].includes(t.id),
    ),
  },
  {
    id: 'starlight-lullabies',
    title: 'Starlight Lullabies',
    subtitle: '2021 · 11 Tracks',
    year: '2021',
    trackCount: 11,
    durationLabel: '39 min',
    icon: 'bedtime',
    bgClass: 'bg-kids-lavender',
    textClass: 'text-on-kids-lavender',
    coverImage: fathersWaltzImg,
    tracks: ALL_TRACKS.filter((t) =>
      ['quiet-meadow-breeze', 'still-waters', 'evening-sanctuary'].includes(t.id),
    ),
  },
]

export const DEFAULT_PLAYLISTS: PlaylistItem[] = [
  {
    id: 'evening-meditation',
    title: 'Evening Meditation',
    subtitle: '12 Tracks · 45 min',
    icon: 'self_improvement',
    bgClass: 'bg-soft-lavender',
    textClass: 'text-primary',
    trackIds: ['evening-sanctuary', 'quiet-meadow-breeze', 'still-waters'],
  },
  {
    id: 'bedtime-lullabies',
    title: 'Bedtime Lullabies',
    subtitle: '9 Tracks · Kids & Family',
    icon: 'bedtime',
    bgClass: 'bg-kids-mint',
    textClass: 'text-on-kids-mint',
    trackIds: ['still-waters', 'softly-falling-leaves', 'silver-mist-at-dawn'],
  },
  {
    id: 'morning-focus-piano',
    title: 'Morning Focus Piano',
    subtitle: '15 Tracks · 52 min',
    icon: 'wb_sunny',
    bgClass: 'bg-warm-pink',
    textClass: 'text-on-warm-pink',
    trackIds: ['rain-and-sunshine', 'morning-mist', 'whispering-pines'],
  },
]

export const RADIO_CHANNELS = [
  {
    id: 'solo-piano',
    title: 'Solo Piano',
    subtitle: 'Active now',
    nowPlaying: 'Whispering Pines (Flute)',
    icon: 'piano',
    bgClass: 'bg-soft-lavender',
    textClass: 'text-on-soft-lavender',
    subTextClass: 'text-on-surface-variant',
  },
  {
    id: 'kids-lullabies',
    title: 'Kids Lullabies',
    subtitle: 'Gentle bedtime',
    nowPlaying: 'Moonbeam Lullaby (Gentle Piano)',
    icon: 'child_care',
    bgClass: 'bg-kids-mint',
    textClass: 'text-on-kids-mint',
    subTextClass: 'text-on-kids-mint',
  },
]

export const CONCERT_EVENTS: ConcertEventItem[] = [
  {
    id: 'house-concerts',
    eyebrow: 'Solo & The Free Spirits',
    title: 'House Concerts',
    dateLabel: 'Available Year-Round',
    location: 'Toronto, Collingwood & GTA',
    description:
      'Intimate piano and flute performances for private gatherings, weddings, special events, and living-room concerts.',
    ctaLabel: 'Enquire for House Concert',
    image: houseConcertsImg,
    bookingType: 'House Concert / Private Event',
  },
  {
    id: 'family-concerts',
    eyebrow: 'All-Ages Interactive Show',
    title: 'Concerts for Family Audiences',
    dateLabel: 'Schools & Festivals',
    location: 'Ontario & Online',
    description:
      'Interactive musical performances featuring singing, movement, dancing, percussion, ukuleles, and audience participation.',
    ctaLabel: 'Book Family Show',
    image: familyConcertsImg,
    bookingType: 'Family Concert / School Program',
  },
]

export const LESSON_PROGRAMS: LessonProgramItem[] = [
  {
    id: 'private-lessons',
    eyebrow: 'Online Worldwide · Toronto Area',
    title: 'Private Music Lessons',
    description:
      'Supportive, personalized instruction in Piano, Flute, Guitar, Ukulele, Singing, Drums, and Music Theory.',
    tags: ['Piano', 'Flute', 'Guitar', 'Ukulele', 'Singing', 'Music Theory'],
    image: eduLessonsImg,
    ctaLabel: 'Book Free 15-Min Zoom Consult',
    bookingType: 'Free 15-Min Zoom Consultation',
  },
  {
    id: 'preschool-music',
    eyebrow: 'Early Childhood (Ages 1–5)',
    title: 'Preschool & Toddler Programs',
    description:
      'Joyful sessions where babies and toddlers explore rhythm, movement, singing, and hands-on instruments.',
    tags: ['Toddle Tunes', 'Rainbow Rockers', 'Little Mozarts', 'Keyboards for Casa'],
    image: eduPreschoolImg,
    ctaLabel: 'Inquire for Preschool',
    bookingType: 'Family Concert / School Program',
  },
  {
    id: 'school-workshops',
    eyebrow: 'Classrooms & Educators',
    title: 'Music for Schools & Workshops',
    description:
      'Hands-on music workshops, rhythm, percussion, songwriting, and practical music resources for schools.',
    tags: ['Rhythm & Percussion', 'Songwriting', 'Classroom Concerts'],
    image: eduSchoolsImg,
    ctaLabel: 'Request School Workshop',
    bookingType: 'Family Concert / School Program',
  },
  {
    id: 'exceptional-students',
    eyebrow: 'Inclusive Learning',
    title: 'Exceptional Students',
    description:
      'Over 20 years of specialized experience providing individualized, respectful music sessions centered on joy.',
    tags: ['Adaptive Pace', 'Sensory Friendly', 'Creative Expression'],
    image: eduExceptionalImg,
    ctaLabel: 'Book Consultation',
    bookingType: 'Free 15-Min Zoom Consultation',
  },
]

export const SOCIAL_LINKS = [
  { id: 'bandcamp', label: 'Bandcamp', href: 'https://sharitallon.bandcamp.com/' },
  { id: 'youtube', label: 'YouTube', href: 'https://www.youtube.com/@sharitallon' },
  { id: 'instagram', label: 'Instagram', href: 'https://www.instagram.com/sharipiano/' },
  { id: 'website', label: 'Website', href: 'https://sharitallonmusic.com' },
]
