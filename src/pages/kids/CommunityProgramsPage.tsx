import React from 'react'
import type { NavigateFn } from '../../types'
import { COMMUNITY_PROGRAMS } from '../../data/kidsData'
import { KidsHeader } from '../../components/kids/KidsHeader'
import { KidsBottomNavigation } from '../../components/kids/KidsBottomNavigation'
import { KidsProgramCard } from '../../components/kids/KidsProgramCard'
import { BookingCTA } from '../../components/kids/BookingCTA'

interface CommunityProgramsPageProps {
  onNavigate: NavigateFn
}

export const CommunityProgramsPage: React.FC<CommunityProgramsPageProps> = ({
  onNavigate,
}) => {
  return (
    <div className="min-h-[100dvh] w-full max-w-[430px] sm:max-w-[480px] overflow-x-hidden mx-auto bg-kids-bg flex flex-col relative pb-28">
      <KidsHeader
        title="Community Music Programs"
        onNavigate={onNavigate}
        bgClass="bg-kids-yellow/60"
      />

      <main className="flex flex-col gap-gutter-lg px-page-margin pt-gutter-md">
        <p className="font-body text-body-md text-on-surface-variant">
          Circle time for babies, toddlers, and preschoolers, plus group music
          classes at Stouffville Leisure Centre &amp; Angus Glen Community Centre.
        </p>

        {COMMUNITY_PROGRAMS.map((prog) => (
          <KidsProgramCard
            key={prog.id}
            program={prog}
            onBook={(title) =>
              onNavigate('/kids/book', { programInterest: title })
            }
          />
        ))}

        <BookingCTA
          title="Interested in Group Music Programs?"
          subtitle="Contact Shari for upcoming community center sessions or group classes."
          programInterest="Group Music Programs"
          onNavigate={onNavigate}
        />
      </main>

      <KidsBottomNavigation currentRoute="/kids/programs" onNavigate={onNavigate} />
    </div>
  )
}
