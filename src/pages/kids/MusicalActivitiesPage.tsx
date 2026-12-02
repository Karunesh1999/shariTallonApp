import React from 'react'
import type { NavigateFn } from '../../types'
import { MaterialIcon } from '../../components/ui/MaterialIcon'
import { KidsBottomNav } from '../../components/layout/KidsBottomNav'

interface MusicalActivitiesPageProps {
  onNavigate: NavigateFn
}

const ACTIVITIES = [
  {
    route: '/kids/rhythm' as const,
    title: 'Tap the Rhythm',
    subtitle: 'Follow the beat pads',
    icon: 'graphic_eq',
    bgClass: 'bg-kids-pink',
    textClass: 'text-on-kids-pink',
  },
  {
    route: '/kids/animals' as const,
    title: 'Animal Sound Quiz',
    subtitle: 'Match the sound to the animal',
    icon: 'pets',
    bgClass: 'bg-kids-yellow',
    textClass: 'text-on-kids-yellow',
  },
  {
    route: '/kids/dance' as const,
    title: 'Dance & Movement',
    subtitle: 'Freeze dance & scarves',
    icon: 'directions_run',
    bgClass: 'bg-kids-mint',
    textClass: 'text-on-kids-mint',
  },
  {
    route: '/kids/stories' as const,
    title: 'Music Learning & Stories',
    subtitle: 'Instrument tales & notes',
    icon: 'menu_book',
    bgClass: 'bg-kids-lavender',
    textClass: 'text-on-kids-lavender',
  },
]

export const MusicalActivitiesPage: React.FC<MusicalActivitiesPageProps> = ({
  onNavigate,
}) => {
  return (
    <div className="min-h-[100dvh] w-full max-w-[430px] sm:max-w-[480px] overflow-x-hidden mx-auto bg-gradient-to-b from-kids-lavender via-surface to-surface flex flex-col relative pb-36">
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
          Musical Activities
        </h1>
        <span className="w-10 h-10" />
      </header>

      <main className="flex flex-col gap-gutter-lg px-page-margin">
        <p className="font-body text-body-md text-on-surface-variant text-center">
          Pick a playful activity to practice rhythm, listening, and movement!
        </p>

        <section className="grid grid-cols-1 gap-gutter-md">
          {ACTIVITIES.map((act) => (
            <button
              key={act.route}
              type="button"
              onClick={() => onNavigate(act.route)}
              className={`rounded-xl ${act.bgClass} p-gutter-xl shadow-sm flex items-center justify-between text-left cursor-pointer hover:opacity-95`}
            >
              <div className="flex items-center gap-gutter-lg">
                <div
                  className={`w-16 h-16 rounded-full bg-surface-container flex items-center justify-center ${act.textClass}`}
                >
                  <MaterialIcon name={act.icon} className="text-[32px]" />
                </div>
                <div className="flex flex-col">
                  <h2 className={`font-title text-title-md ${act.textClass}`}>
                    {act.title}
                  </h2>
                  <span className={`font-body text-body-sm ${act.textClass}`}>
                    {act.subtitle}
                  </span>
                </div>
              </div>
              <MaterialIcon name="play_circle" className={`text-[24px] ${act.textClass}`} />
            </button>
          ))}
        </section>
      </main>

      <KidsBottomNav currentRoute="/kids/activities" onNavigate={onNavigate} />
    </div>
  )
}
