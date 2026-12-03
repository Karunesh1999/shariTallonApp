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
    <div className="min-h-[100dvh] w-full max-w-[430px] sm:max-w-[480px] overflow-x-hidden mx-auto bg-gradient-to-b from-[#FDF2F8] via-[#FAF7FC] to-white flex flex-col relative pb-28">
      <KidsHeader title="Music Lessons for Kids" onNavigate={onNavigate} />

      <main className="flex flex-col gap-4 px-page-margin pt-2">
        <div className="rounded-[22px] bg-white p-4 shadow-[0_6px_20px_-6px_rgba(26,24,34,0.08)] border border-[#F0EAF2] flex items-center gap-3">
          <span className="w-10 h-10 rounded-[12px] bg-[#E0F2FE] text-[#0284C7] flex items-center justify-center shrink-0">
            <MaterialIcon name="videocam" className="text-[20px]" />
          </span>
          <h2 className="font-title text-[14px] font-bold text-kids-dark">
            Book Your Free Lesson / Consultation
          </h2>
        </div>

        <div className="flex flex-col gap-3.5">
          {KIDS_LESSONS.map((lesson) => (
            <article
              key={lesson.id}
              className="rounded-[22px] bg-white p-3.5 shadow-[0_8px_28px_-8px_rgba(26,24,34,0.08)] border border-[#F0EAF2] flex flex-col gap-3"
            >
              <div className="w-full h-40 rounded-[16px] bg-[#FDF7FA] overflow-hidden">
                <img
                  src={lesson.image}
                  alt={lesson.instrument}
                  className="w-full h-full object-cover object-top"
                  loading="lazy"
                />
              </div>
              <div className="px-1 flex flex-col gap-1.5">
                <h3 className="font-title text-[16px] font-bold text-kids-dark">
                  {lesson.instrument}
                </h3>
                {lesson.styles && (
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {lesson.styles.map((style) => (
                      <span
                        key={style}
                        className="px-2.5 py-1 rounded-full bg-[#FDF2F8] text-[#E11D74] border border-[#FCE7F3] font-label text-[11px] font-medium"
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
                  className="mt-2 w-full min-h-[44px] rounded-full bg-gradient-to-r from-[#FF7A59] via-[#FF477E] to-[#E11D74] text-white font-label text-[13px] font-semibold inline-flex items-center justify-center gap-1.5 shadow-[0_6px_18px_-4px_rgba(225,29,116,0.38)] cursor-pointer hover:opacity-95"
                >
                  <span>Enquire About {lesson.instrument}</span>
                  <MaterialIcon name="arrow_forward" className="text-[16px]" />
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
