import React, { useState } from 'react'
import type { NavigateFn } from '../../types'
import { ALL_TRACKS } from '../../data/musicData'
import { useAppState } from '../../context/useAppState'
import { MaterialIcon } from '../../components/ui/MaterialIcon'
import { MusicBottomNav } from '../../components/layout/MusicBottomNav'

interface PlaylistsPageProps {
  onNavigate: NavigateFn
}

export const PlaylistsPage: React.FC<PlaylistsPageProps> = ({ onNavigate }) => {
  const { likedTrackIds, playlists, addPlaylist, playTrack } = useAppState()
  const [showNewInput, setShowNewInput] = useState(false)
  const [newName, setNewName] = useState('')

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault()
    if (!newName.trim()) return
    addPlaylist(newName)
    setNewName('')
    setShowNewInput(false)
  }

  return (
    <div className="min-h-[100dvh] w-full max-w-[430px] sm:max-w-[480px] overflow-x-hidden mx-auto bg-surface flex flex-col relative pb-36">
      <header className="flex items-center justify-between px-page-margin pt-gutter-lg pb-gutter-md">
        <h1 className="font-headline text-headline-lg text-on-surface">Playlists</h1>
        <button
          type="button"
          onClick={() => setShowNewInput((prev) => !prev)}
          aria-label="New playlist"
          className="inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-xs rounded-full bg-soft-lavender text-primary cursor-pointer"
        >
          <MaterialIcon name="add" className="text-[18px]" />
          <span className="font-label text-label-md">New</span>
        </button>
      </header>

      <main className="flex flex-col gap-section px-page-margin">
        {showNewInput && (
          <form
            onSubmit={handleCreate}
            className="rounded-xl bg-surface-container p-gutter-md shadow-sm flex items-center gap-gutter-sm border border-outline-variant"
          >
            <input
              type="text"
              value={newName}
              onChange={(e) => setNewName(e.target.value)}
              placeholder="Playlist name..."
              className="flex-1 bg-transparent text-body-md text-on-surface focus:outline-none"
              autoFocus
            />
            <button
              type="submit"
              className="px-gutter-md py-gutter-xs rounded-full bg-primary text-on-primary font-label text-label-md cursor-pointer"
            >
              Add
            </button>
          </form>
        )}

        {/* Liked Songs Hero */}
        <button
          type="button"
          onClick={() => onNavigate('/trending')}
          className="rounded-xl bg-gradient-to-r from-primary-deep to-primary text-on-primary p-gutter-xl shadow-sm flex items-center justify-between text-left cursor-pointer hover:opacity-95"
        >
          <div className="flex flex-col gap-gutter-xs">
            <span className="font-label text-label-sm">Collection</span>
            <h2 className="font-headline text-headline-md">Liked Tracks</h2>
            <p className="font-body text-body-sm">
              {likedTrackIds.length} saved compositions
            </p>
          </div>
          <div className="w-12 h-12 rounded-full bg-surface-container text-primary flex items-center justify-center">
            <MaterialIcon name="favorite" className="text-[24px]" filled />
          </div>
        </button>

        {/* Curated & Personal Playlists */}
        <section className="flex flex-col gap-gutter-md">
          <h2 className="font-headline text-headline-md text-on-surface">
            Your Playlists
          </h2>
          <div className="flex flex-col gap-gutter-sm">
            {playlists.map((pl) => (
              <button
                key={pl.id}
                type="button"
                onClick={() => {
                  const firstTrack = ALL_TRACKS.find((t) =>
                    pl.trackIds.includes(t.id),
                  )
                  if (firstTrack) {
                    playTrack(firstTrack)
                    onNavigate('/now-playing')
                  } else {
                    onNavigate('/trending')
                  }
                }}
                className="rounded-xl bg-surface-container p-gutter-md shadow-sm flex items-center justify-between gap-gutter-md text-left cursor-pointer hover:opacity-95"
              >
                <div className="flex items-center gap-gutter-md">
                  <div
                    className={`w-14 h-14 rounded-lg ${pl.bgClass} ${pl.textClass} flex items-center justify-center`}
                  >
                    <MaterialIcon name={pl.icon} className="text-[28px]" />
                  </div>
                  <div className="flex flex-col">
                    <span className="font-body text-body-lg text-on-surface">
                      {pl.title}
                    </span>
                    <span className="font-body text-body-sm text-on-surface-variant">
                      {pl.subtitle}
                    </span>
                  </div>
                </div>
                <MaterialIcon
                  name="chevron_right"
                  className="text-[22px] text-on-surface-variant"
                />
              </button>
            ))}
          </div>
        </section>
      </main>

      <MusicBottomNav currentRoute="/playlists" onNavigate={onNavigate} showMiniPlayer={false} />
    </div>
  )
}
