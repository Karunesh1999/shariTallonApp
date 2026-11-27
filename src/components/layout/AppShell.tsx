import React from 'react'
import type { AppRoute, NavigateFn } from '../../types'
import { TopBar } from './TopBar'
import { BottomNav } from './BottomNav'

interface AppShellProps {
  currentRoute: AppRoute
  onNavigate: NavigateFn
  children: React.ReactNode
}

export const AppShell: React.FC<AppShellProps> = ({
  currentRoute,
  onNavigate,
  children,
}) => {
  return (
    <div className="min-h-screen max-w-[430px] mx-auto bg-surface flex flex-col pb-24">
      <TopBar onNavigate={onNavigate} />
      {children}
      <BottomNav currentRoute={currentRoute} onNavigate={onNavigate} />
    </div>
  )
}
