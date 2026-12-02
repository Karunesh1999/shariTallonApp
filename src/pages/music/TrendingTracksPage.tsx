import React, { useState } from 'react'
import type { NavigateFn } from '../../types'
import { ALL_TRACKS } from '../../data/musicData'
import { useAppState } from '../../context/useAppState'
import { MaterialIcon } from '../../components/ui/MaterialIcon'
import { MusicBottomNav } from '../../components/layout/MusicBottomNav'

interface TrendingTracksPageProps {
  onNavigate: NavigateFn
}

const FILTER_CHIPS = ['All', 'Piano', 'Flute', 'Sleep'] as const

export const TrendingTracksPage: React.FC<TrendingTracksPageProps> = ({
  onNavigate,
}) => {
  const { playTrack } = useAppState()
  const [query, setQuery] = useState('')
  const [selectedChip, setSelectedChip] = useState<(typeof FILTER_CHIPS)[number]>('All')

  const filteredTracks = ALL_TRACKS.filter((track) => {
    const matchesChip =
      selectedChip === 'All' ||
      track.category === selectedChip ||
      track.category.includes(selectedChip)
    const matchesQuery =
      !query.trim() ||
      track.title.toLowerCase().includes(query.toLowerCase()) ||
      track.subtitle.toLowerCase().includes(query.toLowerCase())
    return matchesChip && matchesQuery
  })

  return (
    <div className="min-h-[100dvh] w-full max-w-[430px] sm:max-w-[480px] overflow-x-hidden mx-auto bg-surface flex flex-col relative pb-36">
      <header className="flex items-center justify-between px-page-margin pt-gutter-lg pb-gutter-md">
        <button
          type="button"
          onClick={() => onNavigate('/music')}
          aria-label="Back"
          className="w-10 h-10 rounded-full flex items-center justify-center text-on-surface hover:bg-surface-container-low cursor-pointer"
        >
          <MaterialIcon name="arrow_back" className="text-[22px]" />
        </button>
        <h1 className="font-headline text-headline-md text-on-surface">
          Trending Tracks
        </h1>
        <span className="w-10 h-10" />
      </header>

      <main className="flex flex-col gap-gutter-lg px-page-margin">
        {/* Search Bar */}
        <div className="flex items-center gap-gutter-sm bg-surface-container rounded-full px-gutter-lg py-gutter-sm shadow-sm">
          <MaterialIcon name="search" className="text-[20px] text-on-surface-variant" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search piano, flute, or mood..."
            className="w-full bg-transparent border-none p-0 text-body-md text-on-surface placeholder:text-on-surface-variant focus:outline-none"
          />
        </div>

        {/* Mood Filter Chips */}
        <div className="flex items-center gap-gutter-sm overflow-x-auto pb-gutter-xs no-scrollbar">
          {FILTER_CHIPS.map((chip) => {
            const active = selectedChip === chip
            return (
              <button
                key={chip}
                type="button"
                onClick={() => setSelectedChip(chip)}
                className={`px-gutter-lg py-gutter-xs rounded-full font-label text-label-md shrink-0 cursor-pointer transition-colors ${
                  active
                    ? 'bg-primary text-on-primary'
                    : 'bg-surface-container text-on-surface-variant shadow-sm hover:text-primary'
                }`}
              >
                {chip}
              </button>
            )
          })}
        </div>

        {/* Track List */}
        <section className="flex flex-col gap-gutter-md">
          {filteredTracks.map((track, idx) => (
            <button
              key={track.id}
              type="button"
              onClick={() => {
                playTrack(track)
                onNavigate('/now-playing')
              }}
              className="rounded-xl bg-surface-container p-gutter-md shadow-sm flex items-center justify-between gap-gutter-md text-left cursor-pointer hover:opacity-95"
            >
              <div className="flex items-center gap-gutter-md min-w-0">
                <div
                  className={`w-12 h-12 rounded-lg ${track.bgClass} ${track.textClass} overflow-hidden flex items-center justify-center shrink-0`}
                >
                  {track.coverImage ? (
                    <img
                      src={track.coverImage}
                      alt={track.title}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <MaterialIcon name={track.icon} className="text-[24px]" />
                  )}
                </div>
                <div className="flex flex-col min-w-0">
                  <span className="font-body text-body-lg text-on-surface truncate">
                    {track.title}
                  </span>
                  <span className="font-body text-body-sm text-on-surface-variant">
                    {track.subtitle}
                  </span>
                </div>
              </div>
              <span
                className={`w-9 h-9 rounded-full flex items-center justify-center shrink-0 ${
                  idx === 0
                    ? 'bg-soft-lavender text-primary'
                    : 'bg-surface-container-low text-primary'
                }`}
              >
                <MaterialIcon name="play_arrow" className="text-[20px]" filled />
              </span>
            </button>
          ))}
        </section>
      </main>

      <MusicBottomNav currentRoute="/trending" onNavigate={onNavigate} showMiniPlayer={false} />
    </div>
  )
}
