import React from 'react'
import type { NavigateFn } from '../../types'
import { KIDS_IMAGES } from '../../data/kidsData'
import { MaterialIcon } from '../../components/ui/MaterialIcon'

interface MusicStoriesPageProps {
  onNavigate: NavigateFn
}

export const MusicStoriesPage: React.FC<MusicStoriesPageProps> = ({
  onNavigate,
}) => {
  return (
    <div className="min-h-[100dvh] w-full max-w-[430px] sm:max-w-[480px] overflow-x-hidden mx-auto bg-gradient-to-b from-kids-lavender via-surface to-surface flex flex-col relative pb-24">
      <header className="flex items-center justify-between px-page-margin pt-gutter-lg pb-gutter-md">
        <button
          type="button"
          onClick={() => onNavigate('/kids')}
          aria-label="Back"
          className="w-10 h-10 rounded-full bg-surface-container shadow-sm flex items-center justify-center text-on-surface cursor-pointer"
        >
          <MaterialIcon name="arrow_back" className="text-[22px]" />
        </button>
        <h1 className="font-title text-title-md text-on-kids-lavender">
          Learning &amp; Stories
        </h1>
        <span className="w-10 h-10" />
      </header>

      <main className="flex flex-col gap-section px-page-margin">
        {/* Featured Audio Story */}
        <section className="rounded-xl bg-surface-container p-gutter-xl shadow-sm flex flex-col gap-gutter-md">
          <div className="w-full h-40 rounded-lg bg-gradient-to-br from-kids-pink to-kids-lavender overflow-hidden">
            <img
              src={KIDS_IMAGES.fluteStory}
              alt="Shari Tallon playing silver flute"
              className="w-full h-full object-cover object-top"
            />
          </div>
          <div className="flex flex-col gap-gutter-xs">
            <h2 className="font-title text-title-lg text-on-surface">
              The Little Silver Flute
            </h2>
            <p className="font-body text-body-md text-on-surface-variant">
              Narrated by Shari Tallon · 6 min
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('/kids/sing-along')}
            className="w-full inline-flex items-center justify-center gap-gutter-sm min-h-[48px] rounded-full bg-primary text-on-primary shadow-sm cursor-pointer hover:opacity-95"
          >
            <MaterialIcon name="headphones" className="text-[20px]" filled />
            <span className="font-label text-label-lg">Listen to Story</span>
          </button>
        </section>

        {/* Mini Instrument Lessons */}
        <section className="flex flex-col gap-gutter-md">
          <h2 className="font-title text-title-md text-on-surface">
            Meet the Instruments
          </h2>
          <div className="grid grid-cols-2 gap-gutter-md">
            <div className="rounded-xl bg-kids-mint p-gutter-lg flex flex-col gap-gutter-xs">
              <MaterialIcon name="piano" className="text-[28px] text-on-kids-mint" />
              <span className="font-title text-title-sm text-on-kids-mint">
                Piano Keys
              </span>
              <span className="font-body text-body-sm text-on-kids-mint">
                High &amp; low notes
              </span>
            </div>
            <div className="rounded-xl bg-kids-yellow p-gutter-lg flex flex-col gap-gutter-xs">
              <MaterialIcon name="music_note" className="text-[28px] text-on-kids-yellow" />
              <span className="font-title text-title-sm text-on-kids-yellow">
                Flute Breath
              </span>
              <span className="font-body text-body-sm text-on-kids-yellow">
                Wind &amp; melody
              </span>
            </div>
          </div>
        </section>
      </main>
    </div>
  )
}
