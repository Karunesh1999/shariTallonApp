import React from 'react'
import type { NavigateFn } from '../types'
import { EDUCATION_PROGRAMS } from '../data/appData'

interface LearnPageProps {
  onNavigate: NavigateFn
}

export const LearnPage: React.FC<LearnPageProps> = ({ onNavigate }) => {
  return (
    <main className="flex-1 px-page-margin pt-5 flex flex-col gap-5">
      {/* Vertical Education Cards */}
      <div className="flex flex-col gap-5">
        {EDUCATION_PROGRAMS.map((program) => (
          <article
            key={program.id}
            className="rounded-lg bg-surface-container overflow-hidden shadow-[0_8px_24px_-6px_rgba(94,75,110,0.10)] border border-outline-variant/60 flex flex-col"
          >
            <img
              src={program.image}
              alt={program.imageAlt}
              className="w-full h-44 object-cover"
            />
            <div className="p-5 flex flex-col gap-3">
              <header className="flex flex-col gap-1">
                <span className="font-label text-label-sm text-primary">
                  {program.eyebrow}
                </span>
                <h2 className="font-headline text-headline-md text-on-surface">
                  {program.title}
                </h2>
              </header>

              {program.tags && (
                <div className="flex flex-wrap gap-1.5">
                  {program.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2.5 py-1 rounded-full bg-surface-container-lowest border border-outline-variant font-label text-label-sm text-on-surface"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              )}

              <footer className="pt-1">
                <button
                  type="button"
                  onClick={() =>
                    onNavigate('/book', { bookingType: program.bookingType })
                  }
                  className="w-full inline-flex items-center justify-center min-h-[44px] px-5 py-3 rounded-md bg-primary text-on-primary shadow-sm hover:bg-secondary transition-colors duration-state-change ease-state-change cursor-pointer"
                >
                  <span className="font-label text-label-lg">{program.ctaLabel}</span>
                </button>
              </footer>
            </div>
          </article>
        ))}
      </div>
    </main>
  )
}
