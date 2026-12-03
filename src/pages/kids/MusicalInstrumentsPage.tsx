import React from 'react'
import type { NavigateFn } from '../../types'
import { INSTRUMENTS_DATA } from '../../data/kidsData'
import { KidsHeader } from '../../components/kids/KidsHeader'
import { KidsBottomNavigation } from '../../components/kids/KidsBottomNavigation'
import { InstrumentCard } from '../../components/kids/InstrumentCard'
import { BookingCTA } from '../../components/kids/BookingCTA'

interface MusicalInstrumentsPageProps {
  onNavigate: NavigateFn
}

export const MusicalInstrumentsPage: React.FC<MusicalInstrumentsPageProps> = ({
  onNavigate,
}) => {
  return (
    <div className="min-h-[100dvh] w-full max-w-[430px] sm:max-w-[480px] overflow-x-hidden mx-auto bg-gradient-to-b from-[#FDF2F8] via-[#FAF7FC] to-white flex flex-col relative pb-28">
      <KidsHeader title="Musical Instruments" onNavigate={onNavigate} />

      <main className="flex flex-col gap-4 px-page-margin pt-2">
        {INSTRUMENTS_DATA.map((inst) => (
          <InstrumentCard key={inst.id} instrument={inst} />
        ))}

        <BookingCTA
          title="Want to Learn an Instrument?"
          subtitle="Book a free 15-minute Zoom consultation or enquire about group classes."
          programInterest="Private Music Lessons"
          onNavigate={onNavigate}
        />
      </main>

      <KidsBottomNavigation
        currentRoute="/kids/instruments"
        onNavigate={onNavigate}
      />
    </div>
  )
}
