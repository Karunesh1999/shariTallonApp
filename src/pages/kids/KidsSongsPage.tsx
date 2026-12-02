import React, { useState } from 'react'
import type { NavigateFn } from '../../types'
import { KIDS_SONGS } from '../../data/kidsData'
import { MaterialIcon } from '../../components/ui/MaterialIcon'
import { KidsBottomNav } from '../../components/layout/KidsBottomNav'

interface KidsSongsPageProps {
  onNavigate: NavigateFn
}

const SONG_CATS = ['All Songs', 'Sing-Along', 'Lullabies', 'Counting'] as const

export const KidsSongsPage: React.FC<KidsSongsPageProps> = ({ onNavigate }) => {
  const [selectedCat, setSelectedCat] = useState<(typeof SONG_CATS)[number]>('All Songs')

  const filteredSongs = KIDS_SONGS.filter(
    (s) => selectedCat === 'All Songs' || s.category === selectedCat,
  )

  return (
    <div className="min-h-[100dvh] w-full max-w-[430px] sm:max-w-[480px] overflow-x-hidden mx-auto bg-gradient-to-b from-kids-yellow via-surface to-surface flex flex-col relative pb-36">
      <header className="flex items-center justify-between px-page-margin pt-gutter-lg pb-gutter-md">
        <button
          type="button"
          onClick={() => onNavigate('/kids')}
          aria-label="Back"
          className="w-10 h-10 rounded-full bg-surface-container shadow-sm flex items-center justify-center text-on-surface cursor-pointer"
        >
          <MaterialIcon name="arrow_back" className="text-[22px]" />
        </button>
        <h1 className="font-title text-title-md text-on-kids-yellow">
          Song Library
        </h1>
        <span className="w-10 h-10" />
      </header>

      <main className="flex flex-col gap-gutter-lg px-page-margin">
        {/* Category Chips */}
        <div className="flex items-center gap-gutter-sm overflow-x-auto pb-gutter-xs no-scrollbar">
          {SONG_CATS.map((cat) => {
            const active = selectedCat === cat
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCat(cat)}
                className={`px-gutter-lg py-gutter-sm rounded-full font-label text-label-md shrink-0 cursor-pointer transition-colors ${
                  active
                    ? 'bg-primary text-on-primary'
                    : 'bg-surface-container text-on-surface shadow-sm'
                }`}
              >
                {cat}
              </button>
            )
          })}
        </div>

        {/* Songs List */}
        <section className="flex flex-col gap-gutter-md">
          {filteredSongs.map((song, idx) => (
            <button
              key={song.id}
              type="button"
              onClick={() => onNavigate('/kids/sing-along', { songId: song.id })}
              className="rounded-xl bg-surface-container p-gutter-md shadow-sm flex items-center justify-between gap-gutter-md text-left cursor-pointer hover:opacity-95"
            >
              <div className="flex items-center gap-gutter-md">
                <div
                  className={`w-14 h-14 rounded-lg ${song.bgClass} ${song.textClass} flex items-center justify-center`}
                >
                  <MaterialIcon name={song.icon} className="text-[28px]" />
                </div>
                <div className="flex flex-col">
                  <span className="font-title text-title-sm text-on-surface">
                    {song.title}
                  </span>
                  <span className="font-body text-body-sm text-on-surface-variant">
                    {song.category} · {song.duration}
                  </span>
                </div>
              </div>
              <span
                className={`w-11 h-11 rounded-full flex items-center justify-center ${
                  idx === 0
                    ? 'bg-primary text-on-primary'
                    : `${song.bgClass} ${song.textClass}`
                }`}
              >
                <MaterialIcon name="play_arrow" className="text-[24px]" filled />
              </span>
            </button>
          ))}
        </section>
      </main>

      <KidsBottomNav currentRoute="/kids/songs" onNavigate={onNavigate} />
    </div>
  )
}
