import React from 'react'
import type { NavigateFn } from '../../types'
import { COMMUNITY_PROGRAMS } from '../../data/kidsData'
import { KidsHeader } from '../../components/kids/KidsHeader'
import { KidsBottomNavigation } from '../../components/kids/KidsBottomNavigation'
import { KidsProgramCard } from '../../components/kids/KidsProgramCard'
import { BookingCTA } from '../../components/kids/BookingCTA'
import { MaterialIcon } from '../../components/ui/MaterialIcon'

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

        {/* Related Programs & Lessons */}
        <section className="flex flex-col gap-2.5">
          <h2 className="font-title text-[15px] font-bold text-kids-dark">
            More Music Programs
          </h2>
          <div className="grid grid-cols-1 gap-2.5">
            {[
              {
                route: '/kids/preschool' as const,
                title: 'Music for Preschoolers',
                icon: 'toys',
                bg: 'bg-[#E0F2FE]',
                color: 'text-[#0284C7]',
              },
              {
                route: '/kids/lessons' as const,
                title: 'Music Lessons for Kids',
                icon: 'piano',
                bg: 'bg-[#FEF3C7]',
                color: 'text-[#D97706]',
              },
              {
                route: '/kids/instruments' as const,
                title: 'Musical Instruments',
                icon: 'music_note',
                bg: 'bg-[#F3E8FF]',
                color: 'text-[#7C3AED]',
              },
            ].map((item) => (
              <button
                key={item.route}
                type="button"
                onClick={() => onNavigate(item.route)}
                className="w-full rounded-[18px] bg-white p-3 shadow-[0_4px_16px_-4px_rgba(26,24,34,0.06)] border border-[#F0EAF2] flex items-center justify-between gap-3 cursor-pointer"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <span
                    className={`w-10 h-10 rounded-[12px] ${item.bg} ${item.color} flex items-center justify-center shrink-0`}
                  >
                    <MaterialIcon name={item.icon} className="text-[20px]" />
                  </span>
                  <span className="font-title text-[14px] font-semibold text-kids-dark truncate">
                    {item.title}
                  </span>
                </div>
                <MaterialIcon
                  name="chevron_right"
                  className="text-[20px] text-[#6B6678] shrink-0"
                />
              </button>
            ))}
          </div>
        </section>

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
