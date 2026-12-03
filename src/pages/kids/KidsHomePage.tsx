import React from 'react'
import type { NavigateFn } from '../../types'
import {
  KIDS_CONCERTS,
  KIDS_IMAGES,
  KIDS_SONGS,
  KIDS_VIDEOS,
} from '../../data/kidsData'
import { MaterialIcon } from '../../components/ui/MaterialIcon'
import { KidsBottomNavigation } from '../../components/kids/KidsBottomNavigation'
import { KidsSectionHeader } from '../../components/kids/KidsSectionHeader'

interface KidsHomePageProps {
  onNavigate: NavigateFn
}

const EXPLORE_CARDS = [
  {
    route: '/kids/concerts' as const,
    title: 'Kids Concerts',
    icon: 'celebration',
    bgClass: 'bg-kids-pink/70',
    textClass: 'text-on-kids-pink',
  },
  {
    route: '/kids/programs' as const,
    title: 'Music Programs',
    icon: 'groups',
    bgClass: 'bg-kids-yellow/70',
    textClass: 'text-on-kids-yellow',
  },
  {
    route: '/kids/preschool' as const,
    title: 'Preschool Music',
    icon: 'child_care',
    bgClass: 'bg-kids-mint/80',
    textClass: 'text-on-kids-mint',
  },
  {
    route: '/kids/instruments' as const,
    title: 'Instruments',
    icon: 'piano',
    bgClass: 'bg-kids-lavender/80',
    textClass: 'text-on-kids-lavender',
  },
  {
    route: '/kids/lessons' as const,
    title: 'Music Lessons',
    icon: 'school',
    bgClass: 'bg-kids-yellow/70',
    textClass: 'text-on-kids-yellow',
  },
  {
    route: '/kids/theatre' as const,
    title: 'Musical Theatre',
    icon: 'theater_comedy',
    bgClass: 'bg-kids-pink/70',
    textClass: 'text-on-kids-pink',
  },
  {
    route: '/kids/gallery' as const,
    title: 'Student Gallery',
    icon: 'photo_library',
    bgClass: 'bg-kids-lavender/80',
    textClass: 'text-on-kids-lavender',
  },
  {
    route: '/kids/educators' as const,
    title: 'Parents & Teachers',
    icon: 'menu_book',
    bgClass: 'bg-kids-mint/80',
    textClass: 'text-on-kids-mint',
  },
]

export const KidsHomePage: React.FC<KidsHomePageProps> = ({ onNavigate }) => {
  const upcomingConcert = KIDS_CONCERTS[0]
  const featuredSongs = KIDS_SONGS.slice(0, 3)
  const featuredVideos = KIDS_VIDEOS.slice(0, 3)

  return (
    <div className="min-h-[100dvh] w-full max-w-[430px] sm:max-w-[480px] overflow-x-hidden mx-auto bg-kids-bg flex flex-col relative pb-28">
      {/* Minimal Header */}
      <header className="flex items-center justify-between px-page-margin pt-gutter-lg pb-gutter-md">
        <button
          type="button"
          onClick={() => onNavigate('/choose')}
          className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-white shadow-xs text-kids-text font-label text-label-sm cursor-pointer"
        >
          <MaterialIcon name="swap_horiz" className="text-[16px] text-primary" />
          <span>Mode</span>
        </button>
        <span className="font-title text-title-sm text-kids-text">
          Shari&apos;s Kids World
        </span>
        <button
          type="button"
          onClick={() => onNavigate('/kids/educators')}
          aria-label="Parents and Educators"
          className="w-10 h-10 rounded-full bg-white shadow-xs flex items-center justify-center text-primary cursor-pointer"
        >
          <MaterialIcon name="menu_book" className="text-[20px]" />
        </button>
      </header>

      <main className="flex flex-col gap-section px-page-margin">
        {/* Clean Welcome Card */}
        <section className="rounded-xl bg-white p-gutter-lg shadow-xs border border-outline-variant/20 flex items-center gap-gutter-md">
          <img
            src={KIDS_IMAGES.shariCaricature}
            alt="Shari Tallon"
            className="w-16 h-16 rounded-full object-cover shrink-0 bg-kids-yellow/40"
          />
          <div className="min-w-0">
            <h1 className="font-title text-title-md text-kids-text leading-snug">
              Welcome to Shari&apos;s Kids World
            </h1>
            <p className="font-body text-body-sm text-on-surface-variant">
              Concerts, songs, preschool music &amp; lessons
            </p>
          </div>
        </section>

        {/* Upcoming Event */}
        <section className="flex flex-col gap-gutter-sm">
          <KidsSectionHeader
            title="Upcoming Event"
            actionLabel="All"
            onAction={() => onNavigate('/kids/concerts')}
          />
          <button
            type="button"
            onClick={() =>
              onNavigate('/kids/concerts', { concertId: upcomingConcert.id })
            }
            className="w-full text-left rounded-xl bg-kids-pink/55 p-gutter-md shadow-xs flex items-center gap-gutter-md cursor-pointer hover:opacity-95"
          >
            <img
              src={upcomingConcert.image}
              alt={upcomingConcert.imageAlt}
              className="w-16 h-16 rounded-lg object-cover object-top shrink-0 bg-white"
            />
            <div className="min-w-0 flex-1">
              <span className="font-label text-label-sm text-on-kids-pink block">
                {upcomingConcert.dateLabel}
              </span>
              <h3 className="font-title text-title-sm text-kids-text truncate">
                {upcomingConcert.title}
              </h3>
            </div>
            <MaterialIcon name="chevron_right" className="text-[20px] text-kids-text shrink-0" />
          </button>
        </section>

        {/* Featured Children's Music */}
        <section className="flex flex-col gap-gutter-sm">
          <KidsSectionHeader
            title="Children's Music"
            actionLabel="All"
            onAction={() => onNavigate('/kids/songs')}
          />
          <div className="flex gap-gutter-md overflow-x-auto pb-1 -mx-page-margin px-page-margin no-scrollbar">
            {featuredSongs.map((song) => (
              <button
                key={song.id}
                type="button"
                onClick={() => onNavigate('/kids/songs', { songId: song.id })}
                className="w-32 shrink-0 flex flex-col gap-1.5 text-left cursor-pointer"
              >
                <img
                  src={song.artwork}
                  alt={song.title}
                  className="w-32 h-32 rounded-xl object-cover shadow-xs bg-white"
                  loading="lazy"
                />
                <span className="font-title text-title-sm text-kids-text truncate">
                  {song.title}
                </span>
              </button>
            ))}
          </div>
        </section>

        {/* Music Videos */}
        <section className="flex flex-col gap-gutter-sm">
          <KidsSectionHeader
            title="Music Videos"
            actionLabel="All"
            onAction={() => onNavigate('/kids/videos')}
          />
          <div className="flex gap-gutter-md overflow-x-auto pb-1 -mx-page-margin px-page-margin no-scrollbar">
            {featuredVideos.map((vid) => (
              <button
                key={vid.id}
                type="button"
                onClick={() => onNavigate('/kids/videos', { videoId: vid.id })}
                className="w-40 shrink-0 flex flex-col gap-1.5 text-left cursor-pointer"
              >
                <div className="w-40 h-24 rounded-xl overflow-hidden relative shadow-xs bg-white">
                  <img
                    src={vid.thumbnail}
                    alt={vid.title}
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                  <span className="absolute inset-0 bg-black/20 flex items-center justify-center">
                    <MaterialIcon
                      name="play_circle"
                      className="text-[30px] text-white"
                      filled
                    />
                  </span>
                </div>
                <span className="font-title text-title-sm text-kids-text truncate">
                  {vid.title}
                </span>
              </button>
            ))}
          </div>
        </section>

        {/* Explore Grid */}
        <section className="flex flex-col gap-gutter-sm">
          <KidsSectionHeader title="Explore" />
          <div className="grid grid-cols-2 gap-gutter-sm">
            {EXPLORE_CARDS.map((card) => (
              <button
                key={card.route}
                type="button"
                onClick={() => onNavigate(card.route)}
                className={`rounded-xl ${card.bgClass} p-gutter-md shadow-xs flex items-center gap-2.5 text-left cursor-pointer hover:opacity-95`}
              >
                <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center shrink-0">
                  <MaterialIcon
                    name={card.icon}
                    className={`text-[20px] ${card.textClass}`}
                  />
                </div>
                <span className={`font-title text-title-sm ${card.textClass} leading-tight`}>
                  {card.title}
                </span>
              </button>
            ))}
          </div>
        </section>
      </main>

      <KidsBottomNavigation currentRoute="/kids" onNavigate={onNavigate} />
    </div>
  )
}
