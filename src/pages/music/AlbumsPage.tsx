import React from 'react'
import type { NavigateFn } from '../../types'
import { ALBUMS } from '../../data/musicData'
import { MaterialIcon } from '../../components/ui/MaterialIcon'
import { MusicBottomNav } from '../../components/layout/MusicBottomNav'

interface AlbumsPageProps {
  onNavigate: NavigateFn
}

export const AlbumsPage: React.FC<AlbumsPageProps> = ({ onNavigate }) => {
  const featuredAlbum = ALBUMS[0]
  const discography = ALBUMS.slice(1)

  return (
    <div className="min-h-[100dvh] w-full max-w-[430px] sm:max-w-[480px] overflow-x-hidden mx-auto bg-surface flex flex-col relative pb-36">
      <header className="flex items-center justify-between px-page-margin pt-gutter-lg pb-gutter-md">
        <button
          type="button"
          onClick={() =>
            window.history.length > 1
              ? window.history.back()
              : onNavigate('/profile')
          }
          aria-label="Back"
          className="w-10 h-10 rounded-full flex items-center justify-center text-on-surface hover:bg-surface-container-low cursor-pointer"
        >
          <MaterialIcon name="arrow_back" className="text-[22px]" />
        </button>
        <h1 className="font-headline text-headline-md text-on-surface">
          Albums &amp; Collections
        </h1>
        <span className="w-10 h-10" />
      </header>

      <main className="flex flex-col gap-section px-page-margin">
        {/* Featured Collection */}
        <section>
          <button
            type="button"
            onClick={() => onNavigate('/album', { albumId: featuredAlbum.id })}
            className="w-full text-left rounded-xl bg-gradient-to-br from-soft-lavender to-warm-pink p-gutter-xl shadow-sm flex items-center justify-between gap-gutter-md cursor-pointer hover:opacity-95"
          >
            <div className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-sm text-primary uppercase tracking-wider">
                Featured Album
              </span>
              <h2 className="font-headline text-headline-md text-on-soft-lavender">
                {featuredAlbum.title}
              </h2>
              <p className="font-body text-body-sm text-on-soft-lavender">
                {featuredAlbum.subtitle}
              </p>
            </div>
            <div className="w-20 h-20 rounded-lg bg-surface-container overflow-hidden flex items-center justify-center text-primary shrink-0 shadow-sm">
              {featuredAlbum.coverImage ? (
                <img
                  src={featuredAlbum.coverImage}
                  alt={featuredAlbum.title}
                  className="w-full h-full object-cover"
                />
              ) : (
                <MaterialIcon name={featuredAlbum.icon} className="text-[36px]" />
              )}
            </div>
          </button>
        </section>

        {/* Album Grid */}
        <section className="flex flex-col gap-gutter-md">
          <h2 className="font-headline text-headline-md text-on-surface">Discography</h2>
          <div className="grid grid-cols-2 gap-gutter-md">
            {discography.map((album) => (
              <button
                key={album.id}
                type="button"
                onClick={() => onNavigate('/album', { albumId: album.id })}
                className="rounded-xl bg-surface-container p-gutter-md shadow-sm flex flex-col gap-gutter-sm text-left cursor-pointer hover:opacity-95"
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
                    {album.subtitle}
                  </span>
                </div>
              </button>
            ))}
          </div>
        </section>
      </main>

      <MusicBottomNav currentRoute="/albums" onNavigate={onNavigate} showMiniPlayer={false} />
    </div>
  )
}
