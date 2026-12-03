import React, { useState } from 'react'
import type { AppRoute, NavigateFn } from '../../types'
import {
  KIDS_CONCERTS,
  KIDS_IMAGES,
  KIDS_SONGS,
  KIDS_VIDEOS,
} from '../../data/kidsData'
import { MaterialIcon } from '../../components/ui/MaterialIcon'
import { KidsBottomNavigation } from '../../components/kids/KidsBottomNavigation'
import { KidsSectionHeader } from '../../components/kids/KidsSectionHeader'
import { BookingCTA } from '../../components/kids/BookingCTA'

interface KidsHomePageProps {
  onNavigate: NavigateFn
}

const CATEGORY_PILLS: Array<{ id: string; label: string; icon: string; route?: AppRoute }> = [
  { id: 'all', label: 'All', icon: 'apps' },
  { id: 'concerts', label: 'Concerts', icon: 'mic', route: '/kids/concerts' },
  { id: 'preschool', label: 'Preschool', icon: 'toys', route: '/kids/preschool' },
  { id: 'programs', label: 'Programs', icon: 'groups', route: '/kids/programs' },
  { id: 'lessons', label: 'Lessons', icon: 'piano', route: '/kids/lessons' },
  { id: 'theatre', label: 'Theatre', icon: 'theater_comedy', route: '/kids/theatre' },
  { id: 'gallery', label: 'Gallery', icon: 'photo_library', route: '/kids/gallery' },
]

const EXPLORE_CARDS = [
  {
    route: '/kids/concerts' as const,
    title: 'Kids Concerts',
    subtitle: 'Family & Festival Shows',
    icon: 'celebration',
    bgClass: 'bg-[#FCE7F3]',
    iconColor: 'text-[#E11D74]',
  },
  {
    route: '/kids/programs' as const,
    title: 'Music Programs',
    subtitle: 'Toddle Tunes & More',
    icon: 'groups',
    bgClass: 'bg-[#FEF3C7]',
    iconColor: 'text-[#D97706]',
  },
  {
    route: '/kids/preschool' as const,
    title: 'Preschool Music',
    subtitle: 'Babies & Toddlers',
    icon: 'child_care',
    bgClass: 'bg-[#E0F2FE]',
    iconColor: 'text-[#0284C7]',
  },
  {
    route: '/kids/instruments' as const,
    title: 'Instruments',
    subtitle: 'Piano, Ukulele & Drums',
    icon: 'piano',
    bgClass: 'bg-[#F3E8FF]',
    iconColor: 'text-[#7C3AED]',
  },
  {
    route: '/kids/lessons' as const,
    title: 'Music Lessons',
    subtitle: '9 Instruments & Drama',
    icon: 'school',
    bgClass: 'bg-[#FEF3C7]',
    iconColor: 'text-[#D97706]',
  },
  {
    route: '/kids/theatre' as const,
    title: 'Musical Theatre',
    subtitle: 'Dinosaur Rock & Plays',
    icon: 'theater_comedy',
    bgClass: 'bg-[#FCE7F3]',
    iconColor: 'text-[#E11D74]',
  },
  {
    route: '/kids/gallery' as const,
    title: 'Student Gallery',
    subtitle: 'Performances & Photos',
    icon: 'photo_library',
    bgClass: 'bg-[#F3E8FF]',
    iconColor: 'text-[#7C3AED]',
  },
  {
    route: '/kids/educators' as const,
    title: 'Parents & Teachers',
    subtitle: 'Classroom Resources',
    icon: 'menu_book',
    bgClass: 'bg-[#E0F2FE]',
    iconColor: 'text-[#0284C7]',
  },
]

export const KidsHomePage: React.FC<KidsHomePageProps> = ({ onNavigate }) => {
  const [searchQuery, setSearchQuery] = useState('')
  const [activeCategory, setActiveCategory] = useState('all')
  const [showFilters, setShowFilters] = useState(false)
  const [contentFilter, setContentFilter] = useState<
    'all' | 'songs' | 'videos' | 'activities'
  >('all')
  const [ageFilter, setAgeFilter] = useState<
    'all' | 'babies' | 'preschool' | 'kids'
  >('all')

  const hasActiveFilter = contentFilter !== 'all' || ageFilter !== 'all'
  const upcomingConcert = KIDS_CONCERTS[0]
  const q = searchQuery.trim().toLowerCase()

  const filteredSongs = q
    ? KIDS_SONGS.filter(
        (s) =>
          s.title.toLowerCase().includes(q) ||
          s.category.toLowerCase().includes(q),
      )
    : KIDS_SONGS.slice(0, 4)

  const filteredVideos = q
    ? KIDS_VIDEOS.filter(
        (v) =>
          v.title.toLowerCase().includes(q) ||
          v.category.toLowerCase().includes(q),
      )
    : KIDS_VIDEOS.slice(0, 4)

  const ageKeywords: Record<string, string[]> = {
    babies: ['babies', 'toddle', 'preschool'],
    preschool: ['preschool', 'babies', 'toddle', 'instruments'],
    kids: ['concerts', 'lessons', 'theatre', 'gallery', 'instruments'],
  }

  const filteredExplore = EXPLORE_CARDS.filter((c) => {
    const matchesSearch =
      !q ||
      c.title.toLowerCase().includes(q) ||
      c.subtitle.toLowerCase().includes(q)
    const matchesAge =
      ageFilter === 'all' ||
      ageKeywords[ageFilter].some(
        (kw) =>
          c.title.toLowerCase().includes(kw) ||
          c.subtitle.toLowerCase().includes(kw),
      )
    return matchesSearch && matchesAge
  })

  return (
    <div className="min-h-[100dvh] w-full max-w-[430px] sm:max-w-[480px] overflow-x-hidden mx-auto bg-gradient-to-b from-[#FDF2F8] via-[#FAF7FC] to-white flex flex-col relative pb-28">
      {/* Top Profile & Mode Header */}
      <header className="flex items-center justify-between gap-3 px-page-margin pt-gutter-lg pb-3">
        <div className="flex items-center gap-2.5 min-w-0 flex-1">
          <img
            src={KIDS_IMAGES.shariCaricature}
            alt="Shari Tallon"
            className="w-10 h-10 rounded-full object-cover object-top border-2 border-white shadow-sm shrink-0"
          />
          <div className="min-w-0 flex-1">
            <p className="font-body text-[11px] text-[#6B6678] leading-tight">
              Welcome to
            </p>
            <p className="font-title text-[13px] font-semibold text-kids-dark flex items-center gap-1 min-w-0">
              <MaterialIcon
                name="music_note"
                className="text-[14px] text-[#E11D74] shrink-0"
              />
              <span className="truncate">Shari&apos;s Kids World</span>
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => onNavigate('/choose')}
            aria-label="Switch App Mode"
            className="h-9 px-2.5 rounded-full bg-white shadow-[0_2px_10px_rgba(26,24,34,0.06)] border border-[#F0EAF2] inline-flex items-center gap-1 text-kids-dark font-label text-[11px] font-semibold cursor-pointer"
          >
            <MaterialIcon
              name="swap_horiz"
              className="text-[15px] text-[#E11D74] shrink-0"
            />
            <span>Mode</span>
          </button>
          <button
            type="button"
            onClick={() => onNavigate('/kids/educators')}
            aria-label="Parents and Educators"
            className="w-9 h-9 rounded-full bg-white shadow-[0_2px_10px_rgba(26,24,34,0.06)] border border-[#F0EAF2] flex items-center justify-center text-kids-dark cursor-pointer"
          >
            <MaterialIcon name="menu_book" className="text-[17px]" />
          </button>
        </div>
      </header>

      <main className="flex flex-col gap-5 px-page-margin pt-1">
        {/* Pill Search Bar */}
        <div className="flex items-center gap-2 bg-white rounded-full pl-4 pr-1.5 py-1.5 shadow-[0_6px_20px_-6px_rgba(26,24,34,0.08)] border border-[#F0EAF2]">
          <MaterialIcon
            name="search"
            className="text-[20px] text-[#6B6678] shrink-0"
          />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search songs, videos, programs..."
            className="flex-1 min-w-0 bg-transparent text-[13px] font-body text-kids-dark placeholder:text-[#8E889B] focus:outline-none"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              aria-label="Clear search"
              className="w-8 h-8 rounded-full bg-[#F5F2F7] text-kids-dark flex items-center justify-center shrink-0 cursor-pointer"
            >
              <MaterialIcon name="close" className="text-[16px]" />
            </button>
          )}
          <button
            type="button"
            onClick={() => setShowFilters((prev) => !prev)}
            aria-label="Filter content"
            aria-expanded={showFilters}
            className={`w-9 h-9 rounded-full flex items-center justify-center shrink-0 cursor-pointer transition-colors relative ${
              showFilters || hasActiveFilter
                ? 'bg-[#E11D74] text-white'
                : 'bg-kids-dark text-white'
            }`}
          >
            <MaterialIcon name="tune" className="text-[16px]" />
          </button>
        </div>

        {/* Filter Panel */}
        {showFilters && (
          <section className="rounded-[22px] bg-white p-4 shadow-[0_10px_28px_-6px_rgba(26,24,34,0.12)] border border-[#F0EAF2] flex flex-col gap-3.5">
            <div className="flex items-center justify-between">
              <h3 className="font-title text-[14px] font-bold text-kids-dark">
                Filter Content
              </h3>
              {hasActiveFilter && (
                <button
                  type="button"
                  onClick={() => {
                    setContentFilter('all')
                    setAgeFilter('all')
                  }}
                  className="font-label text-[12px] font-semibold text-[#E11D74] cursor-pointer"
                >
                  Reset
                </button>
              )}
            </div>

            <div className="flex flex-col gap-1.5">
              <span className="font-label text-[11px] font-semibold text-[#6B6678] uppercase tracking-wider">
                Content Type
              </span>
              <div className="flex flex-wrap gap-1.5">
                {(
                  [
                    { id: 'all', label: 'All' },
                    { id: 'songs', label: 'Songs' },
                    { id: 'videos', label: 'Videos' },
                    { id: 'activities', label: 'Activities' },
                  ] as const
                ).map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setContentFilter(opt.id)}
                    className={`px-3 py-1.5 rounded-full text-[12px] font-label font-medium cursor-pointer transition-all ${
                      contentFilter === opt.id
                        ? 'bg-kids-dark text-white'
                        : 'bg-[#FDF7FA] text-kids-dark border border-[#F0EAF2]'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex flex-col gap-1.5">
              <span className="font-label text-[11px] font-semibold text-[#6B6678] uppercase tracking-wider">
                Age Group
              </span>
              <div className="flex flex-wrap gap-1.5">
                {(
                  [
                    { id: 'all', label: 'All Ages' },
                    { id: 'babies', label: 'Babies & Toddlers' },
                    { id: 'preschool', label: 'Preschool' },
                    { id: 'kids', label: 'Kids & Family' },
                  ] as const
                ).map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setAgeFilter(opt.id)}
                    className={`px-3 py-1.5 rounded-full text-[12px] font-label font-medium cursor-pointer transition-all ${
                      ageFilter === opt.id
                        ? 'bg-[#E11D74] text-white'
                        : 'bg-[#FDF7FA] text-kids-dark border border-[#F0EAF2]'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            <button
              type="button"
              onClick={() => setShowFilters(false)}
              className="w-full py-2 rounded-full bg-kids-dark text-white font-label text-[12px] font-semibold cursor-pointer"
            >
              Done
            </button>
          </section>
        )}

        {/* Category Filter Pills */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1 -mx-page-margin px-page-margin no-scrollbar">
          {CATEGORY_PILLS.map((pill) => {
            const isActive = activeCategory === pill.id
            return (
              <button
                key={pill.id}
                type="button"
                onClick={() => {
                  setActiveCategory(pill.id)
                  if (pill.route) {
                    onNavigate(pill.route)
                  }
                }}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-[12px] font-label font-medium whitespace-nowrap shrink-0 transition-all cursor-pointer ${
                  isActive
                    ? 'bg-kids-dark text-white shadow-sm'
                    : 'bg-white text-kids-dark border border-[#F0EAF2]'
                }`}
              >
                <MaterialIcon
                  name={pill.icon}
                  className={`text-[15px] ${
                    isActive ? 'text-[#FF7A59]' : 'text-[#E11D74]'
                  }`}
                />
                <span>{pill.label}</span>
              </button>
            )
          })}
        </div>

        {/* Featured Hero Overlay Card */}
        {!q && contentFilter === 'all' && ageFilter === 'all' && (
          <section
            onClick={() =>
              onNavigate('/kids/concerts', { concertId: upcomingConcert.id })
            }
            className="relative h-[230px] rounded-[26px] overflow-hidden shadow-[0_14px_34px_-10px_rgba(26,24,34,0.25)] cursor-pointer group"
          >
            <img
              src={upcomingConcert.image}
              alt={upcomingConcert.imageAlt}
              className="w-full h-full object-cover object-top group-hover:scale-[1.03] transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#1A1822]/90 via-[#1A1822]/35 to-transparent" />

            {/* Top Floating Pills */}
            <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between">
              <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-white/95 text-kids-dark font-label text-[11px] font-semibold shadow-sm">
                <MaterialIcon
                  name="bolt"
                  className="text-[14px] text-[#E11D74]"
                  filled
                />
                Featured Concert
              </span>
              <span className="w-9 h-9 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center text-white">
                <MaterialIcon name="music_note" className="text-[18px]" />
              </span>
            </div>

            {/* Bottom Content & CTA Pill */}
            <div className="absolute bottom-3.5 left-4 right-4 flex items-end justify-between gap-3">
              <div className="min-w-0 flex-1">
                <h2 className="font-title text-[20px] font-bold text-white leading-tight line-clamp-2">
                  {upcomingConcert.title}
                </h2>
                <p className="font-body text-[12px] text-white/85 flex items-center gap-1 mt-1 truncate">
                  <MaterialIcon name="event" className="text-[13px]" />
                  <span>
                    {upcomingConcert.dateLabel || 'Family & Festival Concerts'}
                  </span>
                </p>
              </div>
              <span className="inline-flex items-center gap-2 pl-3.5 pr-1.5 py-1.5 rounded-full bg-white text-kids-dark font-label text-[12px] font-semibold shadow-md shrink-0">
                <span>Explore</span>
                <span className="w-6 h-6 rounded-full bg-gradient-to-r from-[#FF7A59] to-[#E11D74] text-white flex items-center justify-center">
                  <MaterialIcon name="arrow_forward" className="text-[14px]" />
                </span>
              </span>
            </div>
          </section>
        )}

        {/* Featured Children's Songs */}
        {(contentFilter === 'all' || contentFilter === 'songs') && (
          <section className="flex flex-col gap-2.5">
            <KidsSectionHeader
              title="Featured Songs"
              actionLabel="See all"
              onAction={() => onNavigate('/kids/songs')}
            />
            <div className="flex gap-3 overflow-x-auto pb-1 -mx-page-margin px-page-margin no-scrollbar">
              {filteredSongs.map((song) => (
                <button
                  key={song.id}
                  type="button"
                  onClick={() => onNavigate('/kids/songs')}
                  className="w-[156px] shrink-0 rounded-[22px] bg-white p-2 shadow-[0_6px_20px_-6px_rgba(26,24,34,0.08)] border border-[#F0EAF2] text-left flex flex-col gap-2 cursor-pointer"
                >
                  <div className="relative h-[108px] w-full rounded-[16px] overflow-hidden">
                    <img
                      src={song.artwork}
                      alt={song.title}
                      className="w-full h-full object-cover object-top"
                    />
                    <span className="absolute top-2 right-2 w-7 h-7 rounded-full bg-white/90 text-[#E11D74] flex items-center justify-center shadow-xs">
                      <MaterialIcon
                        name="play_arrow"
                        className="text-[16px]"
                        filled
                      />
                    </span>
                  </div>
                  <div className="px-1 pb-1">
                    <p className="font-title text-[13px] font-semibold text-kids-dark line-clamp-1">
                      {song.title}
                    </p>
                    <p className="font-body text-[11px] text-[#6B6678] line-clamp-1">
                      {song.category}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          </section>
        )}

        {/* Children's Music Videos */}
        {(contentFilter === 'all' || contentFilter === 'videos') && (
          <section className="flex flex-col gap-2.5">
            <KidsSectionHeader
              title="Shari's World Videos"
              actionLabel="See all"
              onAction={() => onNavigate('/kids/videos')}
            />
            <div className="flex gap-3 overflow-x-auto pb-1 -mx-page-margin px-page-margin no-scrollbar">
              {filteredVideos.map((video) => (
                <button
                  key={video.id}
                  type="button"
                  onClick={() =>
                    onNavigate('/kids/videos', { videoId: video.id })
                  }
                  className="w-[186px] shrink-0 rounded-[22px] bg-white p-2 shadow-[0_6px_20px_-6px_rgba(26,24,34,0.08)] border border-[#F0EAF2] text-left flex flex-col gap-2 cursor-pointer"
                >
                  <div className="relative h-[106px] w-full rounded-[16px] overflow-hidden">
                    <img
                      src={video.thumbnail}
                      alt={video.title}
                      className="w-full h-full object-cover object-top"
                    />
                    <div className="absolute inset-0 bg-black/20 flex items-center justify-center">
                      <span className="w-9 h-9 rounded-full bg-gradient-to-r from-[#FF7A59] to-[#E11D74] text-white flex items-center justify-center shadow-md">
                        <MaterialIcon
                          name="play_arrow"
                          className="text-[20px]"
                          filled
                        />
                      </span>
                    </div>
                  </div>
                  <div className="px-1 pb-1">
                    <p className="font-title text-[13px] font-semibold text-kids-dark line-clamp-1">
                      {video.title}
                    </p>
                    <p className="font-body text-[11px] text-[#E11D74] font-medium line-clamp-1">
                      {video.category}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          </section>
        )}

        {/* Explore All Music Programs & Activities */}
        {(contentFilter === 'all' || contentFilter === 'activities') && (
          <section className="flex flex-col gap-2.5">
            <KidsSectionHeader title="Explore Music & Activities" />
            <div className="grid grid-cols-2 gap-3">
              {filteredExplore.map((item) => (
                <button
                  key={item.route}
                  type="button"
                  onClick={() => onNavigate(item.route)}
                  className="p-3.5 rounded-[22px] bg-white shadow-[0_6px_20px_-6px_rgba(26,24,34,0.08)] border border-[#F0EAF2] flex items-center gap-3 text-left cursor-pointer active:scale-[0.98] transition-transform"
                >
                  <span
                    className={`w-10 h-10 rounded-[14px] ${item.bgClass} ${item.iconColor} flex items-center justify-center shrink-0`}
                  >
                    <MaterialIcon name={item.icon} className="text-[20px]" />
                  </span>
                  <div className="min-w-0">
                    <p className="font-title text-[13px] font-semibold text-kids-dark leading-tight line-clamp-1">
                      {item.title}
                    </p>
                    <p className="font-body text-[11px] text-[#6B6678] line-clamp-1 mt-0.5">
                      {item.subtitle}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          </section>
        )}

        <BookingCTA
          title="Book a Music Program"
          subtitle="Enquire about Preschool Music, Group Classes, Private Lessons, or Kids Concerts."
          buttonLabel="Book Now"
          onNavigate={onNavigate}
        />
      </main>

      <KidsBottomNavigation
        currentRoute="/kids"
        onNavigate={onNavigate}
      />
    </div>
  )
}
