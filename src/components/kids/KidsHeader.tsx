import React from 'react'
import type { AppRoute, NavigateFn } from '../../types'
import { MaterialIcon } from '../ui/MaterialIcon'

interface KidsHeaderProps {
  title: string
  onNavigate: NavigateFn
  backRoute?: AppRoute
  bgClass?: string
  rightAction?: React.ReactNode
}

export const KidsHeader: React.FC<KidsHeaderProps> = ({
  title,
  onNavigate,
  backRoute = '/kids',
  bgClass = 'bg-kids-mint/60',
  rightAction,
}) => {
  return (
    <header
      className={`flex items-center justify-between px-page-margin pt-gutter-lg pb-gutter-md ${bgClass}`}
    >
      <button
        type="button"
        onClick={() => onNavigate(backRoute)}
        aria-label="Back"
        className="w-11 h-11 rounded-full bg-white shadow-sm flex items-center justify-center text-kids-text hover:opacity-90 cursor-pointer shrink-0"
      >
        <MaterialIcon name="arrow_back" className="text-[22px]" />
      </button>
      <h1 className="font-title text-title-md text-kids-text text-center truncate px-2">
        {title}
      </h1>
      <div className="w-11 h-11 flex items-center justify-end shrink-0">
        {rightAction ?? null}
      </div>
    </header>
  )
}
