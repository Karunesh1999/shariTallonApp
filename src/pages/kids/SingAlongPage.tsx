import React, { useState, useEffect } from 'react'
import type { NavigateFn } from '../../types'
import { KIDS_SONGS } from '../../data/kidsData'
import { MaterialIcon } from '../../components/ui/MaterialIcon'

interface SingAlongPageProps {
  onNavigate: NavigateFn
  songId?: string
}

export const SingAlongPage: React.FC<SingAlongPageProps> = ({
  onNavigate,
  songId,
}) => {
  const initialIdx = Math.max(
    0,
    KIDS_SONGS.findIndex((s) => s.id === songId),
  )
  const [songIdx, setSongIdx] = useState(initialIdx)
  const [isPlaying, setIsPlaying] = useState(true)
  const [voiceGuide, setVoiceGuide] = useState(true)
  const [activeLine, setActiveLine] = useState(1)

  const song = KIDS_SONGS[songIdx]

  useEffect(() => {
    if (!isPlaying) return
    const timer = window.setInterval(() => {
      setActiveLine((prev) => (prev + 1) % song.lyrics.length)
    }, 2400)
    return () => window.clearInterval(timer)
  }, [isPlaying, song.lyrics.length])

  const progressPct = ((activeLine + 1) / song.lyrics.length) * 100

  return (
    <main className="min-h-[100dvh] w-full max-w-[430px] sm:max-w-[480px] overflow-x-hidden mx-auto bg-gradient-to-b from-kids-pink via-surface to-kids-yellow flex flex-col justify-between px-page-margin py-section">
      <header className="flex items-center justify-between">
        <button
          type="button"
          onClick={() => onNavigate('/kids/songs')}
          aria-label="Close"
          className="w-11 h-11 rounded-full bg-surface-container shadow-sm flex items-center justify-center text-on-surface cursor-pointer"
        >
          <MaterialIcon name="keyboard_arrow_down" className="text-[24px]" />
        </button>
        <span className="font-title text-title-sm text-on-kids-pink">
          Sing Along · {song.title}
        </span>
        <button
          type="button"
          onClick={() => setVoiceGuide((prev) => !prev)}
          aria-label="Toggle voice guide"
          className={`w-11 h-11 rounded-full shadow-sm flex items-center justify-center cursor-pointer ${
            voiceGuide
              ? 'bg-primary text-on-primary'
              : 'bg-surface-container text-primary'
          }`}
        >
          <MaterialIcon name="mic" className="text-[22px]" />
        </button>
      </header>

      {/* Synchronized Lyrics Card */}
      <section className="rounded-xl bg-surface-container p-section shadow-sm flex flex-col items-center text-center gap-gutter-lg my-auto">
        <div className="w-20 h-20 rounded-full bg-kids-yellow text-on-kids-yellow flex items-center justify-center">
          <MaterialIcon name="wb_sunny" className="text-[40px]" />
        </div>

        <div className="flex flex-col gap-gutter-md">
          {song.lyrics.map((line, idx) => (
            <p
              key={line}
              className={`font-title transition-all ${
                idx === activeLine
                  ? 'text-title-lg text-primary scale-105'
                  : 'text-title-md text-on-surface-variant opacity-75'
              }`}
            >
              {line}
            </p>
          ))}
        </div>
      </section>

      {/* Large Kids Controls */}
      <footer className="flex flex-col gap-gutter-lg">
        <div className="w-full h-2.5 rounded-full bg-surface-container shadow-sm overflow-hidden">
          <div
            className="h-full rounded-full bg-primary transition-all duration-300"
            style={{ width: `${progressPct}%` }}
          />
        </div>

        <div className="flex items-center justify-center gap-gutter-xl">
          <button
            type="button"
            onClick={() => {
              setSongIdx((prev) => (prev - 1 + KIDS_SONGS.length) % KIDS_SONGS.length)
              setActiveLine(0)
            }}
            aria-label="Previous song"
            className="w-14 h-14 rounded-full bg-surface-container text-primary shadow-sm flex items-center justify-center cursor-pointer"
          >
            <MaterialIcon name="skip_previous" className="text-[30px]" filled />
          </button>
          <button
            type="button"
            onClick={() => setIsPlaying((prev) => !prev)}
            aria-label={isPlaying ? 'Pause song' : 'Play song'}
            className="w-20 h-20 rounded-full bg-primary text-on-primary shadow-md flex items-center justify-center cursor-pointer active:scale-95 transition-transform"
          >
            <MaterialIcon
              name={isPlaying ? 'pause' : 'play_arrow'}
              className="text-[40px]"
              filled
            />
          </button>
          <button
            type="button"
            onClick={() => {
              setSongIdx((prev) => (prev + 1) % KIDS_SONGS.length)
              setActiveLine(0)
            }}
            aria-label="Next song"
            className="w-14 h-14 rounded-full bg-surface-container text-primary shadow-sm flex items-center justify-center cursor-pointer"
          >
            <MaterialIcon name="skip_next" className="text-[30px]" filled />
          </button>
        </div>
      </footer>
    </main>
  )
}
