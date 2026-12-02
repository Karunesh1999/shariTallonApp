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
  | '/kids/age'
  | '/kids/videos'
  | '/kids/songs'
  | '/kids/sing-along'
  | '/kids/activities'
  | '/kids/rhythm'
  | '/kids/animals'
  | '/kids/dance'
  | '/kids/stories'
  | '/kids/parents'
  | '/concerts'
  | '/book'
  | '/lessons'
  | '/profile'

export interface NavigateOptions {
  albumId?: string
  trackId?: string
  songId?: string
  bookingType?: string
}

export type NavigateFn = (route: AppRoute, options?: NavigateOptions) => void

export type KidsAgeGroup = '1-3' | '3-5' | '6-8'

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

export interface KidsSongItem {
  id: string
  title: string
  category: 'Sing-Along' | 'Lullabies' | 'Counting' | 'Morning' | 'Animals' | 'Bedtime' | 'Learning'
  duration: string
  icon: string
  bgClass: string
  textClass: string
  ageGroups: KidsAgeGroup[]
  lyrics: string[]
}

export interface KidsVideoItem {
  id: string
  title: string
  subtitle: string
  duration: string
  ageLabel: string
  bgClass: string
  textClass: string
  coverImage?: string
  videoUrl?: string
  youtubeUrl?: string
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
