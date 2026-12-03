import React, { useState, useEffect, useCallback, useRef } from 'react'
import type { PlaylistItem, TrackItem } from '../types'
import { ALL_TRACKS, DEFAULT_PLAYLISTS } from '../data/musicData'
import { AppContext } from './useAppState'

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [currentTrack, setCurrentTrack] = useState<TrackItem>(ALL_TRACKS[0])
  const [isPlaying, setIsPlaying] = useState<boolean>(false)
  const [progressSec, setProgressSec] = useState<number>(0)
  const [isRadioActive, setIsRadioActive] = useState<boolean>(true)
  const [radioChannelId, setRadioChannelId] = useState<string>('solo-piano')
  const [likedTrackIds, setLikedTrackIds] = useState<string[]>([
    'rain-and-sunshine',
    'evening-sanctuary',
  ])
  const [likedKidsSongIds, setLikedKidsSongIds] = useState<string[]>([
    'bubbles',
    'empathy-song',
  ])
  const [playlists, setPlaylists] = useState<PlaylistItem[]>(DEFAULT_PLAYLISTS)
  const [sleepTimerMin, setSleepTimerMin] = useState<number | null>(null)

  const audioRef = useRef<HTMLAudioElement | null>(null)

  useEffect(() => {
    const audio = audioRef.current
    if (!audio) return
    if (isPlaying) {
      void audio.play().catch(() => {
        setIsPlaying(false)
      })
    } else {
      audio.pause()
    }
  }, [isPlaying, currentTrack.audioUrl])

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

  const seekTo = useCallback(
    (sec: number) => {
      const clamped = Math.max(0, Math.min(sec, currentTrack.durationSec))
      setProgressSec(clamped)
      if (audioRef.current) {
        audioRef.current.currentTime = clamped
      }
    },
    [currentTrack.durationSec],
  )

  const toggleLikeTrack = useCallback((trackId: string) => {
    setLikedTrackIds((prev) =>
      prev.includes(trackId)
        ? prev.filter((id) => id !== trackId)
        : [...prev, trackId],
    )
  }, [])

  const toggleLikeKidsSong = useCallback((songId: string) => {
    setLikedKidsSongIds((prev) =>
      prev.includes(songId)
        ? prev.filter((id) => id !== songId)
        : [...prev, songId],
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
        likedKidsSongIds,
        playlists,
        sleepTimerMin,
        playTrack,
        togglePlayPause,
        nextTrack,
        prevTrack,
        seekTo,
        toggleLikeTrack,
        toggleLikeKidsSong,
        setRadioChannelId,
        setIsRadioActive,
        setSleepTimerMin,
        addPlaylist,
      }}
    >
      <audio
        ref={audioRef}
        src={currentTrack.audioUrl}
        onTimeUpdate={(e) =>
          setProgressSec(Math.floor(e.currentTarget.currentTime))
        }
        onEnded={nextTrack}
        preload="metadata"
      />
      {children}
    </AppContext.Provider>
  )
}
