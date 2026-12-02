import React from 'react'
import type { AppRoute, NavigateFn } from '../../types'
import { MaterialIcon } from '../ui/MaterialIcon'

interface KidsBottomNavProps {
  currentRoute: AppRoute
  onNavigate: NavigateFn
}

const KIDS_NAV_ITEMS: Array<{ route: AppRoute; label: string; icon: string }> = [
  { route: '/kids', label: 'Home', icon: 'home' },
  { route: '/kids/songs', label: 'Songs', icon: 'music_note' },
  { route: '/kids/activities', label: 'Play', icon: 'extension' },
  { route: '/kids/parents', label: 'Parents', icon: 'shield_person' },
]

export const KidsBottomNav: React.FC<KidsBottomNavProps> = ({
  currentRoute,
  onNavigate,
}) => {
  return (
    <div className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[430px] sm:max-w-[480px] z-30">
      <nav
        aria-label="Kids navigation"
        className="bg-surface-container border-t border-outline-variant/30 px-gutter-lg pt-gutter-sm pb-[max(10px,env(safe-area-inset-bottom))] grid grid-cols-4 items-center"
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
              <MaterialIcon name={item.icon} className="text-[22px]" filled={isActive} />
              <span className="font-label text-label-sm">{item.label}</span>
            </button>
          )
        })}
      </nav>
    </div>
  )
}
