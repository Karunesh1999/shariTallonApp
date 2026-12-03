import React from 'react'
import type { NavigateFn } from '../../types'
import { ARTIST_IMAGES } from '../../data/musicData'
import { MaterialIcon } from '../../components/ui/MaterialIcon'

interface MusicLessonsPageProps {
  onNavigate: NavigateFn
}

export const MusicLessonsPage: React.FC<MusicLessonsPageProps> = ({
  onNavigate,
}) => {
  return (
    <div className="min-h-[100dvh] w-full max-w-[430px] sm:max-w-[480px] overflow-x-hidden mx-auto bg-surface flex flex-col relative pb-24">
      <header className="flex items-center justify-between px-page-margin pt-gutter-lg pb-gutter-md">
        <button
          type="button"
          onClick={() =>
            window.history.length > 1
              ? window.history.back()
              : onNavigate('/profile')
          }
          aria-label="Back"
          className="w-10 h-10 rounded-full flex items-center justify-center text-on-surface hover:bg-surface-container-low cursor-pointer"
        >
          <MaterialIcon name="arrow_back" className="text-[22px]" />
        </button>
        <h1 className="font-headline text-headline-md text-on-surface">
          Music Lessons
        </h1>
        <span className="w-10 h-10" />
      </header>

      <main className="flex flex-col gap-gutter-lg px-page-margin">
        {/* Studio Photo */}
        <section className="rounded-xl bg-soft-lavender p-gutter-lg flex flex-col items-center text-center gap-gutter-sm overflow-hidden">
          <img
            src={ARTIST_IMAGES.musicLessons}
            alt="Shari Tallon teaching music lessons"
            className="w-full h-44 rounded-lg object-cover object-top shadow-sm"
          />
          <h2 className="font-headline text-headline-md text-on-soft-lavender pt-1">
            Studio &amp; Online Lessons
          </h2>
          <p className="font-body text-body-sm text-on-surface-variant">
            Original lesson &amp; student performance studio
          </p>
        </section>

        {/* Lesson Programs */}
        <section className="flex flex-col gap-gutter-md">
          <article className="rounded-xl bg-surface-container p-gutter-xl shadow-sm flex flex-col gap-gutter-sm">
            <div className="flex items-center justify-between">
              <h3 className="font-headline text-headline-md text-on-surface">
                Piano Lessons
              </h3>
              <span className="px-gutter-md py-gutter-xs rounded-full bg-soft-lavender text-primary font-label text-label-sm">
                All Ages
              </span>
            </div>
            <p className="font-body text-body-md text-on-surface-variant">
              Individual 30 or 45-minute sessions focusing on technique, ear
              training, and expressive repertoire.
            </p>
            <button
              type="button"
              onClick={() =>
                onNavigate('/book', {
                  bookingType: 'Free 15-Min Zoom Consultation',
                })
              }
              className="mt-gutter-xs inline-flex items-center justify-center min-h-[44px] rounded-full bg-primary text-on-primary cursor-pointer hover:opacity-95"
            >
              <span className="font-label text-label-lg">
                Request Trial Lesson
              </span>
            </button>
          </article>

          <article className="rounded-xl bg-surface-container p-gutter-xl shadow-sm flex flex-col gap-gutter-sm">
            <div className="flex items-center justify-between">
              <h3 className="font-headline text-headline-md text-on-surface">
                Flute Lessons
              </h3>
              <span className="px-gutter-md py-gutter-xs rounded-full bg-warm-pink text-on-warm-pink font-label text-label-sm">
                Beginner–Adv
              </span>
            </div>
            <p className="font-body text-body-md text-on-surface-variant">
              Tone development, breath control, and solo or ensemble performance
              coaching.
            </p>
            <button
              type="button"
              onClick={() =>
                onNavigate('/book', {
                  bookingType: 'Free 15-Min Zoom Consultation',
                })
              }
              className="mt-gutter-xs inline-flex items-center justify-center min-h-[44px] rounded-full bg-soft-lavender text-on-soft-lavender cursor-pointer hover:opacity-95"
            >
              <span className="font-label text-label-lg">Learn More</span>
            </button>
          </article>
        </section>
      </main>
    </div>
  )
}
