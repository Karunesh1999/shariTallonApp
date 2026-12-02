import type { KidsAgeGroup, KidsSongItem, KidsVideoItem } from '../types'
import kidsRhythmBandImg from '../assets/images/education/kids-rhythm-band.png'
import preschoolMusicImg from '../assets/images/education/preschool-music.jpg'
import schoolProgramsImg from '../assets/images/education/school-programs.jpg'
import familyConcertsImg from '../assets/images/concerts/family-concerts.jpg'
import flutePerformanceImg from '../assets/images/concerts/shari-flute-performance.jpg'

export const KIDS_IMAGES = {
  rhythmBand: kidsRhythmBandImg,
  preschool: preschoolMusicImg,
  schoolPrograms: schoolProgramsImg,
  familyConcerts: familyConcertsImg,
  fluteStory: flutePerformanceImg,
}

export const AGE_GROUPS: Array<{
  id: KidsAgeGroup
  label: string
  shortLabel: string
  subtitle: string
  icon: string
  bgClass: string
  textClass: string
}> = [
  {
    id: '1-3',
    label: 'Toddler (1–3)',
    shortLabel: 'Ages 1–3',
    subtitle: 'Gentle lullabies & simple taps',
    icon: 'child_friendly',
    bgClass: 'bg-kids-pink',
    textClass: 'text-on-kids-pink',
  },
  {
    id: '3-5',
    label: 'Preschool (3–5)',
    shortLabel: 'Ages 3–5',
    subtitle: 'Sing-alongs, animal quizzes & dance',
    icon: 'toys',
    bgClass: 'bg-kids-mint',
    textClass: 'text-on-kids-mint',
  },
  {
    id: '6-8',
    label: 'Young Kids (6–8)',
    shortLabel: 'Ages 6–8',
    subtitle: 'Rhythm challenges & music stories',
    icon: 'music_note',
    bgClass: 'bg-kids-lavender',
    textClass: 'text-on-kids-lavender',
  },
]

export const KIDS_SONGS: KidsSongItem[] = [
  {
    id: 'hello-sunshine',
    title: 'Hello Sunshine Song',
    category: 'Sing-Along',
    duration: '02:15',
    icon: 'music_note',
    bgClass: 'bg-kids-pink',
    textClass: 'text-on-kids-pink',
    ageGroups: ['1-3', '3-5', '6-8'],
    lyrics: [
      'Good morning to the sky,',
      'Hello sunshine, up so high!',
      'Clap your hands and sing with me...',
      'Shake your maracas, one, two, three!',
    ],
  },
  {
    id: 'barnyard-boogie',
    title: 'Barnyard Boogie',
    category: 'Animals',
    duration: '02:40',
    icon: 'pets',
    bgClass: 'bg-kids-mint',
    textClass: 'text-on-kids-mint',
    ageGroups: ['1-3', '3-5'],
    lyrics: [
      'The little duck goes quack, quack, quack,',
      'Waddling down the sunny track!',
      'The friendly cow says moo-oo-oo,',
      'Come and dance the boogie too!',
    ],
  },
  {
    id: 'moonbeam-lullaby',
    title: 'Moonbeam Lullaby',
    category: 'Lullabies',
    duration: '03:20',
    icon: 'bedtime',
    bgClass: 'bg-kids-lavender',
    textClass: 'text-on-kids-lavender',
    ageGroups: ['1-3', '3-5', '6-8'],
    lyrics: [
      'Softly shines the silver moon,',
      'Floating on a gentle tune.',
      'Close your eyes and drift away,',
      'Dreaming of a bright new day.',
    ],
  },
  {
    id: 'count-the-stars',
    title: 'Count the Stars',
    category: 'Counting',
    duration: '02:50',
    icon: 'filter_5',
    bgClass: 'bg-kids-yellow',
    textClass: 'text-on-kids-yellow',
    ageGroups: ['3-5', '6-8'],
    lyrics: [
      'One little star begins to glow,',
      'Two and three up high and low.',
      'Four and five in velvet blue,',
      'Twinkle, twinkle just for you!',
    ],
  },
]

export const KIDS_VIDEOS: KidsVideoItem[] = [
  {
    id: 'clap-your-hands',
    title: 'Rain and Sunshine (Original)',
    subtitle: 'Shari Tallon · HD Video',
    duration: '02:45',
    ageLabel: 'All Ages',
    bgClass: 'bg-kids-lavender',
    textClass: 'text-on-kids-lavender',
    coverImage: kidsRhythmBandImg,
    videoUrl: '/media/videos/rain-and-sunshine.mp4',
    youtubeUrl: 'https://www.youtube.com/watch?v=hlIt2Cy8NzQ',
  },
  {
    id: 'little-flute-song',
    title: 'Enchantée on Flute & Piano',
    subtitle: 'Shari Tallon · HD Video',
    duration: '03:10',
    ageLabel: 'Ages 1–8',
    bgClass: 'bg-kids-pink',
    textClass: 'text-on-kids-pink',
    coverImage: preschoolMusicImg,
    videoUrl: '/media/videos/enchantee-flute-piano.mp4',
    youtubeUrl: 'https://www.youtube.com/watch?v=o1MovcDkbsg',
  },
  {
    id: 'jump-like-a-bunny',
    title: 'Live at Aurora Library',
    subtitle: 'Family & Community Concert',
    duration: '02:20',
    ageLabel: 'Ages 1–8',
    bgClass: 'bg-kids-mint',
    textClass: 'text-on-kids-mint',
    coverImage: familyConcertsImg,
    videoUrl: '/media/videos/live-aurora-library.mp4',
    youtubeUrl: 'https://www.youtube.com/watch?v=i4ObkjSp2Wo',
  },
  {
    id: 'beautiful-dogs',
    title: 'Beautiful Dogs',
    subtitle: 'Shari Tallon Music · HD',
    duration: '03:35',
    ageLabel: 'All Ages',
    bgClass: 'bg-kids-yellow',
    textClass: 'text-on-kids-yellow',
    coverImage: schoolProgramsImg,
    videoUrl: '/media/videos/beautiful-dogs.mp4',
    youtubeUrl: 'https://www.youtube.com/watch?v=tDW_7KkLyHI',
  },
]

export const ANIMAL_QUIZ_QUESTIONS = [
  {
    id: 'q1',
    soundLabel: 'Quack! Quack! Quack!',
    hint: 'Likes to splash in the pond',
    answerId: 'duck',
    options: [
      { id: 'duck', name: 'Duck', icon: 'flutter_dash', bgClass: 'bg-kids-yellow', textClass: 'text-on-kids-yellow' },
      { id: 'cat', name: 'Kitten', icon: 'pets', bgClass: 'bg-kids-pink', textClass: 'text-on-kids-pink' },
      { id: 'frog', name: 'Frog', icon: 'eco', bgClass: 'bg-kids-mint', textClass: 'text-on-kids-mint' },
      { id: 'owl', name: 'Owl', icon: 'nights_stay', bgClass: 'bg-kids-lavender', textClass: 'text-on-kids-lavender' },
    ],
  },
  {
    id: 'q2',
    soundLabel: 'Ribbit! Ribbit!',
    hint: 'Jumps on green lily pads',
    answerId: 'frog',
    options: [
      { id: 'duck', name: 'Duck', icon: 'flutter_dash', bgClass: 'bg-kids-yellow', textClass: 'text-on-kids-yellow' },
      { id: 'cat', name: 'Kitten', icon: 'pets', bgClass: 'bg-kids-pink', textClass: 'text-on-kids-pink' },
      { id: 'frog', name: 'Frog', icon: 'eco', bgClass: 'bg-kids-mint', textClass: 'text-on-kids-mint' },
      { id: 'owl', name: 'Owl', icon: 'nights_stay', bgClass: 'bg-kids-lavender', textClass: 'text-on-kids-lavender' },
    ],
  },
  {
    id: 'q3',
    soundLabel: 'Hoo! Hoo! Hoo!',
    hint: 'Sings softly under the moon',
    answerId: 'owl',
    options: [
      { id: 'duck', name: 'Duck', icon: 'flutter_dash', bgClass: 'bg-kids-yellow', textClass: 'text-on-kids-yellow' },
      { id: 'cat', name: 'Kitten', icon: 'pets', bgClass: 'bg-kids-pink', textClass: 'text-on-kids-pink' },
      { id: 'frog', name: 'Frog', icon: 'eco', bgClass: 'bg-kids-mint', textClass: 'text-on-kids-mint' },
      { id: 'owl', name: 'Owl', icon: 'nights_stay', bgClass: 'bg-kids-lavender', textClass: 'text-on-kids-lavender' },
    ],
  },
]

export const DANCE_MOVES = [
  { id: 'spin', title: 'Butterfly Spin', instruction: 'Twirl gently with your arms like wings!', duration: '00:45', icon: 'cyclone', bgClass: 'bg-kids-pink', textClass: 'text-on-kids-pink' },
  { id: 'freeze', title: 'Freeze Dance', instruction: 'Dance to the piano, freeze when the flute stops!', duration: '01:15', icon: 'ac_unit', bgClass: 'bg-kids-mint', textClass: 'text-on-kids-mint' },
  { id: 'march', title: 'Little Drum March', instruction: 'Lift your knees high on every steady beat!', duration: '01:00', icon: 'directions_walk', bgClass: 'bg-kids-yellow', textClass: 'text-on-kids-yellow' },
]

export const MUSIC_STORIES = [
  {
    id: 'flute-bird',
    title: 'The Little Silver Flute',
    duration: '4 min read & listen',
    bgClass: 'bg-kids-lavender',
    textClass: 'text-on-kids-lavender',
    summary: 'How a bright silver flute learned to sing like morning songbirds in the garden.',
    pages: [
      'Once upon a time, a shiny silver flute lived inside a velvet case beside the grand piano.',
      'Whenever Shari blew a soft breath across its keys, the flute sang notes like fluttering birds.',
      'Together with the warm piano chords, they played a gentle song for all the forest friends.',
    ],
  },
  {
    id: 'piano-keys',
    title: 'Dancing Piano Keys',
    duration: '3 min read & listen',
    bgClass: 'bg-kids-mint',
    textClass: 'text-on-kids-mint',
    summary: 'Discover high tinkling raindrops and low rumbling thunder on the 88 piano keys.',
    pages: [
      'On the left side of the piano live the deep, sleepy bear notes that rumble like soft thunder.',
      'On the right side live the tiny, sparkling bird notes that twinkle like raindrops.',
      'When your fingers dance across both sides, you can paint any weather in music!',
    ],
  },
]
