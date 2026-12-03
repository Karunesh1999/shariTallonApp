import React from 'react'
import type { KidsVideoItem } from '../../types'
import { MaterialIcon } from '../ui/MaterialIcon'

interface KidsVideoCardProps {
  video: KidsVideoItem
  isActive?: boolean
  onSelect: (video: KidsVideoItem) => void
}

export const KidsVideoCard: React.FC<KidsVideoCardProps> = ({
  video,
  isActive = false,
  onSelect,
}) => {
  return (
    <button
      type="button"
      onClick={() => onSelect(video)}
      className={`w-full rounded-xl bg-white p-gutter-md shadow-sm flex items-center gap-gutter-md text-left cursor-pointer transition-all ${
        isActive ? 'ring-2 ring-primary' : 'border border-outline-variant/30 hover:opacity-95'
      }`}
    >
      <div className="w-24 h-16 rounded-lg bg-kids-lavender overflow-hidden relative shrink-0 flex items-center justify-center">
        <img
          src={video.thumbnail}
          alt={video.title}
          className="w-full h-full object-cover"
          loading="lazy"
        />
        <span className="absolute inset-0 bg-black/25 flex items-center justify-center">
          <MaterialIcon name="play_circle" className="text-[28px] text-white" filled />
        </span>
      </div>
      <div className="min-w-0 flex-1 flex flex-col gap-0.5">
        <span className="font-label text-label-sm text-primary truncate">
          {video.category}
        </span>
        <span className="font-title text-title-sm text-kids-text leading-snug">
          {video.title}
        </span>
      </div>
    </button>
  )
}
