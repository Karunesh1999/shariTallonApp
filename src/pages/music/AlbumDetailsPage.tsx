import React, { useState } from 'react'
import type { NavigateFn } from '../../types'
import { ALBUMS } from '../../data/musicData'
import { useAppState } from '../../context/useAppState'
import { MaterialIcon } from '../../components/ui/MaterialIcon'
import { MusicBottomNav } from '../../components/layout/MusicBottomNav'

interface AlbumDetailsPageProps {
  onNavigate: NavigateFn
  albumId?: string
}

export const AlbumDetailsPage: React.FC<AlbumDetailsPageProps> = ({
  onNavigate,
  albumId,
}) => {
  const { playTrack } = useAppState()
  const [isFav, setIsFav] = useState(false)

  const album =
    ALBUMS.find((a) => a.id === albumId) ??
    ALBUMS.find((a) => a.id === 'rain-and-sunshine-album') ??
    ALBUMS[0]

  return (
    <div className="min-h-[100dvh] w-full max-w-[430px] sm:max-w-[480px] overflow-x-hidden mx-auto bg-surface flex flex-col relative pb-36">
      <header className="flex items-center justify-between px-page-margin pt-gutter-lg pb-gutter-md">
        <button
          type="button"
          onClick={() => onNavigate('/albums')}
          aria-label="Back"
          className="w-10 h-10 rounded-full flex items-center justify-center text-on-surface hover:bg-surface-container-low cursor-pointer"
        >
          <MaterialIcon name="arrow_back" className="text-[22px]" />
        </button>
        <span className="font-label text-label-md text-on-surface-variant">Album</span>
        <button
          type="button"
          onClick={() => setIsFav((prev) => !prev)}
          aria-label="Favorite album"
          className="w-10 h-10 rounded-full flex items-center justify-center text-primary cursor-pointer"
        >
          <MaterialIcon
            name={isFav ? 'favorite' : 'favorite_border'}
            className="text-[22px]"
            filled={isFav}
          />
        </button>
      </header>

      <main className="flex flex-col gap-section px-page-margin">
        {/* Album Hero */}
        <section className="flex flex-col items-center text-center gap-gutter-md">
          <div className="w-36 h-36 sm:w-44 sm:h-44 rounded-xl bg-gradient-to-br from-soft-lavender to-warm-pink shadow-md flex flex-col items-center justify-center text-primary gap-gutter-xs overflow-hidden">
            {album.coverImage ? (
              <img
                src={album.coverImage}
                alt={album.title}
                className="w-full h-full object-cover"
              />
            ) : (
              <>
                <MaterialIcon name={album.icon} className="text-[56px]" />
                <span className="font-label text-label-sm text-on-soft-lavender">
                  Original Album Art
                </span>
              </>
            )}
          </div>
          <div className="flex flex-col gap-gutter-xs">
            <h1 className="font-headline text-headline-lg text-on-surface">
              {album.title}
            </h1>
            <p className="font-body text-body-md text-on-surface-variant">
              Shari Tallon · {album.trackCount} Tracks · {album.durationLabel}
            </p>
          </div>
          <div className="flex items-center gap-gutter-md w-full justify-center">
            <button
              type="button"
              onClick={() => {
                if (album.tracks[0]) {
                  playTrack(album.tracks[0])
                  onNavigate('/now-playing')
                }
              }}
              className="inline-flex items-center justify-center gap-gutter-sm min-h-[48px] px-section rounded-full bg-primary text-on-primary shadow-sm cursor-pointer hover:opacity-95"
            >
              <MaterialIcon name="play_arrow" className="text-[20px]" filled />
              <span className="font-label text-label-lg">Play Album</span>
            </button>
            <button
              type="button"
              onClick={() => {
                const rand =
                  album.tracks[Math.floor(Math.random() * album.tracks.length)]
                if (rand) {
                  playTrack(rand)
                  onNavigate('/now-playing')
                }
              }}
              aria-label="Shuffle play"
              className="w-12 h-12 rounded-full bg-soft-lavender text-primary flex items-center justify-center cursor-pointer"
            >
              <MaterialIcon name="shuffle" className="text-[22px]" />
            </button>
          </div>
        </section>

        {/* Track List */}
        <section className="flex flex-col gap-gutter-sm">
          {album.tracks.map((track, idx) => (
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
                <span
                  className={`font-label text-label-md w-5 tabular-nums ${
                    idx === 0 ? 'text-primary' : 'text-on-surface-variant'
                  }`}
                >
                  {String(idx + 1).padStart(2, '0')}
                </span>
                <div className="flex flex-col min-w-0">
                  <span className="font-body text-body-lg text-on-surface truncate">
                    {track.title}
                  </span>
                  <span className="font-body text-body-sm text-on-surface-variant">
                    {track.category}
                  </span>
                </div>
              </div>
              <span className="font-label text-label-sm text-on-surface-variant tabular-nums">
                {track.duration}
              </span>
            </button>
          ))}
        </section>
      </main>

      <MusicBottomNav currentRoute="/albums" onNavigate={onNavigate} showMiniPlayer={false} />
    </div>
  )
}
