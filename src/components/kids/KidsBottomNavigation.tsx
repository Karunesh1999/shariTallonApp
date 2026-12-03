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

const PARENT_TAB_MAP: Partial<Record<AppRoute, AppRoute>> = {
  '/kids': '/kids',
  '/kids/concerts': '/kids/concerts',
  '/kids/theatre': '/kids/concerts',
  '/kids/gallery': '/kids/concerts',
  '/kids/videos': '/kids/videos',
  '/kids/songs': '/kids/videos',
  '/kids/programs': '/kids/programs',
  '/kids/preschool': '/kids/programs',
  '/kids/instruments': '/kids/programs',
  '/kids/lessons': '/kids/programs',
  '/kids/educators': '/kids/programs',
  '/kids/book': '/kids/book',
}

export const KidsBottomNavigation: React.FC<KidsBottomNavigationProps> = ({
  currentRoute,
  onNavigate,
}) => {
  const activeTabRoute = PARENT_TAB_MAP[currentRoute] ?? currentRoute

  return (
    <nav
      aria-label="Kids navigation"
      className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[430px] sm:max-w-[480px] z-30 bg-white/95 backdrop-blur-md border-t border-[#F0EAF2] pb-[max(6px,env(safe-area-inset-bottom))]"
    >
      <div className="grid grid-cols-5 h-16 items-center px-1">
        {KIDS_NAV_ITEMS.map((item) => {
          const isActive = activeTabRoute === item.route
          return (
            <button
              key={item.route}
              type="button"
              onClick={() => onNavigate(item.route)}
              aria-current={isActive ? 'page' : undefined}
              className={`flex flex-col items-center justify-center gap-0.5 py-1.5 transition-colors cursor-pointer ${
                isActive
                  ? 'text-[#E11D74]'
                  : 'text-[#6B6678] hover:text-kids-dark'
              }`}
            >
              <MaterialIcon
                name={item.icon}
                className="text-[22px]"
                filled={isActive}
              />
              <span
                className={`font-label text-[11px] leading-tight ${
                  isActive ? 'font-semibold' : 'font-medium'
                }`}
              >
                {item.label}
              </span>
            </button>
          )
        })}
      </div>
    </nav>
  )
}
