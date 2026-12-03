import React, { useState } from 'react'
import type { NavigateFn } from '../../types'
import { KIDS_CONCERTS } from '../../data/kidsData'
import { MaterialIcon } from '../../components/ui/MaterialIcon'
import { KidsHeader } from '../../components/kids/KidsHeader'
import { KidsBottomNavigation } from '../../components/kids/KidsBottomNavigation'
import { KidsContentCard } from '../../components/kids/KidsContentCard'
import { BookingCTA } from '../../components/kids/BookingCTA'

interface KidsConcertsPageProps {
  onNavigate: NavigateFn
  initialConcertId?: string
}

export const KidsConcertsPage: React.FC<KidsConcertsPageProps> = ({
  onNavigate,
  initialConcertId,
}) => {
  const [selectedId, setSelectedId] = useState<string | null>(
    initialConcertId ?? null,
  )

  const selectedConcert = KIDS_CONCERTS.find((c) => c.id === selectedId)

  if (selectedConcert) {
    return (
      <div className="min-h-[100dvh] w-full max-w-[430px] sm:max-w-[480px] overflow-x-hidden mx-auto bg-kids-bg flex flex-col relative pb-28">
        <header className="flex items-center justify-between px-page-margin pt-gutter-lg pb-gutter-md bg-kids-pink/50">
          <button
            type="button"
            onClick={() => setSelectedId(null)}
            aria-label="Back to concerts"
            className="w-11 h-11 rounded-full bg-white shadow-sm flex items-center justify-center text-kids-text cursor-pointer"
          >
            <MaterialIcon name="arrow_back" className="text-[22px]" />
          </button>
          <h1 className="font-title text-title-sm text-kids-text truncate px-2">
            Concert Details
          </h1>
          <span className="w-11 h-11" />
        </header>

        <main className="flex flex-col gap-gutter-lg px-page-margin pt-gutter-md">
          <div className="rounded-xl overflow-hidden shadow-sm bg-white">
            <img
              src={selectedConcert.image}
              alt={selectedConcert.imageAlt}
              className="w-full h-56 object-cover object-top"
            />
            <div className="p-gutter-xl flex flex-col gap-gutter-sm">
              <span className="font-label text-label-sm text-primary uppercase tracking-wider">
                {selectedConcert.eyebrow}
              </span>
              <h2 className="font-title text-title-lg text-kids-text">
                {selectedConcert.title}
              </h2>
              {selectedConcert.dateLabel && (
                <p className="font-body text-body-sm text-primary flex items-center gap-1.5">
                  <MaterialIcon name="event" className="text-[16px]" />
                  <span>{selectedConcert.dateLabel}</span>
                </p>
              )}
              {selectedConcert.location && (
                <p className="font-body text-body-sm text-on-surface-variant flex items-center gap-1.5">
                  <MaterialIcon name="location_on" className="text-[16px] text-primary" />
                  <span>{selectedConcert.location}</span>
                </p>
              )}
              <p className="font-body text-body-md text-on-surface-variant pt-1">
                {selectedConcert.details}
              </p>
              <ul className="flex flex-col gap-1.5 pt-2">
                {selectedConcert.highlights.map((h) => (
                  <li
                    key={h}
                    className="font-body text-body-sm text-kids-text flex items-center gap-2"
                  >
                    <MaterialIcon
                      name="check_circle"
                      className="text-[18px] text-primary shrink-0"
                      filled
                    />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {selectedConcert.videoUrl && (
            <section className="rounded-xl bg-white p-gutter-md shadow-xs flex flex-col gap-gutter-sm">
              <h3 className="font-title text-title-sm text-kids-text">
                Concert Video
              </h3>
              <div className="w-full aspect-video rounded-lg overflow-hidden bg-black">
                <video
                  src={selectedConcert.videoUrl}
                  poster={selectedConcert.image}
                  controls
                  playsInline
                  className="w-full h-full object-cover [&:fullscreen]:object-contain bg-black"
                />
              </div>
            </section>
          )}

          <BookingCTA
            title="Book Shari for Your Family Concert"
            subtitle="Festivals, Canada Day, libraries, schools, and birthday parties."
            buttonLabel="Book Shari"
            programInterest="Children's Concerts"
            onNavigate={onNavigate}
          />
        </main>

        <KidsBottomNavigation currentRoute="/kids/concerts" onNavigate={onNavigate} />
      </div>
    )
  }

  return (
    <div className="min-h-[100dvh] w-full max-w-[430px] sm:max-w-[480px] overflow-x-hidden mx-auto bg-kids-bg flex flex-col relative pb-28">
      <KidsHeader
        title="Kids Concerts"
        onNavigate={onNavigate}
        bgClass="bg-kids-pink/50"
      />

      <main className="flex flex-col gap-gutter-lg px-page-margin pt-gutter-md">
        <p className="font-body text-body-md text-on-surface-variant">
          Interactive live concerts for kids and their families featuring voice,
          flute, keyboards, percussion, ukuleles, and dancing.
        </p>

        {KIDS_CONCERTS.map((concert) => (
          <KidsContentCard
            key={concert.id}
            eyebrow={concert.dateLabel ?? concert.eyebrow}
            title={concert.title}
            description={concert.summary}
            image={concert.image}
            imageAlt={concert.imageAlt}
            onClick={() => setSelectedId(concert.id)}
          >
            <span className="mt-2 inline-flex items-center gap-1 font-label text-label-md text-primary">
              <span>View Concert Details</span>
              <MaterialIcon name="arrow_forward" className="text-[16px]" />
            </span>
          </KidsContentCard>
        ))}

        <BookingCTA
          title="Interested in a Children's Concert?"
          subtitle="Book Shari directly for festivals, Canada Day, libraries, or private events."
          buttonLabel="Book Shari"
          programInterest="Children's Concerts"
          onNavigate={onNavigate}
        />
      </main>

      <KidsBottomNavigation currentRoute="/kids/concerts" onNavigate={onNavigate} />
    </div>
  )
}
