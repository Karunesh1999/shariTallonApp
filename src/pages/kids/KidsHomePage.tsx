import React from 'react'
import type { NavigateFn } from '../../types'
import { AGE_GROUPS, KIDS_IMAGES } from '../../data/kidsData'
import { useAppState } from '../../context/useAppState'
import { MaterialIcon } from '../../components/ui/MaterialIcon'
import { KidsBottomNav } from '../../components/layout/KidsBottomNav'

interface KidsHomePageProps {
  onNavigate: NavigateFn
}

export const KidsHomePage: React.FC<KidsHomePageProps> = ({ onNavigate }) => {
  const { ageGroup, setAgeGroup } = useAppState()
  const activeAgeObj = AGE_GROUPS.find((a) => a.id === ageGroup) ?? AGE_GROUPS[0]

  return (
    <div className="min-h-[100dvh] w-full max-w-[430px] sm:max-w-[480px] overflow-x-hidden mx-auto bg-gradient-to-b from-kids-mint via-surface to-surface flex flex-col relative pb-36">
      {/* Kids Top Header */}
      <header className="flex items-center justify-between px-page-margin pt-gutter-lg pb-gutter-md">
        <button
          type="button"
          onClick={() => onNavigate('/kids/age')}
          className="inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-xs rounded-full bg-surface-container shadow-sm cursor-pointer"
        >
          <MaterialIcon name="child_care" className="text-[18px] text-primary" />
          <span className="font-label text-label-md text-on-surface">
            {activeAgeObj.shortLabel}
          </span>
        </button>
        <h1 className="font-title text-title-md text-on-kids-mint">Kids &amp; Play</h1>
        <button
          type="button"
          onClick={() => onNavigate('/kids/parents')}
          aria-label="Parent Zone"
          className="w-10 h-10 rounded-full bg-surface-container shadow-sm flex items-center justify-center text-primary cursor-pointer"
        >
          <MaterialIcon name="settings" className="text-[20px]" />
        </button>
      </header>

      <main className="flex flex-col gap-section px-page-margin">
        {/* Experience Switcher */}
        <section
          aria-label="Switch experience"
          className="flex items-center justify-between gap-gutter-sm bg-surface-container rounded-full p-gutter-xs shadow-sm"
        >
          <button
            type="button"
            onClick={() => onNavigate('/music')}
            className="flex-1 text-center py-gutter-sm px-gutter-md rounded-full text-on-surface-variant font-label text-label-md hover:text-on-surface cursor-pointer"
          >
            Original &amp; Relaxing
          </button>
          <span className="flex-1 text-center py-gutter-sm px-gutter-md rounded-full bg-primary text-on-primary font-label text-label-md">
            Kids &amp; Activities
          </span>
        </section>

        {/* Age Selection Chips */}
        <div className="flex items-center gap-gutter-sm overflow-x-auto pb-gutter-xs no-scrollbar">
          {AGE_GROUPS.map((group) => {
            const active = group.id === ageGroup
            return (
              <button
                key={group.id}
                type="button"
                onClick={() => setAgeGroup(group.id)}
                className={`px-gutter-lg py-gutter-sm rounded-full font-label text-label-md shrink-0 cursor-pointer transition-colors ${
                  active
                    ? 'bg-primary text-on-primary'
                    : 'bg-surface-container text-on-surface shadow-sm'
                }`}
              >
                {group.label}
              </button>
            )
          })}
        </div>

        {/* Interactive Videos */}
        <section className="flex flex-col gap-gutter-md">
          <div className="flex items-center justify-between">
            <div className="flex flex-col">
              <h2 className="font-title text-title-lg text-on-surface">
                Interactive Videos
              </h2>
              <p className="font-body text-body-sm text-on-surface-variant">
                Music play, songs &amp; animation
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('/kids/videos')}
              aria-label="See all videos"
              className="text-primary cursor-pointer"
            >
              <MaterialIcon name="chevron_right" className="text-[24px]" />
            </button>
          </div>

          <div className="flex gap-gutter-md overflow-x-auto pb-gutter-xs -mx-page-margin px-page-margin no-scrollbar">
            <button
              type="button"
              onClick={() => onNavigate('/kids/videos')}
              className="w-44 shrink-0 rounded-xl bg-surface-container p-gutter-sm shadow-sm flex flex-col gap-gutter-xs text-left cursor-pointer"
            >
              <div className="w-full h-24 rounded-lg bg-kids-lavender overflow-hidden relative flex items-center justify-center">
                <img
                  src={KIDS_IMAGES.rhythmBand}
                  alt="Music and Videos"
                  className="w-full h-full object-cover"
                />
                <span className="absolute w-10 h-10 rounded-full bg-surface-container/90 text-primary flex items-center justify-center shadow-sm">
                  <MaterialIcon name="play_arrow" className="text-[24px]" filled />
                </span>
              </div>
              <span className="font-title text-title-sm text-on-surface px-gutter-xs">
                Music &amp; Videos
              </span>
              <span className="font-body text-body-sm text-on-surface-variant px-gutter-xs">
                Shari Tallon
              </span>
            </button>

            <button
              type="button"
              onClick={() => onNavigate('/kids/sing-along')}
              className="w-44 shrink-0 rounded-xl bg-surface-container p-gutter-sm shadow-sm flex flex-col gap-gutter-xs text-left cursor-pointer"
            >
              <div className="w-full h-24 rounded-lg bg-kids-yellow overflow-hidden relative flex items-center justify-center">
                <img
                  src={KIDS_IMAGES.preschool}
                  alt="Sing Along Fun"
                  className="w-full h-full object-cover"
                />
                <span className="absolute w-10 h-10 rounded-full bg-surface-container/90 text-primary flex items-center justify-center shadow-sm">
                  <MaterialIcon name="play_arrow" className="text-[24px]" filled />
                </span>
              </div>
              <span className="font-title text-title-sm text-on-surface px-gutter-xs">
                Sing Along Fun
              </span>
              <span className="font-body text-body-sm text-on-surface-variant px-gutter-xs">
                Lyrics &amp; Dance
              </span>
            </button>
          </div>
        </section>

        {/* Musical Activities Grid */}
        <section className="flex flex-col gap-gutter-md">
          <div className="flex items-center justify-between">
            <div className="flex flex-col">
              <h2 className="font-title text-title-lg text-on-surface">
                Musical Activities
              </h2>
              <p className="font-body text-body-sm text-on-surface-variant">
                Games to play &amp; explore
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('/kids/activities')}
              aria-label="See all activities"
              className="text-primary cursor-pointer"
            >
              <MaterialIcon name="chevron_right" className="text-[24px]" />
            </button>
          </div>

          <div className="grid grid-cols-2 gap-gutter-md">
            <button
              type="button"
              onClick={() => onNavigate('/kids/rhythm')}
              className="rounded-xl bg-kids-pink p-gutter-lg shadow-sm flex flex-col items-center text-center gap-gutter-sm cursor-pointer hover:opacity-95"
            >
              <div className="w-14 h-14 rounded-full bg-surface-container flex items-center justify-center text-on-kids-pink">
                <MaterialIcon name="graphic_eq" className="text-[30px]" />
              </div>
              <span className="font-title text-title-sm text-on-kids-pink">
                Tap the Rhythm
              </span>
            </button>

            <button
              type="button"
              onClick={() => onNavigate('/kids/animals')}
              className="rounded-xl bg-kids-yellow p-gutter-lg shadow-sm flex flex-col items-center text-center gap-gutter-sm cursor-pointer hover:opacity-95"
            >
              <div className="w-14 h-14 rounded-full bg-surface-container flex items-center justify-center text-on-kids-yellow">
                <MaterialIcon name="pets" className="text-[30px]" />
              </div>
              <span className="font-title text-title-sm text-on-kids-yellow">
                Animal Sound Quiz
              </span>
            </button>

            <button
              type="button"
              onClick={() => onNavigate('/kids/dance')}
              className="rounded-xl bg-kids-mint p-gutter-lg shadow-sm flex flex-col items-center text-center gap-gutter-sm cursor-pointer hover:opacity-95"
            >
              <div className="w-14 h-14 rounded-full bg-surface-container flex items-center justify-center text-on-kids-mint">
                <MaterialIcon name="directions_run" className="text-[30px]" />
              </div>
              <span className="font-title text-title-sm text-on-kids-mint">
                Dance &amp; Move
              </span>
            </button>

            <button
              type="button"
              onClick={() => onNavigate('/kids/stories')}
              className="rounded-xl bg-kids-lavender p-gutter-lg shadow-sm flex flex-col items-center text-center gap-gutter-sm cursor-pointer hover:opacity-95"
            >
              <div className="w-14 h-14 rounded-full bg-surface-container flex items-center justify-center text-on-kids-lavender">
                <MaterialIcon name="menu_book" className="text-[30px]" />
              </div>
              <span className="font-title text-title-sm text-on-kids-lavender">
                Music Stories
              </span>
            </button>
          </div>
        </section>
      </main>

      <KidsBottomNav currentRoute="/kids" onNavigate={onNavigate} />
    </div>
  )
}
