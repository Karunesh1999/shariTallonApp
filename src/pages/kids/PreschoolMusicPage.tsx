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
    <div className="min-h-[100dvh] w-full max-w-[430px] sm:max-w-[480px] overflow-x-hidden mx-auto bg-kids-bg flex flex-col relative pb-28">
      <KidsHeader
        title="Music for Preschoolers"
        onNavigate={onNavigate}
        bgClass="bg-kids-mint/60"
      />

      <main className="flex flex-col gap-section px-page-margin pt-gutter-md">
        <p className="font-body text-body-md text-on-surface-variant text-pretty">
          {PRESCHOOL_CONTENT.intro}
        </p>

        {/* Preschool Programs */}
        <section className="flex flex-col gap-gutter-md">
          {PRESCHOOL_CONTENT.programs.map((prog) => (
            <KidsContentCard
              key={prog.title}
              title={prog.title}
              description={prog.description}
              image={prog.image}
            />
          ))}
        </section>

        {/* Educational Benefits of Music */}
        <section className="flex flex-col gap-gutter-md">
          <h2 className="font-title text-title-md text-kids-text">
            Educational Benefits of Music
          </h2>
          <div className="grid grid-cols-2 gap-gutter-md">
            {PRESCHOOL_CONTENT.benefits.map((b) => (
              <div
                key={b.domain}
                className={`rounded-xl ${b.bgClass} ${b.textClass} p-gutter-md shadow-xs flex flex-col gap-1`}
              >
                <span className="font-title text-title-sm">{b.domain}</span>
                <p className="font-body text-body-sm opacity-90">{b.detail}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Montessori & Community Reviews */}
        <section className="flex flex-col gap-gutter-md">
          <h2 className="font-title text-title-md text-kids-text">
            Montessori &amp; Teacher Reviews
          </h2>
          {PRESCHOOL_CONTENT.reviews.map((rev) => (
            <blockquote
              key={rev.author}
              className="rounded-xl bg-white p-gutter-lg shadow-sm border border-outline-variant/30 flex flex-col gap-2"
            >
              <p className="font-body text-body-sm text-kids-text italic">
                &ldquo;{rev.quote}&rdquo;
              </p>
              <footer className="font-label text-label-sm text-primary">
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
