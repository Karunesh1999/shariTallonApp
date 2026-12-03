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
    <div className="min-h-[100dvh] w-full max-w-[430px] sm:max-w-[480px] overflow-x-hidden mx-auto bg-gradient-to-b from-[#FDF2F8] via-[#FAF7FC] to-white flex flex-col relative pb-28">
      <KidsHeader title="Kids Songs & Sing Along" onNavigate={onNavigate} />

      <main className="flex flex-col gap-4 px-page-margin pt-2">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setShowFavOnly(false)}
            className={`px-4 py-2 rounded-full font-label text-[12px] font-semibold cursor-pointer transition-all ${
              !showFavOnly
                ? 'bg-kids-dark text-white shadow-sm'
                : 'bg-white text-kids-dark border border-[#F0EAF2]'
            }`}
          >
            All Songs ({KIDS_SONGS.length})
          </button>
          <button
            type="button"
            onClick={() => setShowFavOnly(true)}
            className={`px-4 py-2 rounded-full font-label text-[12px] font-semibold inline-flex items-center gap-1.5 cursor-pointer transition-all ${
              showFavOnly
                ? 'bg-kids-dark text-white shadow-sm'
                : 'bg-white text-kids-dark border border-[#F0EAF2]'
            }`}
          >
            <MaterialIcon
              name="favorite"
              className={`text-[15px] ${showFavOnly ? 'text-[#FF7A59]' : 'text-[#E11D74]'}`}
              filled
            />
            <span>Favourites ({likedKidsSongIds.length})</span>
          </button>
        </div>

        {displayedSongs.length === 0 ? (
          <div className="rounded-[22px] bg-white p-6 text-center shadow-[0_6px_22px_-6px_rgba(26,24,34,0.08)] border border-[#F0EAF2]">
            <p className="font-body text-[13px] text-[#524E5E]">
              No favourite songs yet. Tap the heart icon on any song to save it.
            </p>
          </div>
        ) : (
          <div className="flex flex-col gap-3">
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
