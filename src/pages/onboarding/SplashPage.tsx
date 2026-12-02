import React, { useEffect } from 'react'
import type { NavigateFn } from '../../types'

interface SplashPageProps {
  onNavigate: NavigateFn
}

export const SplashPage: React.FC<SplashPageProps> = ({ onNavigate }) => {
  useEffect(() => {
    const timer = window.setTimeout(() => {
      onNavigate('/choose')
    }, 2200)
    return () => window.clearTimeout(timer)
  }, [onNavigate])

  return (
    <main
      onClick={() => onNavigate('/choose')}
      className="min-h-[100dvh] w-full max-w-[430px] sm:max-w-[480px] overflow-x-hidden mx-auto bg-gradient-to-b from-soft-lavender via-surface to-warm-pink flex flex-col items-center justify-between px-page-margin py-section cursor-pointer"
    >
      <div className="w-full flex justify-end pt-gutter-sm">
        <span className="font-label text-label-sm text-primary">Official App</span>
      </div>

      <section className="flex flex-col items-center text-center gap-gutter-lg my-auto">
        <div className="w-28 h-28 rounded-full bg-surface-container shadow-sm flex items-center justify-center relative">
          <svg
            className="w-16 h-16 text-primary"
            viewBox="0 0 64 64"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M22 46V18l24-6v28" />
            <circle cx="16" cy="46" r="6" />
            <circle cx="40" cy="40" r="6" />
            <path d="M22 26l24-6" />
          </svg>
        </div>

        <div className="flex flex-col gap-gutter-xs">
          <h1 className="font-display text-display-lg-mobile text-primary text-balance">
            Shari Tallon Music
          </h1>
          <p className="font-body text-body-md text-on-soft-lavender text-pretty max-w-xs">
            Relaxing Piano &amp; Flute · Kids Music &amp; Play
          </p>
        </div>
      </section>

      <footer className="w-full flex flex-col items-center gap-gutter-md pb-gutter-lg">
        <div className="flex items-center gap-gutter-sm" aria-label="Loading">
          <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
          <span className="w-2 h-2 rounded-full bg-primary opacity-40" />
          <span className="w-2 h-2 rounded-full bg-primary opacity-20" />
        </div>
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation()
            onNavigate('/choose')
          }}
          className="font-label text-label-md text-primary hover:underline cursor-pointer"
        >
          Tap to continue
        </button>
      </footer>
    </main>
  )
}
