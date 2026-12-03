import React, { useState } from 'react'
import type { NavigateFn } from '../../types'
import { KIDS_SONGS } from '../../data/kidsData'
import { useAppState } from '../../context/useAppState'
import { KidsHeader } from '../../components/kids/KidsHeader'
import { KidsBottomNavigation } from '../../components/kids/KidsBottomNavigation'
import { KidsSongCard } from '../../components/kids/KidsSongCard'
import { MaterialIcon } from '../../components/ui/MaterialIcon'

interface KidsSongsPageProps {
  onNavigate: NavigateFn
}

export const KidsSongsPage: React.FC<KidsSongsPageProps> = ({ onNavigate }) => {
  const { likedKidsSongIds, toggleLikeKidsSong } = useAppState()
  const [showFavOnly, setShowFavOnly] = useState(false)

  const displayedSongs = showFavOnly
    ? KIDS_SONGS.filter((s) => likedKidsSongIds.includes(s.id))
    : KIDS_SONGS

  return (
    <div className="min-h-[100dvh] w-full max-w-[430px] sm:max-w-[480px] overflow-x-hidden mx-auto bg-kids-bg flex flex-col relative pb-28">
      <KidsHeader
        title="Kids Songs & Sing Along"
        onNavigate={onNavigate}
        bgClass="bg-kids-yellow/60"
      />

      <main className="flex flex-col gap-gutter-lg px-page-margin pt-gutter-md">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setShowFavOnly(false)}
            className={`px-4 py-1.5 rounded-full font-label text-label-md cursor-pointer ${
              !showFavOnly
                ? 'bg-primary text-on-primary'
                : 'bg-white text-kids-text shadow-xs'
            }`}
          >
            All Songs ({KIDS_SONGS.length})
          </button>
          <button
            type="button"
            onClick={() => setShowFavOnly(true)}
            className={`px-4 py-1.5 rounded-full font-label text-label-md inline-flex items-center gap-1 cursor-pointer ${
              showFavOnly
                ? 'bg-primary text-on-primary'
                : 'bg-white text-kids-text shadow-xs'
            }`}
          >
            <MaterialIcon name="favorite" className="text-[16px]" filled />
            <span>Favourites ({likedKidsSongIds.length})</span>
          </button>
        </div>

        {displayedSongs.length === 0 ? (
          <div className="rounded-xl bg-white p-gutter-xl text-center shadow-sm">
            <p className="font-body text-body-md text-on-surface-variant">
              No favourite songs yet. Tap the heart icon on any song to save it.
            </p>
          </div>
        ) : (
          <div className="flex flex-col gap-gutter-md">
            {displayedSongs.map((song) => (
              <KidsSongCard
                key={song.id}
                song={song}
                isLiked={likedKidsSongIds.includes(song.id)}
                onToggleLike={toggleLikeKidsSong}
                onWatchVideo={(videoId) =>
                  onNavigate('/kids/videos', { videoId })
                }
              />
            ))}
          </div>
        )}
      </main>

      <KidsBottomNavigation currentRoute="/kids/songs" onNavigate={onNavigate} />
    </div>
  )
}
