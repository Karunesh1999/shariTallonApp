import React, { useState, useEffect, useCallback } from 'react'
import type { KidsAgeGroup, PlaylistItem, TrackItem } from '../types'
import { ALL_TRACKS, DEFAULT_PLAYLISTS } from '../data/musicData'
import { AppContext } from './useAppState'

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [currentTrack, setCurrentTrack] = useState<TrackItem>(ALL_TRACKS[0])
  const [isPlaying, setIsPlaying] = useState<boolean>(false)
  const [progressSec, setProgressSec] = useState<number>(8)
  const [isRadioActive, setIsRadioActive] = useState<boolean>(true)
  const [radioChannelId, setRadioChannelId] = useState<string>('solo-piano')
  const [likedTrackIds, setLikedTrackIds] = useState<string[]>(['rain-and-sunshine', 'evening-sanctuary'])
  const [playlists, setPlaylists] = useState<PlaylistItem[]>(DEFAULT_PLAYLISTS)
  const [ageGroup, setAgeGroup] = useState<KidsAgeGroup>('1-3')
  const [sleepTimerMin, setSleepTimerMin] = useState<number | null>(null)

  useEffect(() => {
    if (!isPlaying) return
    const timer = window.setInterval(() => {
      setProgressSec((prev) => {
        if (prev + 1 >= currentTrack.durationSec) {
          return 0
        }
        return prev + 1
      })
    }, 1000)
    return () => window.clearInterval(timer)
  }, [isPlaying, currentTrack.durationSec])

  const playTrack = useCallback((track: TrackItem) => {
    setCurrentTrack(track)
    setProgressSec(0)
    setIsPlaying(true)
    setIsRadioActive(false)
  }, [])

  const togglePlayPause = useCallback(() => {
    setIsPlaying((prev) => !prev)
  }, [])

  const nextTrack = useCallback(() => {
    const idx = ALL_TRACKS.findIndex((t) => t.id === currentTrack.id)
    const next = ALL_TRACKS[(idx + 1) % ALL_TRACKS.length]
    setCurrentTrack(next)
    setProgressSec(0)
    setIsPlaying(true)
  }, [currentTrack.id])

  const prevTrack = useCallback(() => {
    const idx = ALL_TRACKS.findIndex((t) => t.id === currentTrack.id)
    const prev = ALL_TRACKS[(idx - 1 + ALL_TRACKS.length) % ALL_TRACKS.length]
    setCurrentTrack(prev)
    setProgressSec(0)
    setIsPlaying(true)
  }, [currentTrack.id])

  const seekTo = useCallback((sec: number) => {
    setProgressSec(Math.max(0, Math.min(sec, currentTrack.durationSec)))
  }, [currentTrack.durationSec])

  const toggleLikeTrack = useCallback((trackId: string) => {
    setLikedTrackIds((prev) =>
      prev.includes(trackId) ? prev.filter((id) => id !== trackId) : [...prev, trackId],
    )
  }, [])

  const addPlaylist = useCallback((title: string) => {
    const trimmed = title.trim()
    if (!trimmed) return
    setPlaylists((prev) => [
      ...prev,
      {
        id: `playlist-${Date.now()}`,
        title: trimmed,
        subtitle: '0 Tracks · Custom Playlist',
        icon: 'queue_music',
        bgClass: 'bg-soft-lavender',
        textClass: 'text-primary',
        trackIds: [],
      },
    ])
  }, [])

  return (
    <AppContext.Provider
      value={{
        currentTrack,
        isPlaying,
        progressSec,
        isRadioActive,
        radioChannelId,
        likedTrackIds,
        playlists,
        ageGroup,
        sleepTimerMin,
        setAgeGroup,
        playTrack,
        togglePlayPause,
        nextTrack,
        prevTrack,
        seekTo,
        toggleLikeTrack,
        setRadioChannelId,
        setIsRadioActive,
        setSleepTimerMin,
        addPlaylist,
      }}
    >
      {children}
    </AppContext.Provider>
  )
}
