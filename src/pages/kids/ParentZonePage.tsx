import React from 'react'
import type { NavigateFn } from '../../types'
import { AGE_GROUPS } from '../../data/kidsData'
import { useAppState } from '../../context/useAppState'
import { MaterialIcon } from '../../components/ui/MaterialIcon'
import { KidsBottomNav } from '../../components/layout/KidsBottomNav'

interface ParentZonePageProps {
  onNavigate: NavigateFn
}

export const ParentZonePage: React.FC<ParentZonePageProps> = ({
  onNavigate,
}) => {
  const { ageGroup, sleepTimerMin, setSleepTimerMin } = useAppState()
  const currentAge = AGE_GROUPS.find((a) => a.id === ageGroup) ?? AGE_GROUPS[0]

  const cycleSleepTimer = () => {
    const options = [15, 30, 45]
    const next = options[(options.indexOf(sleepTimerMin ?? 30) + 1) % options.length]
    setSleepTimerMin(next)
  }

  return (
    <div className="min-h-[100dvh] w-full max-w-[430px] sm:max-w-[480px] overflow-x-hidden mx-auto bg-surface flex flex-col relative pb-36">
      <header className="flex items-center justify-between px-page-margin pt-gutter-lg pb-gutter-md">
        <button
          type="button"
          onClick={() => onNavigate('/kids')}
          aria-label="Back"
          className="w-10 h-10 rounded-full flex items-center justify-center text-on-surface hover:bg-surface-container-low cursor-pointer"
        >
          <MaterialIcon name="arrow_back" className="text-[22px]" />
        </button>
        <h1 className="font-headline text-headline-md text-on-surface">
          Parent Zone
        </h1>
        <span className="w-10 h-10" />
      </header>

      <main className="flex flex-col gap-section px-page-margin">
        {/* Safety & Listening Summary */}
        <section className="rounded-xl bg-soft-lavender p-gutter-xl shadow-sm flex items-center justify-between gap-gutter-md">
          <div className="flex flex-col gap-gutter-xs">
            <span className="font-label text-label-sm text-primary uppercase tracking-wider">
              Safe Mode Active
            </span>
            <h2 className="font-headline text-headline-md text-on-soft-lavender">
              Ad-Free &amp; Kid-Safe
            </h2>
            <p className="font-body text-body-sm text-on-surface-variant">
              No external links or purchases in Kids mode.
            </p>
          </div>
          <div className="w-12 h-12 rounded-full bg-surface-container text-primary flex items-center justify-center shrink-0">
            <MaterialIcon name="verified_user" className="text-[24px]" />
          </div>
        </section>

        {/* Controls */}
        <section className="flex flex-col gap-gutter-sm">
          <h2 className="font-headline text-headline-md text-on-surface">
            Family Controls
          </h2>

          <button
            type="button"
            onClick={cycleSleepTimer}
            className="rounded-xl bg-surface-container p-gutter-lg shadow-sm flex items-center justify-between text-left cursor-pointer"
          >
            <div className="flex flex-col">
              <span className="font-body text-body-lg text-on-surface">
                Bedtime Sleep Timer
              </span>
              <span className="font-body text-body-sm text-on-surface-variant">
                Fade out audio after {sleepTimerMin ?? 30} minutes
              </span>
            </div>
            <span className="px-gutter-md py-gutter-xs rounded-full bg-primary text-on-primary font-label text-label-md">
              {sleepTimerMin ?? 30} min
            </span>
          </button>

          <button
            type="button"
            onClick={() => onNavigate('/kids/age')}
            className="rounded-xl bg-surface-container p-gutter-lg shadow-sm flex items-center justify-between text-left cursor-pointer"
          >
            <div className="flex flex-col">
              <span className="font-body text-body-lg text-on-surface">
                Active Age Filter
              </span>
              <span className="font-body text-body-sm text-on-surface-variant">
                {currentAge.label}
              </span>
            </div>
            <MaterialIcon
              name="chevron_right"
              className="text-[22px] text-on-surface-variant"
            />
          </button>

          <button
            type="button"
            onClick={() => onNavigate('/lessons')}
            className="rounded-xl bg-surface-container p-gutter-lg shadow-sm flex items-center justify-between text-left cursor-pointer"
          >
            <div className="flex flex-col">
              <span className="font-body text-body-lg text-on-surface">
                Enroll in Music Lessons
              </span>
              <span className="font-body text-body-sm text-on-surface-variant">
                Early childhood &amp; piano
              </span>
            </div>
            <MaterialIcon
              name="chevron_right"
              className="text-[22px] text-on-surface-variant"
            />
          </button>
        </section>

        <button
          type="button"
          onClick={() => onNavigate('/music')}
          className="w-full inline-flex items-center justify-center min-h-[48px] rounded-full bg-primary text-on-primary shadow-sm cursor-pointer hover:opacity-95"
        >
          <span className="font-label text-label-lg">
            Switch to Original Music
          </span>
        </button>
      </main>

      <KidsBottomNav currentRoute="/kids/parents" onNavigate={onNavigate} />
    </div>
  )
}
