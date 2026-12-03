import React from 'react'
import type { NavigateFn } from '../../types'
import { PRESCHOOL_CONTENT } from '../../data/kidsData'
import { KidsHeader } from '../../components/kids/KidsHeader'
import { KidsBottomNavigation } from '../../components/kids/KidsBottomNavigation'
import { KidsContentCard } from '../../components/kids/KidsContentCard'
import { BookingCTA } from '../../components/kids/BookingCTA'

interface PreschoolMusicPageProps {
  onNavigate: NavigateFn
}

export const PreschoolMusicPage: React.FC<PreschoolMusicPageProps> = ({
  onNavigate,
}) => {
  return (
    <div className="min-h-[100dvh] w-full max-w-[430px] sm:max-w-[480px] overflow-x-hidden mx-auto bg-gradient-to-b from-[#FDF2F8] via-[#FAF7FC] to-white flex flex-col relative pb-28">
      <KidsHeader title="Music for Preschoolers" onNavigate={onNavigate} />

      <main className="flex flex-col gap-5 px-page-margin pt-2">
        {/* Preschool Programs */}
        <section className="flex flex-col gap-3.5">
          {PRESCHOOL_CONTENT.programs.map((prog) => (
            <KidsContentCard
              key={prog.title}
              title={prog.title}
              image={prog.image}
            />
          ))}
        </section>

        {/* Educational Benefits of Music */}
        <section className="flex flex-col gap-3">
          <h2 className="font-title text-[16px] font-bold text-kids-dark">
            Educational Benefits of Music
          </h2>
          <div className="grid grid-cols-2 gap-3">
            {PRESCHOOL_CONTENT.benefits.map((b) => (
              <div
                key={b.domain}
                className="rounded-[20px] bg-white p-3.5 shadow-[0_6px_20px_-6px_rgba(26,24,34,0.08)] border border-[#F0EAF2] flex flex-col gap-1.5"
              >
                <span className={`self-start px-2.5 py-0.5 rounded-full ${b.bgClass} ${b.textClass} font-label text-[11px] font-semibold`}>
                  {b.domain}
                </span>
                <p className="font-body text-[12px] text-[#524E5E] leading-snug">
                  {b.detail}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Montessori & Community Reviews */}
        <section className="flex flex-col gap-3">
          <h2 className="font-title text-[16px] font-bold text-kids-dark">
            Montessori &amp; Teacher Reviews
          </h2>
          {PRESCHOOL_CONTENT.reviews.map((rev) => (
            <blockquote
              key={rev.author}
              className="rounded-[20px] bg-white p-4 shadow-[0_6px_20px_-6px_rgba(26,24,34,0.08)] border border-[#F0EAF2] flex flex-col gap-2"
            >
              <p className="font-body text-[13px] text-kids-dark italic leading-relaxed">
                &ldquo;{rev.quote}&rdquo;
              </p>
              <footer className="font-label text-[12px] font-semibold text-[#E11D74]">
                — {rev.author}
              </footer>
            </blockquote>
          ))}
        </section>

        <BookingCTA
          title="Interested in Preschool Music?"
          subtitle="Bring Shari to your preschool, daycare, or Montessori Casa classroom."
          programInterest="Preschool Music"
          onNavigate={onNavigate}
        />
      </main>

      <KidsBottomNavigation currentRoute="/kids/preschool" onNavigate={onNavigate} />
    </div>
  )
}
