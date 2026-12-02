import React, { useState } from 'react'
import type { NavigateFn } from '../../types'
import { MaterialIcon } from '../../components/ui/MaterialIcon'

interface TapRhythmGamePageProps {
  onNavigate: NavigateFn
}

const PADS = [
  { id: 'boom', label: 'Boom', icon: 'music_note', bg: 'bg-kids-mint', text: 'text-on-kids-mint' },
  { id: 'clap', label: 'Clap', icon: 'star', bg: 'bg-kids-yellow', text: 'text-on-kids-yellow' },
  { id: 'ting', label: 'Ting', icon: 'graphic_eq', bg: 'bg-kids-lavender', text: 'text-on-kids-lavender' },
]

export const TapRhythmGamePage: React.FC<TapRhythmGamePageProps> = ({
  onNavigate,
}) => {
  const [score, setScore] = useState(120)
  const [targetIdx, setTargetIdx] = useState(1)
  const [beatStep, setBeatStep] = useState(0)

  const handlePadTap = (idx: number) => {
    if (idx === targetIdx) {
      setScore((prev) => prev + 10)
      setTargetIdx((prev) => (prev + 1) % PADS.length)
    }
    setBeatStep((prev) => (prev + 1) % 4)
  }

  return (
    <main className="min-h-[100dvh] w-full max-w-[430px] sm:max-w-[480px] overflow-x-hidden mx-auto bg-gradient-to-b from-kids-pink via-surface to-kids-lavender flex flex-col justify-between px-page-margin py-section">
      <header className="flex items-center justify-between">
        <button
          type="button"
          onClick={() => onNavigate('/kids/activities')}
          aria-label="Back"
          className="w-11 h-11 rounded-full bg-surface-container shadow-sm flex items-center justify-center text-on-surface cursor-pointer"
        >
          <MaterialIcon name="arrow_back" className="text-[22px]" />
        </button>
        <h1 className="font-title text-title-md text-on-kids-pink">
          Tap the Rhythm
        </h1>
        <div className="px-gutter-md py-gutter-xs rounded-full bg-surface-container shadow-sm flex items-center gap-gutter-xs">
          <MaterialIcon name="star" className="text-[18px] text-primary" filled />
          <span className="font-label text-label-md tabular-nums">{score}</span>
        </div>
      </header>

      <section className="flex flex-col items-center gap-section my-auto">
        {/* Beat Cue Banner */}
        <div className="rounded-xl bg-surface-container p-gutter-xl shadow-sm w-full text-center flex flex-col items-center gap-gutter-sm">
          <span className="font-label text-label-sm text-primary uppercase tracking-wider">
            Listen &amp; Tap
          </span>
          <p className="font-title text-title-lg text-on-surface">
            Tap the glowing drum!
          </p>
          <div className="flex items-center gap-gutter-sm pt-gutter-xs">
            {[0, 1, 2, 3].map((dot) => (
              <span
                key={dot}
                className={`w-4 h-4 rounded-full transition-colors ${
                  dot === beatStep
                    ? 'bg-primary'
                    : dot === 1
                      ? 'bg-kids-yellow'
                      : dot === 2
                        ? 'bg-kids-mint'
                        : 'bg-outline-variant'
                }`}
              />
            ))}
          </div>
        </div>

        {/* Large Touch Rhythm Pads */}
        <div className="grid grid-cols-3 gap-gutter-md w-full">
          {PADS.map((pad, idx) => {
            const isTarget = idx === targetIdx
            return (
              <button
                key={pad.id}
                type="button"
                onClick={() => handlePadTap(idx)}
                className={`aspect-square rounded-xl ${pad.bg} ${pad.text} shadow-md flex flex-col items-center justify-center gap-gutter-xs active:scale-95 transition-transform duration-state-change cursor-pointer ${
                  isTarget ? 'ring-4 ring-primary' : ''
                }`}
              >
                <MaterialIcon name={pad.icon} className="text-[36px]" />
                <span className="font-title text-title-sm">{pad.label}</span>
              </button>
            )
          })}
        </div>
      </section>

      <footer className="flex justify-center">
        <button
          type="button"
          onClick={() => {
            setBeatStep(0)
            setTargetIdx(0)
          }}
          className="inline-flex items-center justify-center gap-gutter-sm min-h-[48px] px-section rounded-full bg-primary text-on-primary shadow-sm cursor-pointer hover:opacity-95"
        >
          <MaterialIcon name="replay" className="text-[20px]" />
          <span className="font-label text-label-lg">Replay Beat</span>
        </button>
      </footer>
    </main>
  )
}
