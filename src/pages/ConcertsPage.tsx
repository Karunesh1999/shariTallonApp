import React, { useState } from 'react'
import type { NavigateFn } from '../types'
import { CONCERT_FORMATS, MUSIC_TRACKS } from '../data/appData'
import { MaterialIcon } from '../components/ui/MaterialIcon'

interface ConcertsPageProps {
  onNavigate: NavigateFn
  initialTab?: 'live' | 'listen'
}

export const ConcertsPage: React.FC<ConcertsPageProps> = ({
  onNavigate,
  initialTab = 'live',
}) => {
  const [activeTab, setActiveTab] = useState<'live' | 'listen'>(initialTab)

  const isLive = activeTab === 'live'

  return (
    <main className="flex-1 px-page-margin pt-5 flex flex-col gap-6">
      <div className="flex flex-col gap-1">
        <h1 className="font-headline text-headline-lg text-on-surface">
          Concerts &amp; Music
        </h1>
      </div>

      {/* Segmented Control */}
      <div className="flex flex-col gap-5">
        <div
          role="tablist"
          aria-label="Concert views"
          className="grid grid-cols-2 p-1 rounded-md bg-surface-container border border-outline-variant"
        >
          <button
            type="button"
            role="tab"
            id="tab-live-formats"
            aria-selected={isLive}
            aria-controls="panel-live-formats"
            tabIndex={isLive ? 0 : -1}
            onClick={() => setActiveTab('live')}
            className={`min-h-[44px] px-4 py-2 rounded-sm transition-colors duration-state-change ease-state-change cursor-pointer ${
              isLive
                ? 'bg-primary text-on-primary shadow-sm'
                : 'text-on-surface-variant hover:text-primary'
            }`}
          >
            <span className="font-label text-label-lg">Live Formats</span>
          </button>

          <button
            type="button"
            role="tab"
            id="tab-listen-watch"
            aria-selected={!isLive}
            aria-controls="panel-listen-watch"
            tabIndex={!isLive ? 0 : -1}
            onClick={() => setActiveTab('listen')}
            className={`min-h-[44px] px-4 py-2 rounded-sm transition-colors duration-state-change ease-state-change cursor-pointer ${
              !isLive
                ? 'bg-primary text-on-primary shadow-sm'
                : 'text-on-surface-variant hover:text-primary'
            }`}
          >
            <span className="font-label text-label-lg">Listen &amp; Watch</span>
          </button>
        </div>

        {/* Panel 1: Live Formats */}
        {isLive && (
          <div
            role="tabpanel"
            id="panel-live-formats"
            aria-labelledby="tab-live-formats"
            tabIndex={0}
            className="flex flex-col gap-5"
          >
            {CONCERT_FORMATS.map((concert) => (
              <article
                key={concert.id}
                className="rounded-lg bg-surface-container overflow-hidden shadow-[0_8px_24px_-6px_rgba(94,75,110,0.10)] border border-outline-variant/60 flex flex-col"
              >
                <img
                  src={concert.image}
                  alt={concert.imageAlt}
                  className="w-full h-44 object-cover"
                />
                <div className="p-5 flex flex-col gap-3">
                  <header className="flex flex-col gap-1">
                    <span className="font-label text-label-sm text-primary">
                      {concert.eyebrow}
                    </span>
                    <h2 className="font-headline text-headline-md text-on-surface">
                      {concert.title}
                    </h2>
                  </header>
                  <footer className="pt-1">
                    <button
                      type="button"
                      onClick={() =>
                        onNavigate('/book', { bookingType: concert.bookingType })
                      }
                      className="w-full inline-flex items-center justify-center min-h-[44px] px-5 py-3 rounded-md bg-primary text-on-primary shadow-sm hover:bg-secondary transition-colors duration-state-change ease-state-change cursor-pointer"
                    >
                      <span className="font-label text-label-lg">
                        {concert.ctaLabel}
                      </span>
                    </button>
                  </footer>
                </div>
              </article>
            ))}
          </div>
        )}

        {/* Panel 2: Listen & Watch */}
        {!isLive && (
          <div
            role="tabpanel"
            id="panel-listen-watch"
            aria-labelledby="tab-listen-watch"
            tabIndex={0}
            className="flex flex-col gap-3"
          >
            {MUSIC_TRACKS.map((track) => (
              <article
                key={track.id}
                className="rounded-md bg-surface-container p-4 border border-outline-variant/60 flex items-center gap-3.5"
              >
                <img
                  src={track.image}
                  alt={track.imageAlt}
                  className="w-16 h-16 rounded-sm object-cover shrink-0"
                />
                <div className="flex-1 min-w-0 flex flex-col gap-0.5 justify-center">
                  <span className="font-label text-label-sm text-primary">
                    {track.category}
                  </span>
                  <h3 className="font-title text-title-md text-on-surface">
                    {track.title}
                  </h3>
                </div>
                <a
                  href={track.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Listen to ${track.title} on Bandcamp`}
                  className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-surface-container-lowest text-primary border border-outline-variant shrink-0 hover:bg-primary-container transition-colors duration-state-change"
                >
                  <MaterialIcon name="open_in_new" className="text-[20px]" />
                </a>
              </article>
            ))}
          </div>
        )}
      </div>
    </main>
  )
}
