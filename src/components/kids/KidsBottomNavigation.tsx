import React from 'react'
import type { AppRoute, NavigateFn } from '../../types'
import { MaterialIcon } from '../ui/MaterialIcon'

interface KidsBottomNavigationProps {
  currentRoute: AppRoute
  onNavigate: NavigateFn
}

const KIDS_NAV_ITEMS: Array<{ route: AppRoute; label: string; icon: string }> = [
  { route: '/kids', label: 'Home', icon: 'home' },
  { route: '/kids/concerts', label: 'Concerts', icon: 'celebration' },
  { route: '/kids/videos', label: 'Videos', icon: 'play_circle' },
  { route: '/kids/programs', label: 'Programs', icon: 'music_note' },
  { route: '/kids/book', label: 'Book', icon: 'calendar_month' },
]

export const KidsBottomNavigation: React.FC<KidsBottomNavigationProps> = ({
  currentRoute,
  onNavigate,
}) => {
  return (
    <div className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[430px] sm:max-w-[480px] z-30">
      <nav
        aria-label="Kids navigation"
        className="bg-white border-t border-outline-variant/30 px-2 pt-gutter-sm pb-[max(10px,env(safe-area-inset-bottom))] grid grid-cols-5 items-center shadow-[0_-4px_20px_-6px_rgba(57,52,59,0.08)]"
      >
        {KIDS_NAV_ITEMS.map((item) => {
          const isActive = currentRoute === item.route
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
              <span
                className={`inline-flex items-center justify-center px-3 py-0.5 rounded-full ${
                  isActive ? 'bg-kids-mint/70' : ''
                }`}
              >
                <MaterialIcon name={item.icon} className="text-[22px]" filled={isActive} />
              </span>
              <span className="font-label text-label-sm">{item.label}</span>
            </button>
          )
        })}
      </nav>
    </div>
  )
}
