import React from 'react'
import type { NavigateFn } from '../../types'
import { PARENTS_EDUCATORS_DATA } from '../../data/kidsData'
import { KidsHeader } from '../../components/kids/KidsHeader'
import { KidsBottomNavigation } from '../../components/kids/KidsBottomNavigation'
import { KidsContentCard } from '../../components/kids/KidsContentCard'
import { BookingCTA } from '../../components/kids/BookingCTA'

interface ParentsEducatorsPageProps {
  onNavigate: NavigateFn
}

export const ParentsEducatorsPage: React.FC<ParentsEducatorsPageProps> = ({
  onNavigate,
}) => {
  return (
    <div className="min-h-[100dvh] w-full max-w-[430px] sm:max-w-[480px] overflow-x-hidden mx-auto bg-kids-bg flex flex-col relative pb-28">
      <KidsHeader
        title="Parents & Educators"
        onNavigate={onNavigate}
        bgClass="bg-kids-mint/60"
      />

      <main className="flex flex-col gap-gutter-lg px-page-margin pt-gutter-md">
        <p className="font-body text-body-md text-on-surface-variant text-pretty">
          {PARENTS_EDUCATORS_DATA.intro}
        </p>

        {PARENTS_EDUCATORS_DATA.resources.map((res) => (
          <KidsContentCard
            key={res.title}
            title={res.title}
            description={res.body}
            image={res.image}
          />
        ))}

        <BookingCTA
          title="Bring Music Into Your Classroom"
          subtitle="Enquire about preschool music resources, teacher workshops, or classroom visits."
          programInterest="Preschool Music"
          onNavigate={onNavigate}
        />
      </main>

      <KidsBottomNavigation
        currentRoute="/kids/educators"
        onNavigate={onNavigate}
      />
    </div>
  )
}
