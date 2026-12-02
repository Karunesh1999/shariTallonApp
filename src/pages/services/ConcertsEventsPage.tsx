import React from 'react'
import type { NavigateFn } from '../../types'
import { ARTIST_IMAGES } from '../../data/musicData'
import { MaterialIcon } from '../../components/ui/MaterialIcon'

interface ConcertsEventsPageProps {
  onNavigate: NavigateFn
}

export const ConcertsEventsPage: React.FC<ConcertsEventsPageProps> = ({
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
        <h1 className="font-headline text-headline-md text-on-surface">
          Concerts &amp; Events
        </h1>
        <span className="w-10 h-10" />
      </header>

      <main className="flex flex-col gap-gutter-lg px-page-margin">
        {/* Upcoming Concert Card */}
        <article className="rounded-xl bg-surface-container p-gutter-xl shadow-sm flex flex-col gap-gutter-md">
          <div className="w-full h-44 rounded-lg bg-soft-lavender overflow-hidden">
            <img
              src={ARTIST_IMAGES.houseConcerts}
              alt="Shari Tallon performing house concert"
              className="w-full h-full object-cover object-top"
            />
          </div>
          <div className="flex flex-col gap-gutter-xs">
            <span className="font-label text-label-sm text-primary uppercase tracking-wider">
              Saturday, May 16 · 4:00 PM
            </span>
            <h2 className="font-headline text-headline-md text-on-surface">
              Spring Piano &amp; Flute Recital
            </h2>
            <p className="font-body text-body-md text-on-surface-variant">
              An intimate acoustic afternoon featuring original relaxing works.
            </p>
          </div>
          <button
            type="button"
            onClick={() =>
              onNavigate('/book', { bookingType: 'Relaxing Concert / Recital' })
            }
            className="w-full inline-flex items-center justify-center min-h-[44px] rounded-full bg-primary text-on-primary cursor-pointer hover:opacity-95"
          >
            <span className="font-label text-label-lg">Reserve Seat</span>
          </button>
        </article>

        {/* Family Show Card */}
        <article className="rounded-xl bg-surface-container p-gutter-xl shadow-sm flex flex-col gap-gutter-md">
          <div className="w-full h-40 rounded-lg bg-kids-mint overflow-hidden">
            <img
              src={ARTIST_IMAGES.familyConcerts}
              alt="Interactive family concert"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="flex flex-col gap-gutter-xs">
            <span className="font-label text-label-sm text-on-kids-mint uppercase tracking-wider">
              Sunday, June 7 · 10:30 AM
            </span>
            <h2 className="font-title text-title-md text-on-surface">
              Kids Sing-Along Matinee
            </h2>
            <p className="font-body text-body-md text-on-surface-variant">
              Interactive songs, rhythm games, and movement for ages 1–8.
            </p>
          </div>
          <button
            type="button"
            onClick={() =>
              onNavigate('/book', { bookingType: 'Kids Music & School Program' })
            }
            className="w-full inline-flex items-center justify-center min-h-[44px] rounded-full bg-soft-lavender text-on-soft-lavender cursor-pointer hover:opacity-95"
          >
            <span className="font-label text-label-lg">Event Details</span>
          </button>
        </article>
      </main>
    </div>
  )
}
