import React from 'react'
import type { NavigateFn } from '../../types'
import { ALBUMS, ALL_TRACKS } from '../../data/musicData'
import { useAppState } from '../../context/useAppState'
import { MaterialIcon } from '../../components/ui/MaterialIcon'
import { MusicBottomNav } from '../../components/layout/MusicBottomNav'

interface MusicHomePageProps {
  onNavigate: NavigateFn
}

export const MusicHomePage: React.FC<MusicHomePageProps> = ({ onNavigate }) => {
  const { playTrack } = useAppState()

  const trendingTracks = ALL_TRACKS.slice(0, 3)
  const featuredAlbums = ALBUMS.slice(0, 2)

  return (
    <div className="min-h-screen w-full max-w-[390px] mx-auto bg-surface flex flex-col relative pb-36">
      {/* Top App Header */}
      <header className="flex items-center justify-between px-page-margin pt-gutter-lg pb-gutter-md">
        <button
          type="button"
          onClick={() => onNavigate('/concerts')}
          aria-label="Concerts and Events"
          className="w-10 h-10 rounded-full flex items-center justify-center text-on-surface hover:bg-surface-container-low cursor-pointer"
        >
          <MaterialIcon name="menu" className="text-[24px]" />
        </button>
        <h1 className="font-headline text-headline-md text-on-surface">Home</h1>
        <button
          type="button"
          onClick={() => onNavigate('/profile')}
          aria-label="Profile and Settings"
          className="w-10 h-10 rounded-full flex items-center justify-center text-on-surface hover:bg-surface-container-low cursor-pointer"
        >
          <MaterialIcon name="notifications" className="text-[22px]" />
        </button>
      </header>

      <main className="flex flex-col gap-section px-page-margin">
        {/* Dual-Experience Toggle */}
        <section
          aria-label="Switch experience"
          className="flex items-center justify-between gap-gutter-sm bg-surface-container rounded-full p-gutter-xs shadow-sm"
        >
          <span className="flex-1 text-center py-gutter-sm px-gutter-md rounded-full bg-primary text-on-primary font-label text-label-md">
            Original &amp; Relaxing
          </span>
          <button
            type="button"
            onClick={() => onNavigate('/kids')}
            className="flex-1 text-center py-gutter-sm px-gutter-md rounded-full text-on-surface-variant font-label text-label-md hover:text-on-surface cursor-pointer"
          >
            Kids &amp; Activities
          </button>
        </section>

        {/* 24/7 Radio Player Card */}
        <section>
          <button
            type="button"
            onClick={() => onNavigate('/radio')}
            className="w-full text-left block rounded-xl bg-gradient-to-br from-primary-deep to-primary text-on-primary p-gutter-xl shadow-sm hover:opacity-95 active:scale-[0.99] transition-transform cursor-pointer"
          >
            <div className="flex items-start justify-between gap-gutter-md mb-gutter-md">
              <div className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-sm uppercase tracking-wider">
                  Live Stream
                </span>
                <h2 className="font-headline text-headline-md">24/7 Radio Player</h2>
                <p className="font-body text-body-sm opacity-90">
                  Live by Shari Tallon · Rain and Sunshine
                </p>
              </div>
              <span className="px-gutter-sm py-gutter-xs rounded-full bg-surface-container text-primary font-label text-label-sm">
                LIVE
              </span>
            </div>

            <div className="flex items-center gap-gutter-md">
              <span className="w-11 h-11 rounded-full bg-surface-container text-primary flex items-center justify-center shrink-0">
                <MaterialIcon name="play_arrow" className="text-[24px]" filled />
              </span>
              <span className="w-9 h-9 rounded-full bg-surface-container/20 flex items-center justify-center shrink-0">
                <MaterialIcon name="skip_next" className="text-[20px]" />
              </span>
              <div className="flex items-center gap-1 flex-1 h-8 justify-end" aria-hidden="true">
                <span className="w-1 h-3 rounded-full bg-surface-container opacity-60" />
                <span className="w-1 h-6 rounded-full bg-surface-container opacity-80" />
                <span className="w-1 h-4 rounded-full bg-surface-container opacity-60" />
                <span className="w-1 h-7 rounded-full bg-surface-container" />
                <span className="w-1 h-5 rounded-full bg-surface-container opacity-75" />
                <span className="w-1 h-8 rounded-full bg-surface-container" />
                <span className="w-1 h-4 rounded-full bg-surface-container opacity-60" />
                <span className="w-1 h-6 rounded-full bg-surface-container opacity-85" />
                <span className="w-1 h-3 rounded-full bg-surface-container opacity-50" />
                <span className="w-1 h-5 rounded-full bg-surface-container opacity-75" />
              </div>
            </div>
          </button>
        </section>

        {/* Trending Relaxing Tracks */}
        <section className="flex flex-col gap-gutter-md">
          <div className="flex items-center justify-between">
            <h2 className="font-headline text-headline-md text-on-surface">
              Trending Relaxing Tracks
            </h2>
            <button
              type="button"
              onClick={() => onNavigate('/trending')}
              aria-label="See all trending tracks"
              className="text-primary flex items-center cursor-pointer"
            >
              <MaterialIcon name="chevron_right" className="text-[22px]" />
            </button>
          </div>

          <div className="flex gap-gutter-md overflow-x-auto pb-gutter-xs -mx-page-margin px-page-margin no-scrollbar">
            {trendingTracks.map((track) => (
              <button
                key={track.id}
                type="button"
                onClick={() => {
                  playTrack(track)
                  onNavigate('/now-playing')
                }}
                className="w-32 shrink-0 flex flex-col gap-gutter-xs text-left cursor-pointer"
              >
                <div
                  className={`w-32 h-32 rounded-lg ${track.bgClass} overflow-hidden flex items-center justify-center ${track.textClass} shadow-sm`}
                >
                  {track.coverImage ? (
                    <img
                      src={track.coverImage}
                      alt={track.title}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <MaterialIcon name={track.icon} className="text-[36px]" />
                  )}
                </div>
                <span className="font-body text-body-md text-on-surface truncate">
                  {track.title}
                </span>
                <span className="font-body text-body-sm text-on-surface-variant">
                  {track.category}
                </span>
              </button>
            ))}
          </div>
        </section>

        {/* Albums & Collections */}
        <section className="flex flex-col gap-gutter-md">
          <div className="flex items-center justify-between">
            <h2 className="font-headline text-headline-md text-on-surface">
              Albums &amp; Collections
            </h2>
            <button
              type="button"
              onClick={() => onNavigate('/albums')}
              aria-label="See all albums"
              className="text-primary flex items-center cursor-pointer"
            >
              <MaterialIcon name="chevron_right" className="text-[22px]" />
            </button>
          </div>

          <div className="grid grid-cols-2 gap-gutter-md">
            {featuredAlbums.map((album) => (
              <button
                key={album.id}
                type="button"
                onClick={() => onNavigate('/album', { albumId: album.id })}
                className="rounded-xl bg-surface-container p-gutter-md shadow-sm flex flex-col gap-gutter-sm text-left cursor-pointer"
              >
                <div
                  className={`w-full aspect-square rounded-lg ${album.bgClass} overflow-hidden flex items-center justify-center ${album.textClass}`}
                >
                  {album.coverImage ? (
                    <img
                      src={album.coverImage}
                      alt={album.title}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <MaterialIcon name={album.icon} className="text-[36px]" />
                  )}
                </div>
                <div className="flex flex-col">
                  <span className="font-body text-body-md text-on-surface">
                    {album.title}
                  </span>
                  <span className="font-body text-body-sm text-on-surface-variant">
                    {album.trackCount} Tracks
                  </span>
                </div>
              </button>
            ))}
          </div>
        </section>
      </main>

      <MusicBottomNav currentRoute="/music" onNavigate={onNavigate} showMiniPlayer />
    </div>
  )
}
