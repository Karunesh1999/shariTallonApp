import type {
  KidsConcertItem,
  KidsGalleryItem,
  KidsInstrumentItem,
  KidsLessonItem,
  KidsProgramItem,
  KidsSongItem,
  KidsVideoItem,
} from '../types'

export const KIDS_IMAGES = {
  auroraFront: '/assets/kids/concerts/aurora-shari-front.jpg',
  auroraBubbles: '/assets/kids/concerts/aurora-audience-bubbles.jpg',
  auroraAudience: '/assets/kids/concerts/aurora-audience.jpg',
  canadaDay: '/assets/kids/concerts/canada-day-belleville.jpg',
  shariCaricature: '/assets/kids/videos/shari-caricature.jpg',
  bubblesThumb: '/assets/kids/videos/lets-blow-bubbles-thumb.jpg',
  chickenThumb: '/assets/kids/videos/chicken-dance-thumb.jpg',
  auroraLiveThumb: '/assets/kids/songs/aurora-live-thumb.jpg',
  butterflyEmblem: '/assets/kids/songs/butterfly-emblem.jpg',
  babyScarlett: '/assets/kids/preschool/baby-music-scarlett.jpg',
  preschoolCasa: '/assets/kids/preschool/preschool-casa-class.jpg',
  afterSchool: '/assets/kids/preschool/afterschool-music.jpg',
  rhythmBand: '/assets/kids/preschool/rhythm-band-kids.png',
  stouffville1: '/assets/kids/programs/stouffville-class-1.jpg',
  stouffville3: '/assets/kids/programs/stouffville-class-3.jpg',
  markham1: '/assets/kids/programs/markham-angus-glen-1.jpg',
  markham2: '/assets/kids/programs/markham-angus-glen-2.jpg',
  bashUkulele: '/assets/kids/instruments/bash-ukulele.png',
  remiPiano: '/assets/kids/instruments/remi-piano-hand.jpg',
  evanPlaying: '/assets/kids/instruments/evan-playing.png',
  cassandraPiano: '/assets/kids/lessons/cassandra-piano.jpg',
  danielShari: '/assets/kids/lessons/daniel-and-shari.jpg',
  uxbridgeRecital: '/assets/kids/lessons/music-recital-uxbridge.jpg',
  dinoCartoon: '/assets/kids/theatre/dinosaur-cartoon.jpg',
  dinoGims: '/assets/kids/theatre/dinorock-gims.png',
  rockKeeper: '/assets/kids/theatre/rock-keeper.jpg',
  nateCast: '/assets/kids/theatre/nate-and-cast.png',
  studentNylah: '/assets/kids/students/student-nylah.jpg',
  studentNanki: '/assets/kids/students/student-nanki.jpg',
  studentGroup: '/assets/kids/students/student-group.jpg',
  speakAndSing: '/assets/kids/educators/speak-and-sing.jpg',
  classroomMusic: '/assets/kids/educators/classroom-music.jpg',
}

export const OFFICIAL_BOOKING_LINKS = {
  website: 'https://sharitallonmusic.com/',
  kidsConcerts: 'https://sharitallonmusic.com/kids-concerts-and-videos',
  preschool: 'https://sharitallonmusic.com/music-for-preschoolers',
  community: 'https://sharitallonmusic.com/community-centers',
  lessonsForKids: 'https://sharitallonmusic.com/music-lessons-for-kids',
  contact: 'https://sharitallonmusic.com/contact',
  youtube: 'https://www.youtube.com/@sharitallon',
  email: 'mailto:shari.tallon@gmail.com',
}

export const KIDS_CONCERTS: KidsConcertItem[] = [
  {
    id: 'aurora-library-2026',
    eyebrow: 'Upcoming Event · Aurora Public Library',
    title: "Children's Concert at Aurora Public Library",
    dateLabel: 'Saturday, October 17, 2026',
    location: 'Aurora Public Library, Ontario',
    summary:
      'Hope you can join Shari Tallon for a concert for the entire family featuring live singing, flute, keyboards, bubbles, and interactive percussion.',
    details:
      'Capturing the attention and engaging young audiences is Shari’s specialty. Her upbeat family concert features sweet vocals, flute, keyboards, percussion, and audience participation.',
    highlights: [
      'Upbeat songs for kids and families',
      'Live flute, keyboards, and singing',
      'Kids move, dance, and play percussion',
    ],
    image: KIDS_IMAGES.auroraFront,
    imageAlt: 'Shari Tallon performing children concert at Aurora Public Library',
    videoUrl: '/assets/kids/videos/aurora-live-concert.mp4',
    videoEmbedUrl: 'https://www.youtube.com/embed/i4ObkjSp2Wo?rel=0&controls=1',
  },
  {
    id: 'canada-day-festivals',
    eyebrow: 'Canada Day, Festivals & Community Events',
    title: 'Canada Day, Festivals & Concerts',
    dateLabel: 'Seasonal & Event Bookings',
    location: 'Belleville, Stouffville, Huntsville & Ontario',
    summary:
      'Interactive concerts for Festivals, Agricultural Fairs, Fund-Raisers, Corporate Events, and Birthday Parties.',
    details:
      'Shari has toured throughout Canada performing for families, bringing energetic live shows to Canada Day celebrations, fairs, and community markets.',
    highlights: [
      'Festivals & Agricultural Fairs',
      'Canada Day Celebrations',
      'Fund-Raisers, Corporate Events & Birthday Parties',
    ],
    image: KIDS_IMAGES.canadaDay,
    imageAlt: 'Canada Day family concert in Belleville',
  },
  {
    id: 'kids-parents-instruments',
    eyebrow: 'Interactive Family Concert',
    title: 'Kids and Parents Play Instruments',
    summary:
      'I Am a Fine Musician! Everyone loves to play percussion, ukuleles, guitars, keyboards, and more during live shows.',
    details:
      'Shari brings hands-on instruments directly to the audience so children and parents can play together, building rhythm and joyful memories.',
    highlights: [
      'Percussion, hand drums & egg shakers',
      'Ukuleles, guitars & keyboards',
      'Parent & child musical participation',
    ],
    image: KIDS_IMAGES.auroraBubbles,
    imageAlt: 'Children and parents enjoying bubbles and instruments at concert',
  },
  {
    id: 'stouffville-huntsville-live',
    eyebrow: 'Live Concert Highlights',
    title: 'Stouffville Market & Huntsville Live',
    location: 'Stouffville Market & Huntsville, Ontario',
    summary:
      'Live children’s concerts featuring Old MacDonald Had a Farm (47K+ YouTube views) and Brush Your Teeth (Brossez les dents).',
    details:
      'Recorded live with enthusiastic local families singing along to classic action songs and Shari’s original children’s repertoire.',
    highlights: [
      'Old MacDonald Had a Farm (47K+ YouTube views)',
      'Brush Your Teeth (Brossez les dents)',
      'New Year’s Eve & Community Market shows',
    ],
    image: KIDS_IMAGES.auroraAudience,
    imageAlt: 'Audience enjoying live children concert',
  },
]

export const KIDS_VIDEOS: KidsVideoItem[] = [
  {
    id: 'lets-blow-bubbles',
    title: "Let's Blow Bubbles",
    category: "Shari's World",
    description:
      'Original song loved by children at live concerts and preschool classes.',
    thumbnail: KIDS_IMAGES.bubblesThumb,
    videoUrl: '/assets/kids/videos/lets-blow-bubbles.mp4',
    embedUrl: 'https://www.youtube.com/embed/MCLv4jk0QUo?rel=0&controls=1',
    youtubeUrl: 'https://www.youtube.com/watch?v=MCLv4jk0QUo',
  },
  {
    id: 'the-chicken-dance',
    title: 'The Chicken Dance',
    category: 'Action Song',
    description: 'A fun action song for kids and parents to move and dance.',
    thumbnail: KIDS_IMAGES.chickenThumb,
    videoUrl: '/assets/kids/videos/the-chicken-dance.mp4',
    embedUrl: 'https://www.youtube.com/embed/INfz6kcHjRM?rel=0&controls=1',
    youtubeUrl: 'https://www.youtube.com/watch?v=INfz6kcHjRM',
  },
  {
    id: 'aurora-live-concert',
    title: 'Live at Aurora Public Library',
    category: 'Live Concert',
    description: 'Live family concert highlights from Aurora Public Library.',
    thumbnail: KIDS_IMAGES.auroraLiveThumb,
    videoUrl: '/assets/kids/videos/aurora-live-concert.mp4',
    embedUrl: 'https://www.youtube.com/embed/i4ObkjSp2Wo?rel=0&controls=1',
    youtubeUrl: 'https://www.youtube.com/watch?v=i4ObkjSp2Wo',
  },
  {
    id: 'preschool-music-video',
    title: 'Preschool Music & Lessons',
    category: 'Classroom',
    description: 'Children exploring keyboards, ukuleles, and percussion.',
    thumbnail: KIDS_IMAGES.preschoolCasa,
    videoUrl: '/assets/kids/videos/preschool-music-video.mp4',
    embedUrl: 'https://www.youtube.com/embed/BWd2SZx2MW0?rel=0&controls=1',
    youtubeUrl: 'https://www.youtube.com/watch?v=BWd2SZx2MW0',
  },
  {
    id: 'fly-butterfly',
    title: 'Fly Butterfly',
    category: 'Movement Song',
    description:
      'Original movement and imagination song for young children and preschool classes.',
    thumbnail: KIDS_IMAGES.butterflyEmblem,
    videoUrl: '/assets/kids/videos/fly-butterfly.mp4',
    embedUrl: 'https://www.youtube.com/embed/v1isF6hZWRA?rel=0&controls=1',
    youtubeUrl: 'https://www.youtube.com/watch?v=v1isF6hZWRA',
  },
  {
    id: 'compassion-empathy',
    title: 'The Empathy Song (Compassion)',
    category: 'Social-Emotional Learning',
    description:
      'Original Shari Tallon song helping children explore kindness and compassion.',
    thumbnail: KIDS_IMAGES.shariCaricature,
    videoUrl: '/assets/kids/videos/compassion-empathy.mp4',
    embedUrl: 'https://www.youtube.com/embed/SG2DynJsmNc?rel=0&controls=1',
    youtubeUrl: 'https://www.youtube.com/watch?v=SG2DynJsmNc',
  },
  {
    id: 'brush-your-teeth',
    title: 'Brush Your Teeth',
    category: 'Bilingual Action Song',
    description:
      'Fun daily-habit action song for kids in English and French.',
    thumbnail: KIDS_IMAGES.auroraFront,
    videoUrl: '/assets/kids/videos/brush-your-teeth.mp4',
    embedUrl: 'https://www.youtube.com/embed/UQt_bEP9P1Y?rel=0&controls=1',
    youtubeUrl: 'https://www.youtube.com/watch?v=UQt_bEP9P1Y',
  },
  {
    id: 'old-macdonald',
    title: 'Old MacDonald Had a Farm',
    category: 'Family Sing-Along',
    description:
      'Classic interactive farm sing-along performed live for kids and families.',
    thumbnail: KIDS_IMAGES.stouffville1,
    videoUrl: '/assets/kids/videos/old-macdonald.mp4',
    embedUrl: 'https://www.youtube.com/embed/pujawCsKOzI?rel=0&controls=1',
    youtubeUrl: 'https://www.youtube.com/watch?v=pujawCsKOzI',
  },
]

export const KIDS_SONGS: KidsSongItem[] = [
  {
    id: 'bubbles',
    title: 'Bubbles (Let’s Blow Bubbles)',
    category: 'Original Children’s Song',
    description:
      'Shari Tallon’s beloved original song for toddlers and preschoolers featured in live concerts and Shari’s World videos.',
    artwork: KIDS_IMAGES.auroraBubbles,
    videoId: 'lets-blow-bubbles',
    youtubeUrl: 'https://www.youtube.com/watch?v=MCLv4jk0QUo',
  },
  {
    id: 'fly-butterfly',
    title: 'Fly Butterfly',
    category: 'Children’s Movement Song',
    description:
      'Gentle movement and imagination song inspired by Shari Tallon Music’s butterfly theme.',
    artwork: KIDS_IMAGES.butterflyEmblem,
    videoId: 'fly-butterfly',
    youtubeUrl: 'https://www.youtube.com/watch?v=v1isF6hZWRA',
  },
  {
    id: 'empathy-song',
    title: 'The Empathy Song',
    category: 'Social-Emotional Learning',
    description:
      'Original song helping young children explore kindness, feelings, and caring for others.',
    artwork: KIDS_IMAGES.shariCaricature,
    videoId: 'compassion-empathy',
    youtubeUrl: 'https://www.youtube.com/watch?v=SG2DynJsmNc',
  },
  {
    id: 'brush-your-teeth',
    title: 'Brush Your Teeth (Brossez les dents)',
    category: 'Bilingual Action Song',
    description:
      'Performed live in Huntsville, encouraging healthy daily habits in English and French.',
    artwork: KIDS_IMAGES.auroraFront,
    videoId: 'brush-your-teeth',
    youtubeUrl: 'https://www.youtube.com/watch?v=UQt_bEP9P1Y',
  },
  {
    id: 'old-macdonald',
    title: 'Old MacDonald Had a Farm',
    category: 'Family Sing-Along',
    description:
      'Classic interactive farm sing-along performed live at Stouffville Market (47K+ YouTube views).',
    artwork: KIDS_IMAGES.stouffville1,
    videoId: 'old-macdonald',
    youtubeUrl: 'https://www.youtube.com/watch?v=pujawCsKOzI',
  },
  {
    id: 'chicken-dance',
    title: 'The Chicken Dance',
    category: 'Action & Dance Song',
    description:
      'A fun, energetic action song for kids and parents to dance and laugh together.',
    artwork: KIDS_IMAGES.chickenThumb,
    videoId: 'the-chicken-dance',
    youtubeUrl: 'https://www.youtube.com/watch?v=INfz6kcHjRM',
  },
]

export const PRESCHOOL_CONTENT = {
  intro:
    'From babies to Casa, this is the perfect age for introducing music to your students. Shari brings interactive circle time, singing, rhythm, note reading, and hands-on instruments to preschools and Montessori classrooms.',
  programs: [
    {
      title: 'Music for Babies & Toddlers',
      description:
        'Gentle circle time introducing steady beat, singing, and tactile sound exploration.',
      image: KIDS_IMAGES.babyScarlett,
    },
    {
      title: 'Toddle Tunes & Exploring Touch and Sound',
      description:
        'Hands-on sensory music classes where little ones explore rhythm, movement, and percussion.',
      image: KIDS_IMAGES.rhythmBand,
    },
    {
      title: 'Piano is Fun & Music for Little Mozarts',
      description:
        'Foundational keyboard & piano readiness for young learners building finger coordination.',
      image: KIDS_IMAGES.remiPiano,
    },
    {
      title: 'Keyboards for Casa & Ukuleles and Rhythms',
      description:
        'Montessori Casa classroom keyboarding, strumming ukuleles, and rhythm pattern games.',
      image: KIDS_IMAGES.preschoolCasa,
    },
    {
      title: 'After-School Music Classes',
      description:
        'Engaging after-school group sessions combining singing, percussion, and teamwork.',
      image: KIDS_IMAGES.afterSchool,
    },
  ],
  benefits: [
    {
      domain: 'Physically',
      detail: 'Fine motor skills and hand-eye coordination',
      bgClass: 'bg-kids-mint',
      textClass: 'text-on-kids-mint',
    },
    {
      domain: 'Socially',
      detail: 'Taking turns, singing, and enjoying circle time',
      bgClass: 'bg-kids-yellow',
      textClass: 'text-on-kids-yellow',
    },
    {
      domain: 'Emotionally',
      detail: 'Music is expressive and helps calm and re-focus',
      bgClass: 'bg-kids-pink',
      textClass: 'text-on-kids-pink',
    },
    {
      domain: 'Mentally',
      detail: 'Music teaches patterns that support language and math skills',
      bgClass: 'bg-kids-lavender',
      textClass: 'text-on-kids-lavender',
    },
  ],
  reviews: [
    {
      quote:
        'Ms. Shari is an expert musician! She has a special talent for connecting with children and making music lessons fun and engaging.',
      author: 'Simin, Mehrak & Shohreh · Angus Valley Montessori',
    },
    {
      quote:
        "It's not just singing songs or playing instruments, they learn about music notes and timing too. Ms. Shari always comes to our classroom with a smile.",
      author: 'Ms. Zoe · Montessori Teacher, AVM Vaughan',
    },
  ],
}

export const COMMUNITY_PROGRAMS: KidsProgramItem[] = [
  {
    id: 'toddle-tunes',
    title: 'Toddle Tunes',
    ageGroup: 'Babies & Toddlers',
    location: 'Stouffville Leisure Centre & Angus Glen Community Centre',
    registrationNote: 'Check municipal recreation portals for seasonal registration',
    activities: ['Circle Time', 'Singing & Movement', 'Hands-on Percussion'],
    instruments: ['Egg Shakers', 'Jingle Bells', 'Hand Drums'],
    image: KIDS_IMAGES.stouffville3,
    bgClass: 'bg-kids-pink',
    textClass: 'text-on-kids-pink',
  },
  {
    id: 'rainbow-rockers',
    title: 'Rainbow Rockers',
    ageGroup: '1–2 Years & Preschoolers',
    location: 'The Leisure Centre, Stouffville ON · Saturday Mornings',
    schedule: '1–2 Years: 9:00–9:30 AM · Preschoolers: 9:45–10:15 AM (Winter: Jan 9 – Mar 13/27)',
    registrationNote: 'Stouffville enrolment begins Nov 24th for Winter session',
    activities: ['Circle Time', 'Group Music Classes', 'Rhythm & Puppets'],
    instruments: ['Keyboards', 'Percussion', 'Ukuleles'],
    image: KIDS_IMAGES.stouffville1,
    bgClass: 'bg-kids-yellow',
    textClass: 'text-on-kids-yellow',
  },
  {
    id: 'sound-explorers',
    title: 'Sound Explorers',
    ageGroup: 'Young Children',
    location: 'Stouffville Leisure Centre & Markham Angus Glen',
    activities: ['Exploring Keyboards', 'Cause & Effect Listening', 'Group Play'],
    instruments: ['Keyboards', 'Boomwhackers', 'Tambourines'],
    image: KIDS_IMAGES.markham1,
    bgClass: 'bg-kids-mint',
    textClass: 'text-on-kids-mint',
  },
  {
    id: 'music-little-mozarts',
    title: 'Music for Little Mozarts',
    ageGroup: '4–6 Years',
    location: 'Stouffville Leisure Centre · Saturday Mornings',
    schedule: '10:30–11:00 AM (Winter: Jan 9 – Mar 13/27)',
    activities: ['Exploring Keyboards', 'Fine Motor Skills', 'Note Reading'],
    instruments: ['Keyboards', 'Piano', 'Rhythm Instruments'],
    image: KIDS_IMAGES.remiPiano,
    bgClass: 'bg-kids-lavender',
    textClass: 'text-on-kids-lavender',
  },
  {
    id: 'music-marvels',
    title: 'Music Marvels',
    ageGroup: '7–9 Years (up to 12 in community classes)',
    location: 'Stouffville Leisure Centre · Saturday Mornings',
    schedule: '11:15 AM – 12:00 PM (Winter: Jan 9 – Mar 13/27)',
    activities: ['Group Music Classes', 'Creative Intelligence', 'Ensemble Play'],
    instruments: ['Guitars', 'Ukuleles', 'Keyboards', 'Drums'],
    image: KIDS_IMAGES.markham2,
    bgClass: 'bg-kids-mint',
    textClass: 'text-on-kids-mint',
  },
]

export const INSTRUMENTS_DATA: KidsInstrumentItem[] = [
  {
    id: 'piano-keyboards',
    name: 'Piano & Keyboards',
    category: 'Exploring Keyboards',
    description:
      'Children explore keyboards, developing fine motor skills, hand-eye coordination, and emotional and creative intelligence through listening and cause and effect.',
    image: KIDS_IMAGES.remiPiano,
    bgClass: 'bg-kids-lavender',
    textClass: 'text-on-kids-lavender',
  },
  {
    id: 'ukulele',
    name: 'Ukulele',
    category: 'Strings & Rhythms',
    description:
      'Small-sized ukuleles perfect for little hands to strum chords, keep a steady beat, and sing along in class and concerts.',
    image: KIDS_IMAGES.bashUkulele,
    bgClass: 'bg-kids-yellow',
    textClass: 'text-on-kids-yellow',
  },
  {
    id: 'guitar',
    name: 'Guitar',
    category: 'Strings',
    description:
      'Acoustic and group guitar exploration featured in Music Marvels and private kids lessons.',
    image: KIDS_IMAGES.evanPlaying,
    bgClass: 'bg-kids-mint',
    textClass: 'text-on-kids-mint',
  },
  {
    id: 'flute',
    name: 'Flute',
    category: 'Woodwind',
    description:
      'Featured live in Shari’s children’s concerts and offered in private lessons for tone, breath control, and melody.',
    image: KIDS_IMAGES.auroraFront,
    bgClass: 'bg-kids-pink',
    textClass: 'text-on-kids-pink',
  },
  {
    id: 'drums',
    name: 'Drums',
    category: 'Rhythm',
    description:
      'Hand drums and drum kits helping students feel steady tempo, dynamics, and coordination.',
    image: KIDS_IMAGES.stouffville1,
    bgClass: 'bg-kids-yellow',
    textClass: 'text-on-kids-yellow',
  },
  {
    id: 'percussion',
    name: 'Percussion Instruments',
    category: 'Hands-On Classroom Percussion',
    description:
      'Everyone loves to play percussion! Used in every preschool class, community program, and interactive family concert.',
    examples: [
      'Egg Shakers',
      'Tambourines',
      'Hand Drums',
      'Jingle Bells',
      'Triangles',
      'Boomwhackers',
      'Wood Blocks',
      'Guirros',
    ],
    image: KIDS_IMAGES.rhythmBand,
    bgClass: 'bg-kids-mint',
    textClass: 'text-on-kids-mint',
  },
]

export const KIDS_LESSONS: KidsLessonItem[] = [
  {
    id: 'piano',
    instrument: 'Piano Lessons',
    description:
      'Tailored piano instruction covering Classical, Popular, and Jazz & Improvisation, building technique and expressive playing.',
    styles: ['Classical', 'Popular', 'Jazz & Improvisation'],
    image: KIDS_IMAGES.cassandraPiano,
    bgClass: 'bg-kids-lavender',
    textClass: 'text-on-kids-lavender',
  },
  {
    id: 'keyboard',
    instrument: 'Keyboard Lessons',
    description:
      'Creative keyboard exploration for young beginners, focusing on note reading, timing, and fun melodies.',
    image: KIDS_IMAGES.remiPiano,
    bgClass: 'bg-kids-mint',
    textClass: 'text-on-kids-mint',
  },
  {
    id: 'guitar',
    instrument: 'Guitar Lessons',
    description:
      'Learn chords, strumming patterns, and favorite songs at a comfortable, encouraging pace.',
    image: KIDS_IMAGES.evanPlaying,
    bgClass: 'bg-kids-yellow',
    textClass: 'text-on-kids-yellow',
  },
  {
    id: 'ukulele',
    instrument: 'Ukulele Lessons',
    description:
      'A joyful first stringed instrument for kids, pairing strumming rhythms with singing.',
    image: KIDS_IMAGES.bashUkulele,
    bgClass: 'bg-kids-pink',
    textClass: 'text-on-kids-pink',
  },
  {
    id: 'flute',
    instrument: 'Flute Lessons',
    description:
      'Breath control, clear tone, and solo or ensemble repertoire for beginner to advancing students.',
    image: KIDS_IMAGES.auroraFront,
    bgClass: 'bg-kids-lavender',
    textClass: 'text-on-kids-lavender',
  },
  {
    id: 'singing',
    instrument: 'Singing',
    description:
      'Vocal confidence, pitch accuracy, and joyful song performance for children of all abilities.',
    image: KIDS_IMAGES.danielShari,
    bgClass: 'bg-kids-yellow',
    textClass: 'text-on-kids-yellow',
  },
  {
    id: 'drums',
    instrument: 'Drums',
    description:
      'Rhythm reading, coordination, and energetic beat patterns on drums and percussion.',
    image: KIDS_IMAGES.rhythmBand,
    bgClass: 'bg-kids-mint',
    textClass: 'text-on-kids-mint',
  },
  {
    id: 'music-theory',
    instrument: 'Music Theory',
    description:
      'Understanding music notes, timing, and patterns to strengthen reading and composition skills.',
    image: KIDS_IMAGES.uxbridgeRecital,
    bgClass: 'bg-kids-pink',
    textClass: 'text-on-kids-pink',
  },
  {
    id: 'drama',
    instrument: 'Drama',
    description:
      'Creative expression, storytelling, and stage confidence inspired by Shari’s musical theatre work.',
    image: KIDS_IMAGES.nateCast,
    bgClass: 'bg-kids-lavender',
    textClass: 'text-on-kids-lavender',
  },
]

export const MUSICAL_THEATRE_DATA = {
  title: 'The Dinosaur Rock',
  subtitle: 'Creative Players · Original Musical Theatre',
  description:
    'The Dinosaur Rock features original stories, songs, and student-created characters performed by Creative Players.',
  sections: [
    {
      title: 'The Dinosaur Rock & Script',
      body: 'An original musical theatre production written for young performers, bringing prehistoric characters to life through song and drama.',
      image: KIDS_IMAGES.dinoCartoon,
    },
    {
      title: 'Dinosaur Rock Performances',
      body: 'Live stage performances by Creative Players showcasing energetic group choreography, singing, and character acting.',
      image: KIDS_IMAGES.dinoGims,
    },
    {
      title: 'Student-Created Characters & Original Stories',
      body: 'Students collaborate to invent original characters, rehearse dialogue, and perform original songs on stage.',
      image: KIDS_IMAGES.rockKeeper,
    },
    {
      title: 'Creative Players Cast',
      body: 'Building confidence, teamwork, and stage presence in a supportive creative environment.',
      image: KIDS_IMAGES.nateCast,
    },
  ],
}

export const STUDENT_GALLERY: KidsGalleryItem[] = [
  {
    id: 'uxbridge-recital',
    title: "Uxbridge Students · Rockin' Robin",
    category: 'Student Piano & Ensemble Recital',
    caption:
      'Uxbridge Ontario music students performing Rockin’ Robin together at their recital.',
    image: KIDS_IMAGES.uxbridgeRecital,
  },
  {
    id: 'piano-hand-pos',
    title: 'Piano Hand Position & Technique',
    category: 'Student Piano Performance',
    caption: 'Developing careful hand position and musicality at the keyboard.',
    image: KIDS_IMAGES.remiPiano,
  },
  {
    id: 'student-nylah',
    title: 'Young Musician Spotlight',
    category: 'Children Playing Instruments',
    caption: 'Building confidence and joy through individualized music instruction.',
    image: KIDS_IMAGES.studentNylah,
  },
  {
    id: 'student-nanki',
    title: 'Student Music Performance',
    category: 'Private Lesson Showcase',
    caption: 'Expressive young pianist learning repertoire at her own pace.',
    image: KIDS_IMAGES.studentNanki,
  },
  {
    id: 'group-performance',
    title: 'Group Music Performance',
    category: 'Group Music Classes',
    caption: 'Students making music together in community and classroom settings.',
    image: KIDS_IMAGES.studentGroup,
  },
  {
    id: 'dinosaur-rock-stage',
    title: 'Creative Players · Dinosaur Rock',
    category: 'Student Musical Theatre',
    caption: 'Student-created characters performing on stage in Dinosaur Rock.',
    image: KIDS_IMAGES.dinoGims,
  },
  {
    id: 'aurora-participation',
    title: 'Concert Participation',
    category: 'Family Concerts',
    caption: 'Children singing and blowing bubbles together at Aurora Public Library.',
    image: KIDS_IMAGES.auroraBubbles,
  },
]

export const PARENTS_EDUCATORS_DATA = {
  intro:
    'Music is the only activity that stimulates both sides of the brain. Shari Tallon partners with parents, Montessori schools, daycares, and classroom teachers.',
  resources: [
    {
      title: 'Music for Babies and Toddlers',
      body: 'Gentle songs, circle time, and sensory sound activities supporting early physical, social, and emotional growth.',
      image: KIDS_IMAGES.babyScarlett,
    },
    {
      title: 'Preschool Music Resources',
      body: 'Curated activities for Toddle Tunes, Rainbow Rockers, and Keyboards for Casa classrooms.',
      image: KIDS_IMAGES.speakAndSing,
    },
    {
      title: 'Teacher Resources & Music Workshops for Teachers',
      body: 'Practical music workshops for early childhood educators with rhythm, movement, and easy-to-lead songs.',
      image: KIDS_IMAGES.classroomMusic,
    },
    {
      title: 'Music in Your Classroom',
      body: 'Bring Shari directly into your school or Montessori classroom for interactive workshops and percussion sessions.',
      image: KIDS_IMAGES.preschoolCasa,
    },
  ],
}
