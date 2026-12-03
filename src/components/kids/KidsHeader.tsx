import React from 'react'
import type { AppRoute, NavigateFn } from '../../types'
import { MaterialIcon } from '../ui/MaterialIcon'

interface KidsHeaderProps {
  title: string
  onNavigate: NavigateFn
  backRoute?: AppRoute
  rightAction?: React.ReactNode
}

export const KidsHeader: React.FC<KidsHeaderProps> = ({
  title,
  onNavigate,
  backRoute = '/kids',
  rightAction,
}) => {
  return (
    <header className="flex items-center justify-between px-page-margin pt-gutter-lg pb-gutter-md bg-transparent">
      <button
        type="button"
        onClick={() => onNavigate(backRoute)}
        aria-label="Back"
        className="w-10 h-10 rounded-full bg-white shadow-[0_2px_10px_rgba(26,24,34,0.06)] border border-[#F0EAF2] flex items-center justify-center text-kids-dark hover:opacity-90 cursor-pointer shrink-0"
      >
        <MaterialIcon name="arrow_back_ios_new" className="text-[16px]" />
      </button>
      <h1 className="font-title text-title-md text-kids-dark text-center truncate px-2">
        {title}
      </h1>
      <div className="w-10 h-10 flex items-center justify-end shrink-0">
        {rightAction ?? null}
      </div>
    </header>
  )
}
