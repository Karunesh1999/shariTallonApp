import React from 'react'
import type { NavigateFn } from '../../types'
import { AGE_GROUPS } from '../../data/kidsData'
import { useAppState } from '../../context/useAppState'
import { MaterialIcon } from '../../components/ui/MaterialIcon'

interface AgeSelectionPageProps {
  onNavigate: NavigateFn
}

export const AgeSelectionPage: React.FC<AgeSelectionPageProps> = ({
  onNavigate,
}) => {
  const { ageGroup, setAgeGroup } = useAppState()

  return (
    <main className="min-h-[100dvh] w-full max-w-[430px] sm:max-w-[480px] overflow-x-hidden mx-auto bg-gradient-to-b from-kids-yellow via-surface to-kids-mint flex flex-col justify-between px-page-margin py-section">
      <header className="flex items-center justify-between">
        <button
          type="button"
          onClick={() => onNavigate('/kids')}
          aria-label="Back"
          className="w-10 h-10 rounded-full bg-surface-container shadow-sm flex items-center justify-center text-on-surface cursor-pointer"
        >
          <MaterialIcon name="arrow_back" className="text-[22px]" />
        </button>
        <span className="font-label text-label-md text-on-kids-yellow">
          Age Group
        </span>
        <span className="w-10 h-10" />
      </header>

      <section className="flex flex-col gap-gutter-lg my-auto">
        <div className="text-center flex flex-col gap-gutter-xs">
          <h1 className="font-title text-title-lg text-on-surface">
            Who is listening today?
          </h1>
          <p className="font-body text-body-md text-on-surface-variant">
            We tailor songs, games, and tempo to each stage.
          </p>
        </div>

        <div className="flex flex-col gap-gutter-md">
          {AGE_GROUPS.map((group) => {
            const active = group.id === ageGroup
            return (
              <button
                key={group.id}
                type="button"
                onClick={() => setAgeGroup(group.id)}
                className={`rounded-xl bg-surface-container p-gutter-xl shadow-sm flex items-center justify-between text-left cursor-pointer transition-all ${
                  active ? 'border-2 border-primary' : 'border border-outline-variant/40'
                }`}
              >
                <div className="flex items-center gap-gutter-md">
                  <div
                    className={`w-14 h-14 rounded-full ${group.bgClass} ${group.textClass} flex items-center justify-center`}
                  >
                    <MaterialIcon name={group.icon} className="text-[28px]" />
                  </div>
                  <div className="flex flex-col">
                    <span className="font-title text-title-md text-on-surface">
                      {group.label}
                    </span>
                    <span className="font-body text-body-sm text-on-surface-variant">
                      {group.subtitle}
                    </span>
                  </div>
                </div>
                {active ? (
                  <MaterialIcon
                    name="check_circle"
                    className="text-[24px] text-primary"
                    filled
                  />
                ) : (
                  <MaterialIcon
                    name="chevron_right"
                    className="text-[22px] text-on-surface-variant"
                  />
                )}
              </button>
            )
          })}
        </div>
      </section>

      <footer>
        <button
          type="button"
          onClick={() => onNavigate('/kids')}
          className="w-full inline-flex items-center justify-center min-h-[48px] rounded-full bg-primary text-on-primary shadow-sm cursor-pointer hover:opacity-95"
        >
          <span className="font-label text-label-lg">Continue to Kids Home</span>
        </button>
      </footer>
    </main>
  )
}
