import React from 'react'
import type { KidsSongItem } from '../../types'
import { MaterialIcon } from '../ui/MaterialIcon'

interface KidsSongCardProps {
  song: KidsSongItem
  isLiked: boolean
  onToggleLike: (id: string) => void
  onWatchVideo?: (videoId: string) => void
}

export const KidsSongCard: React.FC<KidsSongCardProps> = ({
  song,
  isLiked,
  onToggleLike,
  onWatchVideo,
}) => {
  return (
    <article className="rounded-xl bg-white p-gutter-md shadow-xs border border-outline-variant/20 flex items-center gap-gutter-md">
      <img
        src={song.artwork}
        alt={song.title}
        className="w-14 h-14 rounded-lg object-cover shrink-0 bg-kids-yellow/40"
        loading="lazy"
      />
      <div className="min-w-0 flex-1">
        <h3 className="font-title text-title-sm text-kids-text truncate">
          {song.title}
        </h3>
        <span className="font-body text-body-sm text-on-surface-variant truncate block">
          {song.category}
        </span>
      </div>
      <div className="flex items-center gap-1.5 shrink-0">
        <button
          type="button"
          onClick={() => onToggleLike(song.id)}
          aria-label={isLiked ? `Remove ${song.title} from favourites` : `Favourite ${song.title}`}
          className="w-9 h-9 rounded-full bg-kids-pink/60 text-on-kids-pink flex items-center justify-center cursor-pointer"
        >
          <MaterialIcon
            name={isLiked ? 'favorite' : 'favorite_border'}
            className="text-[18px]"
            filled={isLiked}
          />
        </button>
        {song.videoId && onWatchVideo ? (
          <button
            type="button"
            onClick={() => onWatchVideo(song.videoId!)}
            aria-label={`Watch ${song.title} video`}
            className="w-9 h-9 rounded-full bg-primary text-on-primary flex items-center justify-center cursor-pointer"
          >
            <MaterialIcon name="play_arrow" className="text-[20px]" filled />
          </button>
        ) : (
          song.youtubeUrl && (
            <a
              href={song.youtubeUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Open ${song.title} on YouTube`}
              className="w-9 h-9 rounded-full bg-kids-mint text-on-kids-mint flex items-center justify-center"
            >
              <MaterialIcon name="open_in_new" className="text-[16px]" />
            </a>
          )
        )}
      </div>
    </article>
  )
}
