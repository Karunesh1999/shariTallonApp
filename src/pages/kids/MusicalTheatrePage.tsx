import React from 'react'
import type { NavigateFn } from '../../types'
import { MUSICAL_THEATRE_DATA } from '../../data/kidsData'
import { KidsHeader } from '../../components/kids/KidsHeader'
import { KidsBottomNavigation } from '../../components/kids/KidsBottomNavigation'
import { KidsContentCard } from '../../components/kids/KidsContentCard'
import { BookingCTA } from '../../components/kids/BookingCTA'

interface MusicalTheatrePageProps {
  onNavigate: NavigateFn
}

export const MusicalTheatrePage: React.FC<MusicalTheatrePageProps> = ({
  onNavigate,
}) => {
  return (
    <div className="min-h-[100dvh] w-full max-w-[430px] sm:max-w-[480px] overflow-x-hidden mx-auto bg-kids-bg flex flex-col relative pb-28">
      <KidsHeader
        title="Musical Theatre"
        onNavigate={onNavigate}
        bgClass="bg-kids-pink/60"
      />

      <main className="flex flex-col gap-gutter-lg px-page-margin pt-gutter-md">
        <section className="rounded-xl bg-kids-yellow/50 p-gutter-lg flex flex-col gap-1">
          <span className="font-label text-label-sm text-on-kids-yellow uppercase tracking-wider">
            {MUSICAL_THEATRE_DATA.subtitle}
          </span>
          <h2 className="font-title text-title-lg text-kids-text">
            {MUSICAL_THEATRE_DATA.title}
          </h2>
          <p className="font-body text-body-md text-on-surface-variant">
            {MUSICAL_THEATRE_DATA.description}
          </p>
        </section>

        {MUSICAL_THEATRE_DATA.sections.map((sec) => (
          <KidsContentCard
            key={sec.title}
            title={sec.title}
            description={sec.body}
            image={sec.image}
          />
        ))}

        <BookingCTA
          title="Interested in Dinosaur Rock or Drama?"
          subtitle="Contact Shari for school, group, or creative players performance opportunities."
          programInterest="Musical Theatre / Drama"
          onNavigate={onNavigate}
        />
      </main>

      <KidsBottomNavigation currentRoute="/kids/theatre" onNavigate={onNavigate} />
    </div>
  )
}
