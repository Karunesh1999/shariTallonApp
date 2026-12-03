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
  const [isShuffle, setIsShuffle] = useState<boolean>(false)
  const [isRepeat, setIsRepeat] = useState<boolean>(false)
  const [playbackError, setPlaybackError] = useState<string | null>(null)

  const audioRef = useRef<HTMLAudioElement | null>(null)

  useEffect(() => {
    const audio = audioRef.current
    if (!audio) return
    if (isPlaying) {
      void audio.play().catch(() => {
        setIsPlaying(false)
        setPlaybackError('Audio playback could not start. Tap play again.')
      })
    } else {
      audio.pause()
    }
  }, [isPlaying, currentTrack.audioUrl])

  // Real sleep timer countdown
  useEffect(() => {
    if (!sleepTimerMin) return
    const timer = window.setTimeout(() => {
      setIsPlaying(false)
      setSleepTimerMin(null)
    }, sleepTimerMin * 60_000)
    return () => window.clearTimeout(timer)
  }, [sleepTimerMin])

  const playTrack = useCallback((track: TrackItem) => {
    setCurrentTrack(track)
    setProgressSec(0)
    setPlaybackError(null)
    setIsPlaying(true)
    setIsRadioActive(false)
  }, [])

  const togglePlayPause = useCallback(() => {
    setPlaybackError(null)
    setIsPlaying((prev) => !prev)
  }, [])

  const nextTrack = useCallback(() => {
    setPlaybackError(null)
    if (isShuffle && ALL_TRACKS.length > 1) {
      const others = ALL_TRACKS.filter((t) => t.id !== currentTrack.id)
      const randomTrack = others[Math.floor(Math.random() * others.length)]
      setCurrentTrack(randomTrack)
      setProgressSec(0)
      setIsPlaying(true)
      return
    }
    const idx = ALL_TRACKS.findIndex((t) => t.id === currentTrack.id)
    const next = ALL_TRACKS[(idx + 1) % ALL_TRACKS.length]
    setCurrentTrack(next)
    setProgressSec(0)
    setIsPlaying(true)
  }, [currentTrack.id, isShuffle])

  const prevTrack = useCallback(() => {
    setPlaybackError(null)
    const idx = ALL_TRACKS.findIndex((t) => t.id === currentTrack.id)
    const prev = ALL_TRACKS[(idx - 1 + ALL_TRACKS.length) % ALL_TRACKS.length]
    setCurrentTrack(prev)
    setProgressSec(0)
    setIsPlaying(true)
  }, [currentTrack.id])

  const handleEnded = useCallback(() => {
    if (isRepeat && audioRef.current) {
      audioRef.current.currentTime = 0
      setProgressSec(0)
      void audioRef.current.play().catch(() => setIsPlaying(false))
      return
    }
    nextTrack()
  }, [isRepeat, nextTrack])

  // Lock-screen / Media Session API integration
  useEffect(() => {
    if (typeof navigator === 'undefined' || !('mediaSession' in navigator)) return
    navigator.mediaSession.metadata = new MediaMetadata({
      title: currentTrack.title,
      artist: currentTrack.artist,
      album: 'Shari Tallon Music',
      artwork: currentTrack.coverImage
        ? [{ src: currentTrack.coverImage, sizes: '512x512', type: 'image/jpeg' }]
        : [],
    })
    navigator.mediaSession.setActionHandler('play', () => setIsPlaying(true))
    navigator.mediaSession.setActionHandler('pause', () => setIsPlaying(false))
    navigator.mediaSession.setActionHandler('nexttrack', nextTrack)
    navigator.mediaSession.setActionHandler('previoustrack', prevTrack)
  }, [currentTrack, nextTrack, prevTrack])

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

  const toggleShuffle = useCallback(() => setIsShuffle((prev) => !prev), [])
  const toggleRepeat = useCallback(() => setIsRepeat((prev) => !prev), [])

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
        isShuffle,
        isRepeat,
        playbackError,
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
        toggleShuffle,
        toggleRepeat,
        addPlaylist,
      }}
    >
      <audio
        ref={audioRef}
        src={currentTrack.audioUrl}
        onPlay={() => setPlaybackError(null)}
        onTimeUpdate={(e) =>
          setProgressSec(Math.floor(e.currentTarget.currentTime))
        }
        onEnded={handleEnded}
        onError={() => {
          setIsPlaying(false)
          setPlaybackError('Audio stream unavailable for this track.')
        }}
        preload="metadata"
      />
      {children}
    </AppContext.Provider>
  )
}
