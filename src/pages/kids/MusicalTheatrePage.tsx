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
    <div className="min-h-[100dvh] w-full max-w-[430px] sm:max-w-[480px] overflow-x-hidden mx-auto bg-gradient-to-b from-[#FDF2F8] via-[#FAF7FC] to-white flex flex-col relative pb-28">
      <KidsHeader title="Musical Theatre" onNavigate={onNavigate} />

      <main className="flex flex-col gap-4 px-page-margin pt-2">
        {MUSICAL_THEATRE_DATA.sections.map((sec) => (
          <KidsContentCard
            key={sec.title}
            title={sec.title}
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
