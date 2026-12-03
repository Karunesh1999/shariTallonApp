import React from 'react'
import type { NavigateFn } from '../../types'
import { CONCERT_EVENTS } from '../../data/musicData'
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
          Concerts &amp; Events
        </h1>
        <span className="w-10 h-10" />
      </header>

      <main className="flex flex-col gap-gutter-lg px-page-margin">
        {CONCERT_EVENTS.map((event, idx) => (
          <article
            key={event.id}
            className="rounded-xl bg-surface-container p-gutter-xl shadow-sm flex flex-col gap-gutter-md"
          >
            <div className="w-full h-44 rounded-lg bg-soft-lavender overflow-hidden">
              <img
                src={event.image}
                alt={event.title}
                className="w-full h-full object-cover object-top"
              />
            </div>
            <div className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-sm text-primary uppercase tracking-wider">
                {event.eyebrow} · {event.dateLabel}
              </span>
              <h2 className="font-headline text-headline-md text-on-surface">
                {event.title}
              </h2>
              <p className="font-body text-body-sm text-primary flex items-center gap-1">
                <MaterialIcon name="location_on" className="text-[16px]" />
                <span>{event.location}</span>
              </p>
              <p className="font-body text-body-md text-on-surface-variant">
                {event.description}
              </p>
            </div>
            <button
              type="button"
              onClick={() =>
                onNavigate('/book', { bookingType: event.bookingType })
              }
              className={`w-full inline-flex items-center justify-center min-h-[44px] rounded-full cursor-pointer hover:opacity-95 ${
                idx === 0
                  ? 'bg-primary text-on-primary'
                  : 'bg-soft-lavender text-on-soft-lavender'
              }`}
            >
              <span className="font-label text-label-lg">{event.ctaLabel}</span>
            </button>
          </article>
        ))}
      </main>
    </div>
  )
}
