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
    <div className="min-h-[100dvh] w-full max-w-[430px] sm:max-w-[480px] overflow-x-hidden mx-auto bg-kids-bg flex flex-col relative pb-28">
      <KidsHeader
        title="Musical Instruments"
        onNavigate={onNavigate}
        bgClass="bg-kids-lavender/60"
      />

      <main className="flex flex-col gap-gutter-lg px-page-margin pt-gutter-md">
        <p className="font-body text-body-md text-on-surface-variant">
          Hands-on instruments explored in Shari’s preschool classes, community
          programs, private lessons, and interactive family concerts.
        </p>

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
