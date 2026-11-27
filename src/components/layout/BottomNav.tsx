import React from 'react'
import type { AppRoute, NavigateFn } from '../../types'
import { MaterialIcon } from '../ui/MaterialIcon'

interface BottomNavProps {
  currentRoute: AppRoute
  onNavigate: NavigateFn
}

const NAV_ITEMS: Array<{ route: AppRoute; label: string; icon: string }> = [
  { route: '/', label: 'Home', icon: 'home' },
  { route: '/concerts', label: 'Concerts', icon: 'music_note' },
  { route: '/learn', label: 'Learn', icon: 'school' },
  { route: '/book', label: 'Book', icon: 'calendar_month' },
  { route: '/more', label: 'More', icon: 'menu' },
]

export const BottomNav: React.FC<BottomNavProps> = ({ currentRoute, onNavigate }) => {
  return (
    <nav
      aria-label="Primary navigation"
      className="fixed bottom-0 inset-x-0 z-40 bg-surface-container-lowest border-t border-outline-variant px-2 pt-2 pb-[max(20px,env(safe-area-inset-bottom))]"
    >
      <div className="grid grid-cols-5 max-w-[430px] mx-auto">
        {NAV_ITEMS.map((item) => {
          const isActive = currentRoute === item.route
          return (
            <button
              key={item.route}
              type="button"
              onClick={() => onNavigate(item.route)}
              aria-current={isActive ? 'page' : undefined}
              className={`flex flex-col items-center justify-center gap-1 min-h-[44px] transition-colors duration-state-change cursor-pointer ${
                isActive ? 'text-primary' : 'text-on-surface-variant hover:text-primary'
              }`}
            >
              <span
                className={`inline-flex items-center justify-center px-3 py-0.5 rounded-full ${
                  isActive ? 'bg-surface-container' : ''
                }`}
              >
                <MaterialIcon name={item.icon} className="text-[22px]" filled={isActive} />
              </span>
              <span className="font-label text-label-sm">{item.label}</span>
            </button>
          )
        })}
      </div>
    </nav>
  )
}
