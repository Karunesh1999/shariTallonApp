import React, { useState } from 'react'
import type { NavigateFn } from '../../types'
import { KIDS_CONCERTS } from '../../data/kidsData'
import { MaterialIcon } from '../../components/ui/MaterialIcon'
import { KidsHeader } from '../../components/kids/KidsHeader'
import { KidsBottomNavigation } from '../../components/kids/KidsBottomNavigation'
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
  const [activeTab, setActiveTab] = useState<'overview' | 'highlights' | 'video'>(
    'overview',
  )

  const selectedConcert = KIDS_CONCERTS.find((c) => c.id === selectedId)

  if (selectedConcert) {
    const tabs: Array<{ id: 'overview' | 'highlights' | 'video'; label: string }> = [
      { id: 'overview', label: 'Overview' },
      { id: 'highlights', label: 'Highlights' },
    ]
    if (selectedConcert.videoUrl) {
      tabs.push({ id: 'video', label: 'Video' })
    }

    return (
      <div className="min-h-[100dvh] w-full max-w-[430px] sm:max-w-[480px] overflow-x-hidden mx-auto bg-gradient-to-b from-[#FDF2F8] via-[#FAF7FC] to-white flex flex-col relative pb-28">
        {/* Full-bleed Hero Image */}
        <div className="relative h-[300px] w-full rounded-b-[28px] overflow-hidden shadow-[0_12px_32px_-8px_rgba(26,24,34,0.22)]">
          <img
            src={selectedConcert.image}
            alt={selectedConcert.imageAlt}
            className="w-full h-full object-cover object-top"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#1A1822]/90 via-[#1A1822]/30 to-[#1A1822]/25" />

          {/* Floating Top Controls */}
          <div className="absolute top-4 left-4 right-4 flex items-center justify-between">
            <button
              type="button"
              onClick={() => {
                setSelectedId(null)
                setActiveTab('overview')
              }}
              aria-label="Back to concerts"
              className="w-10 h-10 rounded-full bg-black/35 backdrop-blur-md text-white flex items-center justify-center cursor-pointer"
            >
              <MaterialIcon name="arrow_back" className="text-[20px]" />
            </button>
            <button
              type="button"
              onClick={() =>
                onNavigate('/kids/book', { programInterest: "Children's Concerts" })
              }
              aria-label="Book concert"
              className="w-10 h-10 rounded-full bg-white text-[#E11D74] flex items-center justify-center shadow-sm cursor-pointer"
            >
              <MaterialIcon name="event_available" className="text-[20px]" />
            </button>
          </div>

          {/* Hero Bottom Title */}
          <div className="absolute bottom-5 left-5 right-5 flex flex-col gap-2">
            <span className="self-start inline-flex items-center gap-1 px-3 py-1 rounded-full bg-white/95 text-kids-dark font-label text-[11px] font-semibold shadow-xs">
              <MaterialIcon
                name="celebration"
                className="text-[14px] text-[#E11D74]"
              />
              {selectedConcert.eyebrow}
            </span>
            <h1 className="font-title text-[24px] font-bold text-white leading-tight">
              {selectedConcert.title}
            </h1>
            {selectedConcert.location && (
              <p className="font-body text-[12px] text-white/85 flex items-center gap-1">
                <MaterialIcon name="location_on" className="text-[14px]" />
                <span>{selectedConcert.location}</span>
              </p>
            )}
          </div>
        </div>

        <main className="flex flex-col gap-4 px-page-margin pt-4">
          {/* Dark Segmented Tab Bar */}
          <div className="bg-kids-dark rounded-full p-1 flex items-center gap-1 shadow-sm">
            {tabs.map((tab) => {
              const isActive = activeTab === tab.id
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex-1 py-2 px-3 rounded-full text-[12px] font-label font-semibold transition-all cursor-pointer ${
                    isActive
                      ? 'bg-white text-kids-dark shadow-xs'
                      : 'text-white/75 hover:text-white'
                  }`}
                >
                  {tab.label}
                </button>
              )
            })}
          </div>

          {/* 3-Column Pastel Info Tiles */}
          <div className="grid grid-cols-3 gap-2.5">
            <div className="rounded-[18px] bg-white p-3 shadow-[0_4px_16px_-4px_rgba(26,24,34,0.07)] border border-[#F0EAF2] flex flex-col gap-1.5">
              <span className="w-8 h-8 rounded-[10px] bg-[#FCE7F3] text-[#E11D74] flex items-center justify-center">
                <MaterialIcon name="event" className="text-[17px]" />
              </span>
              <p className="font-title text-[12px] font-semibold text-kids-dark leading-tight line-clamp-2">
                {selectedConcert.dateLabel || 'Live Event'}
              </p>
              <p className="font-body text-[10px] text-[#6B6678]">Schedule</p>
            </div>

            <div className="rounded-[18px] bg-white p-3 shadow-[0_4px_16px_-4px_rgba(26,24,34,0.07)] border border-[#F0EAF2] flex flex-col gap-1.5">
              <span className="w-8 h-8 rounded-[10px] bg-[#F3E8FF] text-[#7C3AED] flex items-center justify-center">
                <MaterialIcon name="location_on" className="text-[17px]" />
              </span>
              <p className="font-title text-[12px] font-semibold text-kids-dark leading-tight line-clamp-2">
                {selectedConcert.location || 'Ontario'}
              </p>
              <p className="font-body text-[10px] text-[#6B6678]">Venue</p>
            </div>

            <div className="rounded-[18px] bg-white p-3 shadow-[0_4px_16px_-4px_rgba(26,24,34,0.07)] border border-[#F0EAF2] flex flex-col gap-1.5">
              <span className="w-8 h-8 rounded-[10px] bg-[#E0F2FE] text-[#0284C7] flex items-center justify-center">
                <MaterialIcon name="music_note" className="text-[17px]" />
              </span>
              <p className="font-title text-[12px] font-semibold text-kids-dark leading-tight line-clamp-2">
                All Ages
              </p>
              <p className="font-body text-[10px] text-[#6B6678]">Interactive</p>
            </div>
          </div>

          {activeTab === 'overview' && (
            <section className="rounded-[22px] bg-white p-4 shadow-[0_6px_22px_-6px_rgba(26,24,34,0.08)] border border-[#F0EAF2] flex flex-col gap-2.5">
              <h2 className="font-title text-[16px] font-semibold text-kids-dark">
                About the Concert
              </h2>
              <p className="font-body text-[13px] leading-relaxed text-[#524E5E]">
                {selectedConcert.details}
              </p>
              <div className="grid grid-cols-2 gap-2 pt-2">
                {selectedConcert.highlights.slice(0, 4).map((h) => (
                  <div
                    key={h}
                    className="rounded-[14px] bg-[#FDF7FA] border border-[#F0EAF2] px-3 py-2 flex items-center gap-2"
                  >
                    <MaterialIcon
                      name="check_circle"
                      className="text-[16px] text-[#E11D74] shrink-0"
                      filled
                    />
                    <span className="font-body text-[11px] font-medium text-kids-dark leading-tight line-clamp-2">
                      {h}
                    </span>
                  </div>
                ))}
              </div>
            </section>
          )}

          {activeTab === 'highlights' && (
            <section className="rounded-[22px] bg-white p-4 shadow-[0_6px_22px_-6px_rgba(26,24,34,0.08)] border border-[#F0EAF2] flex flex-col gap-2.5">
              <h2 className="font-title text-[16px] font-semibold text-kids-dark">
                Concert Highlights
              </h2>
              <ul className="flex flex-col gap-2">
                {selectedConcert.highlights.map((h) => (
                  <li
                    key={h}
                    className="font-body text-[13px] text-kids-dark flex items-center gap-2.5 bg-[#FDF7FA] rounded-[14px] px-3 py-2.5 border border-[#F0EAF2]"
                  >
                    <MaterialIcon
                      name="check_circle"
                      className="text-[18px] text-[#E11D74] shrink-0"
                      filled
                    />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {activeTab === 'video' && selectedConcert.videoUrl && (
            <section className="rounded-[22px] bg-white p-3.5 shadow-[0_6px_22px_-6px_rgba(26,24,34,0.08)] border border-[#F0EAF2] flex flex-col gap-2.5">
              <h2 className="font-title text-[16px] font-semibold text-kids-dark">
                Concert Video
              </h2>
              <div className="w-full aspect-video rounded-[16px] overflow-hidden bg-black">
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

          {/* Action Bar */}
          <div className="rounded-[22px] bg-white p-3.5 shadow-[0_8px_28px_-8px_rgba(26,24,34,0.1)] border border-[#F0EAF2] flex items-center justify-between gap-3">
            <div className="min-w-0">
              <p className="font-body text-[11px] text-[#6B6678]">
                Live Family Show
              </p>
              <p className="font-title text-[14px] font-bold text-kids-dark truncate">
                Festivals &amp; Events
              </p>
            </div>
            <button
              type="button"
              onClick={() =>
                onNavigate('/kids/book', {
                  programInterest: "Children's Concerts",
                })
              }
              className="px-5 py-2.5 rounded-full bg-gradient-to-r from-[#FF7A59] via-[#FF477E] to-[#E11D74] text-white font-label text-[13px] font-semibold inline-flex items-center gap-1.5 shadow-[0_8px_20px_-4px_rgba(225,29,116,0.45)] cursor-pointer shrink-0"
            >
              <span>Book Shari</span>
              <MaterialIcon name="arrow_forward" className="text-[16px]" />
            </button>
          </div>
        </main>

        <KidsBottomNavigation
          currentRoute="/kids/concerts"
          onNavigate={onNavigate}
        />
      </div>
    )
  }

  return (
    <div className="min-h-[100dvh] w-full max-w-[430px] sm:max-w-[480px] overflow-x-hidden mx-auto bg-gradient-to-b from-[#FDF2F8] via-[#FAF7FC] to-white flex flex-col relative pb-28">
      <KidsHeader title="Kids Concerts" onNavigate={onNavigate} />

      <main className="flex flex-col gap-4 px-page-margin pt-2">
        {KIDS_CONCERTS.map((concert) => (
          <article
            key={concert.id}
            onClick={() => {
              setSelectedId(concert.id)
              setActiveTab('overview')
            }}
            className="relative h-[220px] rounded-[24px] overflow-hidden bg-kids-dark shadow-[0_12px_28px_-10px_rgba(26,24,34,0.22)] cursor-pointer group"
          >
            <img
              src={concert.image}
              alt={concert.imageAlt}
              className="w-full h-full object-cover object-top scale-[1.05] group-hover:scale-[1.08] transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#1A1822]/90 via-[#1A1822]/30 to-transparent" />

            <span className="absolute top-3.5 left-3.5 px-3 py-1 rounded-full bg-white/95 text-kids-dark font-label text-[11px] font-semibold shadow-xs">
              {concert.dateLabel ?? concert.eyebrow}
            </span>

            <div className="absolute bottom-3.5 left-4 right-4 flex items-end justify-between gap-3">
              <div className="min-w-0 flex-1">
                <h2 className="font-title text-[18px] font-bold text-white leading-tight line-clamp-2">
                  {concert.title}
                </h2>
                <p className="font-body text-[12px] text-white/80 line-clamp-1 mt-0.5">
                  {concert.location ?? concert.summary}
                </p>
              </div>
              <span className="inline-flex items-center gap-1.5 pl-3 pr-1.5 py-1.5 rounded-full bg-white text-kids-dark font-label text-[11px] font-semibold shadow-sm shrink-0">
                <span>Details</span>
                <span className="w-5 h-5 rounded-full bg-gradient-to-r from-[#FF7A59] to-[#E11D74] text-white flex items-center justify-center">
                  <MaterialIcon name="arrow_forward" className="text-[12px]" />
                </span>
              </span>
            </div>
          </article>
        ))}

        <BookingCTA
          title="Interested in a Children's Concert?"
          subtitle="Book Shari directly for festivals, Canada Day, libraries, or private events."
          buttonLabel="Book Shari"
          programInterest="Children's Concerts"
          onNavigate={onNavigate}
        />
      </main>

      <KidsBottomNavigation
        currentRoute="/kids/concerts"
        onNavigate={onNavigate}
      />
    </div>
  )
}
