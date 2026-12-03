import React from 'react'
import type { NavigateFn } from '../../types'
import { KIDS_LESSONS } from '../../data/kidsData'
import { KidsHeader } from '../../components/kids/KidsHeader'
import { KidsBottomNavigation } from '../../components/kids/KidsBottomNavigation'
import { BookingCTA } from '../../components/kids/BookingCTA'
import { MaterialIcon } from '../../components/ui/MaterialIcon'

interface KidsLessonsPageProps {
  onNavigate: NavigateFn
}

export const KidsLessonsPage: React.FC<KidsLessonsPageProps> = ({
  onNavigate,
}) => {
  return (
    <div className="min-h-[100dvh] w-full max-w-[430px] sm:max-w-[480px] overflow-x-hidden mx-auto bg-kids-bg flex flex-col relative pb-28">
      <KidsHeader
        title="Music Lessons for Kids"
        onNavigate={onNavigate}
        bgClass="bg-kids-yellow/60"
      />

      <main className="flex flex-col gap-gutter-lg px-page-margin pt-gutter-md">
        <div className="rounded-xl bg-kids-mint/50 p-gutter-lg flex items-start gap-3">
          <MaterialIcon name="videocam" className="text-[24px] text-primary shrink-0 mt-0.5" />
          <div className="flex flex-col gap-0.5">
            <h2 className="font-title text-title-sm text-kids-text">
              Book Your Free Lesson / Consultation
            </h2>
            <p className="font-body text-body-sm text-on-surface-variant">
              Schedule a 15-minute Zoom chat with Shari to discuss your child&apos;s
              musical goals.
            </p>
          </div>
        </div>

        <div className="flex flex-col gap-gutter-md">
          {KIDS_LESSONS.map((lesson) => (
            <article
              key={lesson.id}
              className="rounded-xl bg-white overflow-hidden shadow-sm border border-outline-variant/30 flex flex-col"
            >
              <div className="w-full h-40 bg-kids-lavender/30 overflow-hidden">
                <img
                  src={lesson.image}
                  alt={lesson.instrument}
                  className="w-full h-full object-cover object-top"
                  loading="lazy"
                />
              </div>
              <div className="p-gutter-lg flex flex-col gap-gutter-xs">
                <h3 className="font-title text-title-md text-kids-text">
                  {lesson.instrument}
                </h3>
                <p className="font-body text-body-md text-on-surface-variant">
                  {lesson.description}
                </p>
                {lesson.styles && (
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {lesson.styles.map((style) => (
                      <span
                        key={style}
                        className={`px-2.5 py-1 rounded-full ${lesson.bgClass} ${lesson.textClass} font-label text-label-sm`}
                      >
                        {style}
                      </span>
                    ))}
                  </div>
                )}
                <button
                  type="button"
                  onClick={() =>
                    onNavigate('/kids/book', {
                      programInterest: lesson.instrument,
                    })
                  }
                  className="mt-2 w-full min-h-[44px] rounded-full bg-primary text-on-primary font-label text-label-lg cursor-pointer hover:opacity-95"
                >
                  Enquire About {lesson.instrument}
                </button>
              </div>
            </article>
          ))}
        </div>

        <BookingCTA
          title="Interested in Private Music Lessons?"
          subtitle="Available online worldwide and in-person in the Toronto / Uxbridge area."
          programInterest="Private Music Lessons"
          onNavigate={onNavigate}
        />
      </main>

      <KidsBottomNavigation currentRoute="/kids/lessons" onNavigate={onNavigate} />
    </div>
  )
}
