import React from 'react'
import type { NavigateFn } from '../../types'
import { MaterialIcon } from '../../components/ui/MaterialIcon'
import { MusicBottomNav } from '../../components/layout/MusicBottomNav'

interface ProfileSettingsPageProps {
  onNavigate: NavigateFn
}

const SETTINGS_LINKS = [
  { route: '/choose' as const, icon: 'swap_horiz', label: 'Switch Experience' },
  { route: '/kids/educators' as const, icon: 'menu_book', label: 'Parents & Educators' },
  { route: '/concerts' as const, icon: 'event', label: 'Concerts & Events' },
  { route: '/lessons' as const, icon: 'school', label: 'Music Lessons' },
  { route: '/book' as const, icon: 'mail', label: 'Book Shari / Contact' },
]

export const ProfileSettingsPage: React.FC<ProfileSettingsPageProps> = ({
  onNavigate,
}) => {
  return (
    <div className="min-h-[100dvh] w-full max-w-[430px] sm:max-w-[480px] overflow-x-hidden mx-auto bg-surface flex flex-col relative pb-36">
      <header className="flex items-center justify-between px-page-margin pt-gutter-lg pb-gutter-md">
        <h1 className="font-headline text-headline-lg text-on-surface">Profile</h1>
        <button
          type="button"
          onClick={() => onNavigate('/artist')}
          className="font-label text-label-md text-primary cursor-pointer hover:underline"
        >
          About Shari
        </button>
      </header>

      <main className="flex flex-col gap-section px-page-margin">
        {/* User Identity Card */}
        <section className="rounded-xl bg-surface-container p-gutter-xl shadow-sm flex items-center gap-gutter-lg">
          <div className="w-16 h-16 rounded-full bg-soft-lavender text-primary flex items-center justify-center shrink-0">
            <MaterialIcon name="person" className="text-[32px]" />
          </div>
          <div className="flex flex-col">
            <h2 className="font-headline text-headline-md text-on-surface">
              Family Listener
            </h2>
            <p className="font-body text-body-sm text-on-surface-variant">
              Original Music &amp; Kids Mode
            </p>
          </div>
        </section>

        {/* Settings List */}
        <section className="flex flex-col gap-gutter-sm">
          {SETTINGS_LINKS.map((item) => (
            <button
              key={item.route}
              type="button"
              onClick={() => onNavigate(item.route)}
              className="rounded-xl bg-surface-container p-gutter-lg shadow-sm flex items-center justify-between text-left cursor-pointer hover:opacity-95"
            >
              <div className="flex items-center gap-gutter-md">
                <MaterialIcon name={item.icon} className="text-[22px] text-primary" />
                <span className="font-body text-body-lg text-on-surface">
                  {item.label}
                </span>
              </div>
              <MaterialIcon
                name="chevron_right"
                className="text-[20px] text-on-surface-variant"
              />
            </button>
          ))}
        </section>
      </main>

      <MusicBottomNav currentRoute="/profile" onNavigate={onNavigate} showMiniPlayer={false} />
    </div>
  )
}
