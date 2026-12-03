import React from 'react'
import type { AppRoute, NavigateFn } from '../../types'
import { MaterialIcon } from '../ui/MaterialIcon'
import { MiniPlayer } from './MiniPlayer'

interface MusicBottomNavProps {
  currentRoute: AppRoute
  onNavigate: NavigateFn
  showMiniPlayer?: boolean
}

const MUSIC_NAV_ITEMS: Array<{ route: AppRoute; label: string; icon: string }> = [
  { route: '/music', label: 'Home', icon: 'home' },
  { route: '/trending', label: 'Search', icon: 'search' },
  { route: '/playlists', label: 'Playlists', icon: 'library_music' },
  { route: '/profile', label: 'Profile', icon: 'person' },
]

const MUSIC_PARENT_TAB_MAP: Partial<Record<AppRoute, AppRoute>> = {
  '/music': '/music',
  '/radio': '/music',
  '/albums': '/music',
  '/album': '/music',
  '/trending': '/trending',
  '/playlists': '/playlists',
  '/profile': '/profile',
  '/artist': '/profile',
  '/concerts': '/profile',
  '/book': '/profile',
  '/lessons': '/profile',
}

export const MusicBottomNav: React.FC<MusicBottomNavProps> = ({
  currentRoute,
  onNavigate,
  showMiniPlayer = true,
}) => {
  const activeTabRoute = MUSIC_PARENT_TAB_MAP[currentRoute] ?? currentRoute

  return (
    <div className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[430px] sm:max-w-[480px] z-30 flex flex-col">
      {showMiniPlayer && <MiniPlayer onNavigate={onNavigate} />}
      <nav
        aria-label="Primary navigation"
        className="bg-surface-container border-t border-outline-variant/30 px-gutter-lg pt-gutter-sm pb-[max(10px,env(safe-area-inset-bottom))] grid grid-cols-4 items-center"
      >
        {MUSIC_NAV_ITEMS.map((item) => {
          const isActive = activeTabRoute === item.route
          return (
            <button
              key={item.route}
              type="button"
              onClick={() => onNavigate(item.route)}
              aria-current={isActive ? 'page' : undefined}
              className={`flex flex-col items-center gap-1 py-gutter-xs transition-colors duration-state-change cursor-pointer ${
                isActive
                  ? 'text-primary'
                  : 'text-on-surface-variant hover:text-primary'
              }`}
            >
              <MaterialIcon name={item.icon} className="text-[22px]" filled={isActive} />
              <span className="font-label text-label-sm">{item.label}</span>
            </button>
          )
        })}
      </nav>
    </div>
  )
}
