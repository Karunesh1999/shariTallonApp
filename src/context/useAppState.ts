import { createContext, useContext } from 'react'
import type { KidsAgeGroup, PlaylistItem, TrackItem } from '../types'

export interface AppContextValue {
  currentTrack: TrackItem
  isPlaying: boolean
  progressSec: number
  isRadioActive: boolean
  radioChannelId: string
  likedTrackIds: string[]
  playlists: PlaylistItem[]
  ageGroup: KidsAgeGroup
  sleepTimerMin: number | null
  setAgeGroup: (age: KidsAgeGroup) => void
  playTrack: (track: TrackItem) => void
  togglePlayPause: () => void
  nextTrack: () => void
  prevTrack: () => void
  seekTo: (sec: number) => void
  toggleLikeTrack: (trackId: string) => void
  setRadioChannelId: (id: string) => void
  setIsRadioActive: (active: boolean) => void
  setSleepTimerMin: (min: number | null) => void
  addPlaylist: (title: string) => void
}

export const AppContext = createContext<AppContextValue | null>(null)

export function useAppState(): AppContextValue {
  const ctx = useContext(AppContext)
  if (!ctx) {
    throw new Error('useAppState must be used inside AppProvider')
  }
  return ctx
}
