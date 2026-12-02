import React from 'react'
import type { NavigateFn } from '../../types'
import { useAppState } from '../../context/useAppState'
import { MaterialIcon } from '../ui/MaterialIcon'

interface MiniPlayerProps {
  onNavigate: NavigateFn
}

export const MiniPlayer: React.FC<MiniPlayerProps> = ({ onNavigate }) => {
  const { currentTrack, isPlaying, togglePlayPause } = useAppState()

  return (
    <div className="mx-page-margin mb-gutter-sm rounded-full bg-primary text-on-primary px-gutter-lg py-gutter-sm shadow-md flex items-center justify-between gap-gutter-md">
      <button
        type="button"
        onClick={() => onNavigate('/now-playing')}
        className="flex items-center gap-gutter-md min-w-0 flex-1 text-left cursor-pointer"
      >
        <div className="w-9 h-9 rounded-full bg-soft-lavender text-primary flex items-center justify-center shrink-0">
          <MaterialIcon name="music_note" className="text-[18px]" />
        </div>
        <div className="flex flex-col min-w-0">
          <span className="font-label text-label-md truncate">{currentTrack.title}</span>
          <span className="font-body text-body-sm opacity-80 truncate">
            {currentTrack.artist}
          </span>
        </div>
      </button>

      <button
        type="button"
        onClick={togglePlayPause}
        aria-label={isPlaying ? 'Pause' : 'Play'}
        className="w-9 h-9 rounded-full bg-surface-container text-primary flex items-center justify-center shrink-0 cursor-pointer hover:opacity-95 active:scale-95 transition-transform"
      >
        <MaterialIcon
          name={isPlaying ? 'pause' : 'play_arrow'}
          className="text-[20px]"
          filled
        />
      </button>
    </div>
  )
}
