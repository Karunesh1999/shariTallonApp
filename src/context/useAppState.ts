import { createContext, useContext } from 'react'
import type { PlaylistItem, TrackItem } from '../types'

export interface AppContextValue {
  currentTrack: TrackItem
  isPlaying: boolean
  progressSec: number
  isRadioActive: boolean
  radioChannelId: string
  likedTrackIds: string[]
  likedKidsSongIds: string[]
  playlists: PlaylistItem[]
  sleepTimerMin: number | null
  isShuffle: boolean
  isRepeat: boolean
  playbackError: string | null
  playTrack: (track: TrackItem) => void
  togglePlayPause: () => void
  nextTrack: () => void
  prevTrack: () => void
  seekTo: (sec: number) => void
  toggleLikeTrack: (trackId: string) => void
  toggleLikeKidsSong: (songId: string) => void
  setRadioChannelId: (id: string) => void
  setIsRadioActive: (active: boolean) => void
  setSleepTimerMin: (min: number | null) => void
  toggleShuffle: () => void
  toggleRepeat: () => void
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
