import React, { useState } from 'react'
import type { NavigateFn } from '../../types'
import { RADIO_CHANNELS } from '../../data/musicData'
import { useAppState } from '../../context/useAppState'
import { MaterialIcon } from '../../components/ui/MaterialIcon'

interface RadioPlayerPageProps {
  onNavigate: NavigateFn
}

export const RadioPlayerPage: React.FC<RadioPlayerPageProps> = ({ onNavigate }) => {
  const {
    isPlaying,
    togglePlayPause,
    radioChannelId,
    setRadioChannelId,
    sleepTimerMin,
    setSleepTimerMin,
  } = useAppState()
  const [isFav, setIsFav] = useState(false)

  const currentChannel =
    RADIO_CHANNELS.find((c) => c.id === radioChannelId) ?? RADIO_CHANNELS[0]

  const cycleSleepTimer = () => {
    const steps = [null, 15, 30, 60]
    const next = steps[(steps.indexOf(sleepTimerMin) + 1) % steps.length]
    setSleepTimerMin(next)
  }

  return (
    <div className="min-h-screen w-full max-w-[390px] mx-auto bg-surface flex flex-col justify-between px-page-margin py-section">
      <header className="flex items-center justify-between">
        <button
          type="button"
          onClick={() => onNavigate('/music')}
          aria-label="Back"
          className="w-10 h-10 rounded-full bg-surface-container shadow-sm flex items-center justify-center text-on-surface cursor-pointer"
        >
          <MaterialIcon name="arrow_back" className="text-[22px]" />
        </button>
        <span className="font-label text-label-md text-primary uppercase tracking-wider">
          24/7 Radio
        </span>
        <button
          type="button"
          aria-label="Share radio"
          onClick={() => {
            if (navigator.share) {
              void navigator.share({
                title: 'Shari Tallon 24/7 Radio',
                url: 'https://sharitallonmusic.com',
              })
            }
          }}
          className="w-10 h-10 rounded-full bg-surface-container shadow-sm flex items-center justify-center text-on-surface cursor-pointer"
        >
          <MaterialIcon name="ios_share" className="text-[20px]" />
        </button>
      </header>

      <main className="flex flex-col gap-section my-auto py-gutter-lg">
        {/* Live Radio Hero Card */}
        <section className="rounded-xl bg-gradient-to-br from-primary-deep to-primary text-on-primary p-section shadow-md flex flex-col items-center text-center gap-gutter-lg">
          <span className="px-gutter-md py-gutter-xs rounded-full bg-surface-container text-primary font-label text-label-sm">
            ON AIR · CONTINUOUS STREAM
          </span>

          <div className="w-40 h-40 rounded-full bg-surface-container/20 flex items-center justify-center">
            <div className="w-28 h-28 rounded-full bg-surface-container text-primary flex items-center justify-center shadow-sm">
              <MaterialIcon name="radio" className="text-[52px]" />
            </div>
          </div>

          <div className="flex flex-col gap-gutter-xs">
            <h1 className="font-headline text-headline-lg">Shari Tallon Sanctuary</h1>
            <p className="font-body text-body-md opacity-90">
              Now Playing: {currentChannel.nowPlaying}
            </p>
            {sleepTimerMin && (
              <span className="font-label text-label-sm text-kids-yellow">
                Sleep timer: {sleepTimerMin} min
              </span>
            )}
          </div>

          <div className="flex items-center justify-center gap-gutter-lg w-full">
            <button
              type="button"
              onClick={cycleSleepTimer}
              aria-label="Sleep timer"
              className={`w-11 h-11 rounded-full flex items-center justify-center cursor-pointer ${
                sleepTimerMin ? 'bg-surface-container text-primary' : 'bg-surface-container/20'
              }`}
            >
              <MaterialIcon name="bedtime" className="text-[20px]" />
            </button>
            <button
              type="button"
              onClick={togglePlayPause}
              aria-label={isPlaying ? 'Pause radio' : 'Play radio'}
              className="w-16 h-16 rounded-full bg-surface-container text-primary flex items-center justify-center shadow-md cursor-pointer active:scale-95 transition-transform"
            >
              <MaterialIcon
                name={isPlaying ? 'pause' : 'play_arrow'}
                className="text-[32px]"
                filled
              />
            </button>
            <button
              type="button"
              onClick={() => setIsFav((prev) => !prev)}
              aria-label="Favorite station"
              className="w-11 h-11 rounded-full bg-surface-container/20 flex items-center justify-center cursor-pointer"
            >
              <MaterialIcon
                name="favorite"
                className={`text-[20px] ${isFav ? 'text-warm-pink' : ''}`}
                filled={isFav}
              />
            </button>
          </div>
        </section>

        {/* Station Channels */}
        <section className="flex flex-col gap-gutter-md">
          <h2 className="font-headline text-headline-md text-on-surface">
            Switch Channel
          </h2>
          <div className="grid grid-cols-2 gap-gutter-md">
            {RADIO_CHANNELS.map((channel) => {
              const active = channel.id === radioChannelId
              return (
                <button
                  key={channel.id}
                  type="button"
                  onClick={() => setRadioChannelId(channel.id)}
                  className={`rounded-xl ${channel.bgClass} p-gutter-lg flex flex-col gap-gutter-xs text-left cursor-pointer transition-all ${
                    active ? 'ring-2 ring-primary shadow-sm' : 'opacity-85 hover:opacity-100'
                  }`}
                >
                  <MaterialIcon name={channel.icon} className="text-[24px] text-primary" />
                  <span className={`font-body text-body-md ${channel.textClass}`}>
                    {channel.title}
                  </span>
                  <span className={`font-body text-body-sm ${channel.subTextClass}`}>
                    {active ? 'Active now' : channel.subtitle}
                  </span>
                </button>
              )
            })}
          </div>
        </section>
      </main>

      <footer className="text-center">
        <p className="font-body text-body-sm text-on-surface-variant">
          Curated 24/7 by Shari Tallon · Commercial-free
        </p>
      </footer>
    </div>
  )
}
