import type {
  AboutItem,
  BookingOption,
  ConcertFormat,
  EducationProgram,
  MusicTrack,
  SocialLink,
  Testimonial,
} from '../types'

// Local Ultra HD / 4K Clean Images from original sharitallonmusic.com
import heroShari from '../assets/images/hero/shari-tallon-hero.jpg'
import heroHouseConcert from '../assets/images/hero/house-concert-collingwood.jpg'
import heroLivePerformance from '../assets/images/hero/shari-live-performance.jpg'

import concertHouse from '../assets/images/concerts/house-concerts.jpg'
import concertFamily from '../assets/images/concerts/family-concerts.jpg'
import concertSundaySerenade from '../assets/images/concerts/sunday-serenade.jpg'
import concertLiveSundaySerenade from '../assets/images/concerts/live-sunday-serenade.png'
import concertFlute from '../assets/images/concerts/shari-flute-performance.jpg'
import concertEnchantee from '../assets/images/concerts/enchantee.jpg'
import concertFathersWaltz from '../assets/images/concerts/fathers-waltz.jpg'

import eduPreschool from '../assets/images/education/preschool-music.jpg'
import eduLessons from '../assets/images/education/music-lessons.jpg'
import eduSchools from '../assets/images/education/school-programs.jpg'
import eduExceptional from '../assets/images/education/exceptional-students.jpg'

import advocacyPress from '../assets/images/advocacy/advocacy-press.jpg'
import advocacyCommunity from '../assets/images/advocacy/community-advocacy.jpg'

export const IMAGES = {
  heroShari,
  heroHouseConcert,
  heroLivePerformance,
  concertHouse,
  concertFamily,
  concertSundaySerenade,
  concertLiveSundaySerenade,
  concertFlute,
  concertEnchantee,
  concertFathersWaltz,
  eduPreschool,
  eduLessons,
  eduSchools,
  eduExceptional,
  advocacyPress,
  advocacyCommunity,
}

export const HERO_SLIDES = [
  {
    id: 'hero-portrait',
    src: IMAGES.heroShari,
    alt: 'Shari Tallon portrait with grand piano and silver concert flute',
  },
  {
    id: 'hero-collingwood',
    src: IMAGES.heroHouseConcert,
    alt: 'Shari Tallon performing intimate house concert at grand piano in Collingwood',
  },
  {
    id: 'hero-performance',
    src: IMAGES.heroLivePerformance,
    alt: 'Shari Tallon live stage concert performance',
  },
]

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 'host-testimonial',
    quote:
      '“Shari’s house concert was pure magic! Her intimate piano and flute melodies filled our home with warmth and beauty. Our guests are still raving about it.”',
    source: 'Collingwood House Concert Host · Verified Review',
  },
  {
    id: 'lesson-testimonial',
    quote:
      '“Shari is an extraordinary music teacher. Her patient, encouraging approach has transformed my daughter’s love for the piano. Highly recommended for all ages.”',
    source: 'Toronto Parent · Verified Music Lessons Review',
  },
]

export const CONCERT_FORMATS: ConcertFormat[] = [
  {
    id: 'house-concerts',
    eyebrow: 'Solo & The Free Spirits',
    title: 'House Concerts',
    description:
      'Intimate piano and flute performances for private gatherings, weddings, special events, and house concerts. Available as solo performances or with The Free Spirits.',
    ctaLabel: 'Enquire for House Concert',
    image: IMAGES.concertHouse,
    imageAlt: 'Intimate house concert setting with grand piano and warm lamps in Collingwood',
    bookingType: 'House Concert / Private Event',
  },
  {
    id: 'family-concerts',
    eyebrow: 'All-Ages Interactive Show',
    title: 'Concerts for Family Audiences',
    description:
      'Interactive musical performances featuring singing, movement, dancing, percussion, ukuleles, and audience participation across Ontario.',
    ctaLabel: 'Book Family Show',
    image: IMAGES.concertFamily,
    imageAlt: 'All-ages family concert performance with live stage instruments',
    bookingType: 'Family Concert / School Program',
  },
]

// Real authentic Bandcamp and streaming releases from sharitallonmusic.com
export const MUSIC_TRACKS: MusicTrack[] = [
  {
    id: 'sunday-serenade',
    category: 'Original Piano Album',
    title: 'Sunday Serenade',
    subtitle: 'Original album composition for piano & flute',
    image: IMAGES.concertSundaySerenade,
    imageAlt: 'Sunday Serenade album cover',
    href: 'https://sharitallon.bandcamp.com/album/sunday-serenade-live',
  },
  {
    id: 'live-sunday-serenade',
    category: 'Live Acoustic',
    title: 'Live Sunday Serenade',
    subtitle: 'Live acoustic recording at the grand piano',
    image: IMAGES.concertLiveSundaySerenade,
    imageAlt: 'Live Sunday Serenade CD cover',
    href: 'https://sharitallon.bandcamp.com/album/sunday-serenade-live',
  },
  {
    id: 'shari-flute',
    category: 'Flute & Piano Duet',
    title: 'The Flow',
    subtitle: 'Original acoustic arrangements & classical fusion',
    image: IMAGES.concertFlute,
    imageAlt: 'Shari Tallon flute performance',
    href: 'https://sharitallon.bandcamp.com/album/the-flow',
  },
  {
    id: 'my-piano-and-me',
    category: 'Piano Collection',
    title: 'My Piano and Me',
    subtitle: 'Original piano recordings & reflective melodies',
    image: IMAGES.concertEnchantee,
    imageAlt: 'My Piano and Me recording artwork',
    href: 'https://sharitallon.bandcamp.com/album/my-piano-and-me',
  },
  {
    id: 'the-free-spirits',
    category: 'Collaboration',
    title: 'The Free Spirits (with Chris Birkett)',
    subtitle: 'The Code & 11-11 original releases',
    image: IMAGES.concertFathersWaltz,
    imageAlt: 'The Free Spirits artwork',
    href: 'https://thefreespirits.bandcamp.com/album/the-code',
  },
]

export const EDUCATION_PROGRAMS: EducationProgram[] = [
  {
    id: 'preschool',
    eyebrow: 'Early Childhood',
    title: 'Music for Preschoolers & Babies',
    description:
      'Joyful sessions where babies, toddlers, and preschoolers explore rhythm, movement, singing, and hands-on instruments in a nurturing environment.',
    tags: [
      'Toddle Tunes',
      'Rainbow Rockers',
      'Music for Little Mozarts',
      'Keyboards for Casa',
    ],
    ctaLabel: 'Explore Preschool Programs',
    image: IMAGES.eduPreschool,
    imageAlt: 'Preschool music program with instruments and active learning',
    bookingType: 'Family Concert / School Program',
  },
  {
    id: 'lessons',
    eyebrow: 'Online Worldwide · Toronto Area',
    title: 'Music Lessons',
    description:
      'Supportive, personalized instruction tailored to your musical goals. Confirm online or in-person availability during your consultation.',
    tags: [
      'Piano',
      'Keyboard',
      'Guitar',
      'Ukulele',
      'Flute',
      'Singing',
      'Drums',
      'Music Theory',
    ],
    ctaLabel: 'Explore Music Lessons',
    image: IMAGES.eduLessons,
    imageAlt: 'Shari teaching student piano and flute music lessons',
    bookingType: 'Free 15-Min Zoom Consultation',
  },
  {
    id: 'schools',
    eyebrow: 'Classrooms & Workshops',
    title: 'Music for Schools & Educators',
    description:
      'Hands-on music workshops, creative learning, rhythm, percussion, songwriting, and practical music resources for schools and community centers.',
    ctaLabel: 'School Programs',
    image: IMAGES.eduSchools,
    imageAlt: 'Classroom performance and workshop with students',
    bookingType: 'Family Concert / School Program',
  },
  {
    id: 'exceptional',
    eyebrow: 'Inclusive Learning',
    title: 'Exceptional Students',
    description:
      'Over two decades of specialized experience providing individualized, respectful music sessions centered on creativity, self-expression, and joy for students with exceptionalities.',
    ctaLabel: 'Explore Exceptional Students',
    image: IMAGES.eduExceptional,
    imageAlt: 'Shari Tallon working closely with an exceptional music student',
    bookingType: 'Free 15-Min Zoom Consultation',
  },
]

export const BOOKING_OPTIONS: BookingOption[] = [
  {
    id: 'consultation',
    icon: 'video_call',
    title: 'Free 15-Min Zoom Consultation',
    subtitle: 'Meet Shari online to discuss lessons or goals',
    value: 'Free 15-Min Zoom Consultation',
  },
  {
    id: 'house-concert',
    icon: 'weekend',
    title: 'House Concert / Private Event',
    subtitle: 'Intimate solo or Free Spirits acoustic performance',
    value: 'House Concert / Private Event',
  },
  {
    id: 'family-school',
    icon: 'celebration',
    title: 'Family / School Program',
    subtitle: 'Interactive family show, preschool, or workshop',
    value: 'Family Concert / School Program',
  },
]

export const ADVOCACY_TAGS = [
  'Mental Health Advocacy',
  'CAMH',
  'Mood Disorders Society of Canada',
  'Spark of Brilliance',
  'Children Matter',
  'TEDx Countdown',
]

// Real social and streaming links from sharitallonmusic.com
export const SOCIAL_LINKS: SocialLink[] = [
  { id: 'youtube', label: 'YouTube', icon: 'smart_display', href: 'https://www.youtube.com/@sharitallon' },
  { id: 'instagram', label: 'Instagram', icon: 'photo_camera', href: 'https://www.instagram.com/sharipiano' },
  { id: 'facebook', label: 'Facebook', icon: 'public', href: 'https://www.facebook.com/shari.tallon/' },
  { id: 'tiktok', label: 'TikTok', icon: 'music_video', href: 'https://www.tiktok.com/@sharitallonmusic' },
  { id: 'linkedin', label: 'LinkedIn', icon: 'work', href: 'https://www.linkedin.com/in/shari-tallon-45745810' },
  { id: 'bandcamp', label: 'Bandcamp', icon: 'album', href: 'https://sharitallon.bandcamp.com' },
]

export const ABOUT_ITEMS: AboutItem[] = [
  {
    id: 'bio',
    title: 'Artist Biography',
    description:
      'Toronto-based pianist, flutist, composer, singer/songwriter, and dedicated music educator with decades of performance across Canada.',
  },
  {
    id: 'education-bg',
    title: 'Music Education Background',
    description:
      'Early childhood programs, private multi-instrument lessons, school workshops, and specialized inclusive learning for exceptional students.',
  },
  {
    id: 'performance-exp',
    title: 'Performance Experience',
    description:
      'Solo piano & flute recitals, The Free Spirits, intimate house concerts, community festivals, and interactive family concerts.',
  },
  {
    id: 'contact',
    title: 'Contact Information',
    description: 'shari.tallon@gmail.com · Toronto, ON · Online Worldwide',
    hasEnquire: true,
  },
]
