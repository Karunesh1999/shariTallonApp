import React from 'react'
import type { NavigateFn } from '../../types'
import { ARTIST_IMAGES } from '../../data/musicData'
import { MaterialIcon } from '../../components/ui/MaterialIcon'

interface ArtistProfilePageProps {
  onNavigate: NavigateFn
}

export const ArtistProfilePage: React.FC<ArtistProfilePageProps> = ({
  onNavigate,
}) => {
  return (
    <div className="min-h-[100dvh] w-full max-w-[430px] sm:max-w-[480px] overflow-x-hidden mx-auto bg-surface flex flex-col relative pb-24">
      <header className="flex items-center justify-between px-page-margin pt-gutter-lg pb-gutter-md">
        <button
          type="button"
          onClick={() => onNavigate('/music')}
          aria-label="Back"
          className="w-10 h-10 rounded-full flex items-center justify-center text-on-surface hover:bg-surface-container-low cursor-pointer"
        >
          <MaterialIcon name="arrow_back" className="text-[22px]" />
        </button>
        <span className="font-label text-label-md text-on-surface-variant">Artist</span>
        <button
          type="button"
          aria-label="Share artist"
          onClick={() => {
            if (navigator.share) {
              void navigator.share({
                title: 'Shari Tallon Music',
                url: 'https://sharitallonmusic.com',
              })
            }
          }}
          className="w-10 h-10 rounded-full flex items-center justify-center text-on-surface cursor-pointer"
        >
          <MaterialIcon name="ios_share" className="text-[20px]" />
        </button>
      </header>

      <main className="flex flex-col gap-section px-page-margin">
        {/* Artist Portrait & Bio */}
        <section className="flex flex-col items-center text-center gap-gutter-md">
          <div className="w-32 h-32 rounded-full bg-gradient-to-br from-soft-lavender to-warm-pink shadow-md p-1 overflow-hidden">
            <img
              src={ARTIST_IMAGES.portrait}
              alt="Shari Tallon"
              className="w-full h-full rounded-full object-cover object-top"
            />
          </div>
          <div className="flex flex-col gap-gutter-xs">
            <h1 className="font-display text-display-lg-mobile text-on-surface">
              Shari Tallon
            </h1>
            <p className="font-body text-body-md text-on-surface-variant">
              Pianist · Flutist · Children&apos;s Educator
            </p>
          </div>
          <div className="flex items-center gap-gutter-md">
            <button
              type="button"
              onClick={() => onNavigate('/book')}
              className="inline-flex items-center justify-center min-h-[44px] px-gutter-xl rounded-full bg-primary text-on-primary shadow-sm cursor-pointer hover:opacity-95"
            >
              <span className="font-label text-label-lg">Book Shari</span>
            </button>
            <button
              type="button"
              onClick={() => onNavigate('/lessons')}
              className="inline-flex items-center justify-center min-h-[44px] px-gutter-xl rounded-full bg-soft-lavender text-on-soft-lavender cursor-pointer hover:opacity-95"
            >
              <span className="font-label text-label-lg">Lessons</span>
            </button>
          </div>
        </section>

        {/* About */}
        <section className="rounded-xl bg-surface-container p-gutter-xl shadow-sm flex flex-col gap-gutter-sm">
          <h2 className="font-headline text-headline-md text-on-surface">
            About the Artist
          </h2>
          <p className="font-body text-body-md text-on-surface-variant text-pretty">
            Shari Tallon composes serene solo piano and flute works alongside joyful,
            interactive music programs for young children and families.
          </p>
        </section>

        {/* Quick Links */}
        <section className="flex flex-col gap-gutter-sm">
          <button
            type="button"
            onClick={() => onNavigate('/concerts')}
            className="rounded-xl bg-surface-container p-gutter-lg shadow-sm flex items-center justify-between text-left cursor-pointer hover:opacity-95"
          >
            <div className="flex items-center gap-gutter-md">
              <MaterialIcon name="event" className="text-[22px] text-primary" />
              <span className="font-body text-body-lg text-on-surface">
                Upcoming Concerts &amp; Events
              </span>
            </div>
            <MaterialIcon
              name="chevron_right"
              className="text-[20px] text-on-surface-variant"
            />
          </button>
          <button
            type="button"
            onClick={() => onNavigate('/lessons')}
            className="rounded-xl bg-surface-container p-gutter-lg shadow-sm flex items-center justify-between text-left cursor-pointer hover:opacity-95"
          >
            <div className="flex items-center gap-gutter-md">
              <MaterialIcon name="school" className="text-[22px] text-primary" />
              <span className="font-body text-body-lg text-on-surface">
                Piano &amp; Flute Lessons
              </span>
            </div>
            <MaterialIcon
              name="chevron_right"
              className="text-[20px] text-on-surface-variant"
            />
          </button>
        </section>
      </main>
    </div>
  )
}
