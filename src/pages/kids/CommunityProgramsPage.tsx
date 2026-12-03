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
    <div className="min-h-[100dvh] w-full max-w-[430px] sm:max-w-[480px] overflow-x-hidden mx-auto bg-gradient-to-b from-[#FDF2F8] via-[#FAF7FC] to-white flex flex-col relative pb-28">
      <KidsHeader title="Community Music Programs" onNavigate={onNavigate} />

      <main className="flex flex-col gap-4 px-page-margin pt-2">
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
