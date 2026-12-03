import React from 'react'
import type { NavigateFn } from '../../types'
import { useAppState } from '../../context/useAppState'
import { MaterialIcon } from '../../components/ui/MaterialIcon'

interface NowPlayingPageProps {
  onNavigate: NavigateFn
}

function formatTime(totalSec: number): string {
  const mins = Math.floor(totalSec / 60)
  const secs = totalSec % 60
  return `${mins}:${secs.toString().padStart(2, '0')}`
}

export const NowPlayingPage: React.FC<NowPlayingPageProps> = ({ onNavigate }) => {
  const {
    currentTrack,
    isPlaying,
    progressSec,
    togglePlayPause,
    nextTrack,
    prevTrack,
    seekTo,
    likedTrackIds,
    toggleLikeTrack,
    sleepTimerMin,
    setSleepTimerMin,
    isShuffle,
    isRepeat,
    toggleShuffle,
    toggleRepeat,
    playbackError,
  } = useAppState()

  const isLiked = likedTrackIds.includes(currentTrack.id)
  const remainingSec = Math.max(0, currentTrack.durationSec - progressSec)
  const progressPct = Math.min(100, (progressSec / currentTrack.durationSec) * 100)

  const cycleSleepTimer = () => {
    const steps = [null, 15, 30, 60]
    const next = steps[(steps.indexOf(sleepTimerMin) + 1) % steps.length]
    setSleepTimerMin(next)
  }

  return (
    <main className="min-h-[100dvh] w-full max-w-[430px] sm:max-w-[480px] overflow-x-hidden mx-auto bg-gradient-to-b from-primary-deep to-primary text-on-primary flex flex-col justify-between px-page-margin py-section">
      {/* Top Controls */}
      <header className="flex items-center justify-between">
        <button
          type="button"
          onClick={() => onNavigate('/music')}
          aria-label="Minimize player"
          className="w-10 h-10 rounded-full flex items-center justify-center text-on-primary cursor-pointer"
        >
          <MaterialIcon name="keyboard_arrow_down" className="text-[26px]" />
        </button>
        <span className="font-label text-label-md">Now Playing</span>
        <span className="w-10 h-10" />
      </header>

      {/* Circular Album Artwork */}
      <section className="flex flex-col items-center text-center gap-gutter-lg sm:gap-section my-auto">
        <div className="w-44 h-44 sm:w-56 sm:h-56 rounded-full bg-surface-container shadow-lg p-gutter-sm flex items-center justify-center">
          <div className="w-full h-full rounded-full bg-gradient-to-tr from-soft-lavender via-kids-mint to-warm-pink overflow-hidden flex flex-col items-center justify-center text-primary gap-gutter-xs">
            {currentTrack.coverImage ? (
              <img
                src={currentTrack.coverImage}
                alt={currentTrack.title}
                className="w-full h-full object-cover"
              />
            ) : (
              <>
                <MaterialIcon name={currentTrack.icon} className="text-[64px]" />
                <span className="font-label text-label-sm text-on-soft-lavender">
                  Original Artwork
                </span>
              </>
            )}
          </div>
        </div>

        <div className="flex flex-col gap-gutter-xs">
          <h1 className="font-headline text-headline-lg text-on-primary">
            {currentTrack.title}
          </h1>
          <p className="font-body text-body-md text-on-primary/90">
            {currentTrack.artist}
          </p>
          {playbackError && (
            <p role="alert" className="font-body text-body-sm text-warm-pink">
              {playbackError}
            </p>
          )}
        </div>

        {/* Scrubber */}
        <div className="w-full flex flex-col gap-gutter-xs">
          <div
            role="slider"
            aria-label="Track progress"
            aria-valuemin={0}
            aria-valuemax={currentTrack.durationSec}
            aria-valuenow={progressSec}
            tabIndex={0}
            onClick={(e) => {
              const rect = e.currentTarget.getBoundingClientRect()
              const ratio = (e.clientX - rect.left) / rect.width
              seekTo(Math.round(ratio * currentTrack.durationSec))
            }}
            className="w-full h-1.5 rounded-full bg-surface-container/30 relative flex items-center cursor-pointer"
          >
            <div
              className="h-1.5 rounded-full bg-surface-container"
              style={{ width: `${progressPct}%` }}
            />
            <span className="w-3.5 h-3.5 rounded-full bg-surface-container shadow-sm -ml-1.5" />
          </div>
          <div className="flex items-center justify-between font-label text-label-sm tabular-nums text-on-primary">
            <span>{formatTime(progressSec)}</span>
            <span>-{formatTime(remainingSec)}</span>
          </div>
        </div>

        {/* Transport Controls */}
        <div className="flex items-center justify-between w-full px-gutter-sm">
          <button
            type="button"
            onClick={toggleShuffle}
            aria-label="Shuffle"
            className={`w-10 h-10 rounded-full flex items-center justify-center cursor-pointer ${
              isShuffle ? 'text-kids-yellow' : 'text-on-primary/70'
            }`}
          >
            <MaterialIcon name="shuffle" className="text-[22px]" />
          </button>
          <button
            type="button"
            onClick={prevTrack}
            aria-label="Previous track"
            className="w-12 h-12 rounded-full flex items-center justify-center cursor-pointer"
          >
            <MaterialIcon name="skip_previous" className="text-[30px]" filled />
          </button>
          <button
            type="button"
            onClick={togglePlayPause}
            aria-label={isPlaying ? 'Pause' : 'Play'}
            className="w-16 h-16 rounded-full bg-surface-container text-primary shadow-md flex items-center justify-center cursor-pointer active:scale-95 transition-transform"
          >
            <MaterialIcon
              name={isPlaying ? 'pause' : 'play_arrow'}
              className="text-[34px]"
              filled
            />
          </button>
          <button
            type="button"
            onClick={nextTrack}
            aria-label="Next track"
            className="w-12 h-12 rounded-full flex items-center justify-center cursor-pointer"
          >
            <MaterialIcon name="skip_next" className="text-[30px]" filled />
          </button>
          <button
            type="button"
            onClick={toggleRepeat}
            aria-label="Repeat"
            className={`w-10 h-10 rounded-full flex items-center justify-center cursor-pointer ${
              isRepeat ? 'text-kids-yellow' : 'text-on-primary/70'
            }`}
          >
            <MaterialIcon name="repeat" className="text-[22px]" />
          </button>
        </div>

        {/* Action Pills */}
        <div className="flex items-center justify-center gap-gutter-sm flex-wrap">
          <button
            type="button"
            onClick={cycleSleepTimer}
            className="inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-sm rounded-full bg-primary-deep text-on-primary-deep cursor-pointer"
          >
            <MaterialIcon name="bedtime" className="text-[16px]" />
            <span className="font-label text-label-md">
              {sleepTimerMin ? `${sleepTimerMin}m Timer` : 'Sleep Timer'}
            </span>
          </button>
          <button
            type="button"
            onClick={() => toggleLikeTrack(currentTrack.id)}
            className="inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-sm rounded-full bg-primary-deep text-on-primary-deep cursor-pointer"
          >
            <MaterialIcon
              name={isLiked ? 'favorite' : 'favorite_border'}
              className={`text-[16px] ${isLiked ? 'text-warm-pink' : ''}`}
              filled={isLiked}
            />
            <span className="font-label text-label-md">
              {isLiked ? 'Favourited' : 'Favourite'}
            </span>
          </button>
        </div>
      </section>

      {/* Bottom Waveform */}
      <footer className="flex items-center justify-center gap-1.5 h-10" aria-hidden="true">
        <span className="w-1 h-3 rounded-full bg-surface-container opacity-40" />
        <span className="w-1 h-6 rounded-full bg-surface-container opacity-70" />
        <span className="w-1 h-4 rounded-full bg-surface-container opacity-50" />
        <span className="w-1 h-8 rounded-full bg-surface-container opacity-90" />
        <span className="w-1 h-5 rounded-full bg-surface-container opacity-65" />
        <span className="w-1 h-9 rounded-full bg-surface-container" />
        <span className="w-1 h-6 rounded-full bg-surface-container opacity-75" />
        <span className="w-1 h-10 rounded-full bg-surface-container" />
        <span className="w-1 h-5 rounded-full bg-surface-container opacity-65" />
        <span className="w-1 h-7 rounded-full bg-surface-container opacity-85" />
        <span className="w-1 h-4 rounded-full bg-surface-container opacity-50" />
        <span className="w-1 h-6 rounded-full bg-surface-container opacity-70" />
        <span className="w-1 h-3 rounded-full bg-surface-container opacity-40" />
      </footer>
    </main>
  )
}
