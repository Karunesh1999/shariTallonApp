import React from 'react'
import type { NavigateFn } from '../../types'
import { ARTIST_IMAGES } from '../../data/musicData'
import { KIDS_IMAGES } from '../../data/kidsData'

interface ChooseExperiencePageProps {
  onNavigate: NavigateFn
}

export const ChooseExperiencePage: React.FC<ChooseExperiencePageProps> = ({
  onNavigate,
}) => {
  return (
    <main className="min-h-[100dvh] w-full max-w-[430px] sm:max-w-[480px] overflow-x-hidden mx-auto bg-gradient-to-b from-soft-lavender via-surface to-soft-lavender flex flex-col justify-between px-page-margin py-section">
      <header className="flex flex-col items-center text-center gap-gutter-xs pt-gutter-md">
        <h1 className="font-display text-display-lg-mobile text-primary text-balance">
          Shari Tallon Music
        </h1>
        <p className="font-body text-body-md text-on-surface-variant">
          Choose your listening world
        </p>
      </header>

      {/* Dual-Experience Toggle */}
      <section
        aria-label="Switch experience"
        className="flex items-center justify-between gap-gutter-sm bg-surface-container rounded-full p-gutter-xs shadow-sm mt-gutter-lg"
      >
        <button
          type="button"
          onClick={() => onNavigate('/music')}
          className="flex-1 text-center py-gutter-sm px-gutter-md rounded-full bg-primary text-on-primary font-label text-label-md cursor-pointer hover:opacity-95"
        >
          Original &amp; Relaxing
        </button>
        <button
          type="button"
          onClick={() => onNavigate('/kids')}
          className="flex-1 text-center py-gutter-sm px-gutter-md rounded-full text-on-surface-variant font-label text-label-md hover:text-primary cursor-pointer"
        >
          Kids &amp; Activities
        </button>
      </section>

      <section className="flex flex-col gap-gutter-lg my-auto py-gutter-lg">
        {/* Original & Relaxing Card */}
        <button
          type="button"
          onClick={() => onNavigate('/music')}
          className="rounded-xl bg-gradient-to-br from-soft-lavender to-surface-container p-gutter-xl shadow-sm flex items-center justify-between gap-gutter-md hover:opacity-95 active:scale-[0.98] transition-transform duration-state-change ease-state-change text-left cursor-pointer"
        >
          <div className="flex flex-col gap-gutter-xs">
            <span className="font-label text-label-sm text-primary uppercase tracking-wider">
              Original Music
            </span>
            <h2 className="font-headline text-headline-md text-on-soft-lavender">
              Relaxing Piano &amp; Flute
            </h2>
            <p className="font-body text-body-sm text-on-surface-variant">
              24/7 radio, albums &amp; calm tracks
            </p>
          </div>
          <div className="w-20 h-20 rounded-lg bg-surface-container overflow-hidden shrink-0 shadow-sm">
            <img
              src={ARTIST_IMAGES.livePerformance}
              alt="Shari Tallon performing piano"
              className="w-full h-full object-cover object-top"
            />
          </div>
        </button>

        {/* Kids Music & Activities Card */}
        <button
          type="button"
          onClick={() => onNavigate('/kids')}
          className="rounded-xl bg-gradient-to-br from-kids-yellow via-kids-pink to-kids-mint p-gutter-xl shadow-sm flex items-center justify-between gap-gutter-md hover:opacity-95 active:scale-[0.98] transition-transform duration-state-change ease-state-change text-left cursor-pointer"
        >
          <div className="flex flex-col gap-gutter-xs">
            <span className="font-label text-label-sm text-on-kids-pink uppercase tracking-wider">
              Ages 1 to 8
            </span>
            <h2 className="font-title text-title-lg text-on-kids-yellow">
              Kids&apos; Music &amp; Fun!
            </h2>
            <p className="font-body text-body-sm text-on-kids-mint">
              Sing-alongs, videos &amp; rhythm games
            </p>
          </div>
          <div className="w-20 h-20 rounded-lg bg-surface-container overflow-hidden shrink-0 shadow-sm">
            <img
              src={KIDS_IMAGES.rhythmBand}
              alt="Kids music and rhythm play"
              className="w-full h-full object-cover"
            />
          </div>
        </button>
      </section>

      <footer className="grid grid-cols-2 gap-gutter-md pb-gutter-md">
        <button
          type="button"
          onClick={() => onNavigate('/music')}
          className="inline-flex items-center justify-center min-h-[48px] px-gutter-lg rounded-full bg-soft-lavender text-on-soft-lavender shadow-sm cursor-pointer hover:opacity-95"
        >
          <span className="font-label text-label-lg">Original Music</span>
        </button>
        <button
          type="button"
          onClick={() => onNavigate('/kids')}
          className="inline-flex items-center justify-center min-h-[48px] px-gutter-lg rounded-full bg-primary text-on-primary shadow-sm cursor-pointer hover:opacity-95"
        >
          <span className="font-label text-label-lg">Kids &amp; Play</span>
        </button>
      </footer>
    </main>
  )
}
