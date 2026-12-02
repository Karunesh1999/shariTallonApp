import React, { useState } from 'react'
import type { NavigateFn } from '../../types'
import { MaterialIcon } from '../../components/ui/MaterialIcon'

interface DanceMovementPageProps {
  onNavigate: NavigateFn
}

export const DanceMovementPage: React.FC<DanceMovementPageProps> = ({
  onNavigate,
}) => {
  const [activeGame, setActiveGame] = useState<string | null>(null)

  return (
    <div className="min-h-[100dvh] w-full max-w-[430px] sm:max-w-[480px] overflow-x-hidden mx-auto bg-gradient-to-b from-kids-mint via-surface to-surface flex flex-col relative pb-24">
      <header className="flex items-center justify-between px-page-margin pt-gutter-lg pb-gutter-md">
        <button
          type="button"
          onClick={() => onNavigate('/kids/activities')}
          aria-label="Back"
          className="w-10 h-10 rounded-full bg-surface-container shadow-sm flex items-center justify-center text-on-surface cursor-pointer"
        >
          <MaterialIcon name="arrow_back" className="text-[22px]" />
        </button>
        <h1 className="font-title text-title-md text-on-kids-mint">
          Dance &amp; Movement
        </h1>
        <span className="w-10 h-10" />
      </header>

      <main className="flex flex-col gap-gutter-lg px-page-margin">
        {/* Featured Movement Prompt */}
        <section className="rounded-xl bg-kids-yellow p-gutter-xl shadow-sm flex flex-col items-center text-center gap-gutter-md">
          <div className="w-16 h-16 rounded-full bg-surface-container text-on-kids-yellow flex items-center justify-center">
            <MaterialIcon name="directions_run" className="text-[34px]" />
          </div>
          <div className="flex flex-col gap-gutter-xs">
            <h2 className="font-title text-title-lg text-on-kids-yellow">
              Freeze Dance Party
            </h2>
            <p className="font-body text-body-md text-on-kids-yellow">
              Dance when the piano plays, freeze like a statue when it stops!
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('/kids/sing-along')}
            className="inline-flex items-center justify-center gap-gutter-sm min-h-[48px] px-section rounded-full bg-primary text-on-primary shadow-sm cursor-pointer hover:opacity-95"
          >
            <MaterialIcon name="play_arrow" className="text-[20px]" filled />
            <span className="font-label text-label-lg">Start Dancing</span>
          </button>
        </section>

        {/* Movement Cards */}
        <section className="flex flex-col gap-gutter-md">
          <h2 className="font-title text-title-md text-on-surface">
            More Movement Games
          </h2>
          <div className="flex flex-col gap-gutter-sm">
            <button
              type="button"
              onClick={() =>
                setActiveGame(activeGame === 'scarf' ? null : 'scarf')
              }
              className="rounded-xl bg-surface-container p-gutter-lg shadow-sm flex items-center justify-between text-left cursor-pointer"
            >
              <div className="flex items-center gap-gutter-md">
                <div className="w-12 h-12 rounded-lg bg-kids-pink text-on-kids-pink flex items-center justify-center">
                  <MaterialIcon name="air" className="text-[24px]" />
                </div>
                <div>
                  <h3 className="font-title text-title-sm text-on-surface">
                    Scarf Floating
                  </h3>
                  <p className="font-body text-body-sm text-on-surface-variant">
                    Slow flute tempo · 3 min
                  </p>
                </div>
              </div>
              <MaterialIcon
                name={activeGame === 'scarf' ? 'pause_circle' : 'play_circle'}
                className="text-[28px] text-primary"
                filled
              />
            </button>

            <button
              type="button"
              onClick={() =>
                setActiveGame(activeGame === 'tiptoe' ? null : 'tiptoe')
              }
              className="rounded-xl bg-surface-container p-gutter-lg shadow-sm flex items-center justify-between text-left cursor-pointer"
            >
              <div className="flex items-center gap-gutter-md">
                <div className="w-12 h-12 rounded-lg bg-kids-lavender text-on-kids-lavender flex items-center justify-center">
                  <MaterialIcon name="accessibility_new" className="text-[24px]" />
                </div>
                <div>
                  <h3 className="font-title text-title-sm text-on-surface">
                    Tip-Toe &amp; Stomp
                  </h3>
                  <p className="font-body text-body-sm text-on-surface-variant">
                    Loud vs soft dynamics · 4 min
                  </p>
                </div>
              </div>
              <MaterialIcon
                name={activeGame === 'tiptoe' ? 'pause_circle' : 'play_circle'}
                className="text-[28px] text-primary"
                filled
              />
            </button>
          </div>
        </section>
      </main>
    </div>
  )
}
