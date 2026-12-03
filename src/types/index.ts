export type AppRoute =
  | '/'
  | '/choose'
  | '/music'
  | '/radio'
  | '/now-playing'
  | '/trending'
  | '/albums'
  | '/album'
  | '/playlists'
  | '/artist'
  | '/kids'
  | '/kids/concerts'
  | '/kids/videos'
  | '/kids/songs'
  | '/kids/preschool'
  | '/kids/programs'
  | '/kids/instruments'
  | '/kids/lessons'
  | '/kids/theatre'
  | '/kids/gallery'
  | '/kids/educators'
  | '/kids/book'
  | '/concerts'
  | '/book'
  | '/lessons'
  | '/profile'

export interface NavigateOptions {
  albumId?: string
  trackId?: string
  songId?: string
  concertId?: string
  videoId?: string
  programInterest?: string
  bookingType?: string
}

export type NavigateFn = (route: AppRoute, options?: NavigateOptions) => void

export interface TrackItem {
  id: string
  title: string
  artist: string
  subtitle: string
  duration: string
  durationSec: number
  category: 'Piano' | 'Flute' | 'Sleep' | 'Piano & Flute'
  icon: string
  bgClass: string
  textClass: string
  albumId: string
  coverImage?: string
  audioUrl?: string
  bandcampUrl?: string
}

export interface AlbumItem {
  id: string
  title: string
  subtitle: string
  year: string
  trackCount: number
  durationLabel: string
  icon: string
  bgClass: string
  textClass: string
  coverImage?: string
  tracks: TrackItem[]
}

export interface PlaylistItem {
  id: string
  title: string
  subtitle: string
  icon: string
  bgClass: string
  textClass: string
  trackIds: string[]
}

export interface KidsConcertItem {
  id: string
  eyebrow: string
  title: string
  dateLabel?: string
  location?: string
  summary: string
  details: string
  highlights: string[]
  image: string
  imageAlt: string
  videoUrl?: string
  videoEmbedUrl?: string
}

export interface KidsVideoItem {
  id: string
  title: string
  category: string
  description: string
  thumbnail: string
  videoUrl: string
  embedUrl: string
  youtubeUrl: string
}

export interface KidsSongItem {
  id: string
  title: string
  category: string
  description: string
  artwork: string
  videoId?: string
  youtubeUrl?: string
  audioUrl?: string
}

export interface KidsProgramItem {
  id: string
  title: string
  ageGroup: string
  location: string
  schedule?: string
  registrationNote?: string
  activities: string[]
  instruments: string[]
  image: string
  bgClass: string
  textClass: string
}

export interface KidsInstrumentItem {
  id: string
  name: string
  category: string
  description: string
  examples?: string[]
  image: string
  bgClass: string
  textClass: string
}

export interface KidsLessonItem {
  id: string
  instrument: string
  description: string
  styles?: string[]
  image: string
  bgClass: string
  textClass: string
}

export interface KidsGalleryItem {
  id: string
  title: string
  category: string
  caption: string
  image: string
  videoUrl?: string
  videoEmbedUrl?: string
}

export interface ConcertEventItem {
  id: string
  eyebrow: string
  title: string
  dateLabel: string
  location: string
  description: string
  ctaLabel: string
  image: string
  bookingType: string
}

export interface LessonProgramItem {
  id: string
  eyebrow: string
  title: string
  description: string
  tags: string[]
  image: string
  ctaLabel: string
  bookingType: string
}
