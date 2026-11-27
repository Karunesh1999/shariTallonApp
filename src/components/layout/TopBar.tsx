import React from 'react'
import type { NavigateFn } from '../../types'
import { ButterflyLogo } from '../ui/ButterflyLogo'
import { MaterialIcon } from '../ui/MaterialIcon'

interface TopBarProps {
  onNavigate: NavigateFn
}

export const TopBar: React.FC<TopBarProps> = ({ onNavigate }) => {
  return (
    <header className="sticky top-0 z-30 bg-surface border-b border-outline-variant/60 px-page-margin py-3 flex items-center justify-between">
      <button
        type="button"
        onClick={() => onNavigate('/')}
        className="flex items-center gap-2.5 min-h-[44px] text-left cursor-pointer"
      >
        <ButterflyLogo />
        <div className="flex flex-col">
          <span className="font-headline text-title-lg text-primary leading-tight">
            Shari Tallon Music
          </span>
        </div>
      </button>

      <button
        type="button"
        onClick={() => onNavigate('/more')}
        aria-label="Account profile and settings"
        className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-surface-container text-primary hover:bg-primary-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary transition-colors duration-state-change ease-state-change cursor-pointer"
      >
        <MaterialIcon name="person" className="text-[22px]" />
      </button>
    </header>
  )
}
