import React, { useState } from 'react'
import type { NavigateFn } from '../../types'
import { KIDS_VIDEOS } from '../../data/kidsData'
import { MaterialIcon } from '../../components/ui/MaterialIcon'

interface InteractiveVideosPageProps {
  onNavigate: NavigateFn
}

export const InteractiveVideosPage: React.FC<InteractiveVideosPageProps> = ({
  onNavigate,
}) => {
  const [activeVideo, setActiveVideo] = useState(KIDS_VIDEOS[0])
  const [isPlayingVideo, setIsPlayingVideo] = useState(false)
  const [isMobileFullscreen, setIsMobileFullscreen] = useState(false)
  const [rotationDeg, setRotationDeg] = useState(0)

  const isSideways = isMobileFullscreen && (rotationDeg === 90 || rotationDeg === 270)

  return (
    <div className="min-h-[100dvh] w-full max-w-[430px] sm:max-w-[480px] overflow-x-hidden mx-auto bg-surface flex flex-col relative pb-28">
      <header className="flex items-center justify-between px-page-margin pt-gutter-lg pb-gutter-md bg-kids-lavender">
        <button
          type="button"
          onClick={() => onNavigate('/kids')}
          aria-label="Back"
          className="w-10 h-10 rounded-full bg-surface-container shadow-sm flex items-center justify-center text-on-surface cursor-pointer"
        >
          <MaterialIcon name="arrow_back" className="text-[22px]" />
        </button>
        <h1 className="font-title text-title-md text-on-kids-lavender">
          Music Videos
        </h1>
        <span className="w-10 h-10" />
      </header>

      <main className="flex flex-col gap-section px-page-margin pt-gutter-lg">
        {/* Active Video Player Frame */}
        <section className="rounded-xl bg-surface-container p-gutter-md shadow-sm flex flex-col gap-gutter-md">
          <div
            className={
              isMobileFullscreen
                ? 'fixed inset-0 z-50 bg-black flex items-center justify-center overflow-hidden'
                : 'w-full aspect-video rounded-lg bg-gradient-to-br from-kids-mint to-kids-yellow overflow-hidden flex flex-col items-center justify-center gap-gutter-sm relative'
            }
          >
            {isPlayingVideo && activeVideo.videoUrl ? (
              <>
                <video
                  key={activeVideo.videoUrl}
                  src={activeVideo.videoUrl}
                  poster={activeVideo.coverImage}
                  controls
                  autoPlay
                  playsInline
                  style={
                    isMobileFullscreen && rotationDeg !== 0
                      ? { transform: `rotate(${rotationDeg}deg)` }
                      : undefined
                  }
                  className={
                    isMobileFullscreen
                      ? isSideways
                        ? 'w-[100dvh] h-[100vw] max-w-none object-contain bg-black transition-transform duration-200'
                        : 'w-full h-full object-contain bg-black transition-transform duration-200'
                      : 'w-full h-full object-cover [&:fullscreen]:object-contain bg-black'
                  }
                />
                <div className="absolute top-3 right-3 z-50 flex items-center gap-2">
                  {isMobileFullscreen && (
                    <>
                      <button
                        type="button"
                        onClick={() =>
                          setRotationDeg((prev) => (prev - 90 + 360) % 360)
                        }
                        aria-label="Rotate left"
                        className="w-9 h-9 rounded-full bg-black/60 text-white flex items-center justify-center hover:bg-black/80 cursor-pointer"
                      >
                        <MaterialIcon name="rotate_left" className="text-[20px]" />
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          setRotationDeg((prev) => (prev + 90) % 360)
                        }
                        aria-label="Rotate right"
                        className="w-9 h-9 rounded-full bg-black/60 text-white flex items-center justify-center hover:bg-black/80 cursor-pointer"
                      >
                        <MaterialIcon name="rotate_right" className="text-[20px]" />
                      </button>
                    </>
                  )}
                  <button
                    type="button"
                    onClick={() => {
                      if (isMobileFullscreen) {
                        setIsMobileFullscreen(false)
                        setRotationDeg(0)
                      } else {
                        setIsMobileFullscreen(true)
                      }
                    }}
                    aria-label={
                      isMobileFullscreen
                        ? 'Exit mobile fullscreen'
                        : 'Mobile fullscreen'
                    }
                    className="w-9 h-9 rounded-full bg-black/60 text-white flex items-center justify-center hover:bg-black/80 cursor-pointer"
                  >
                    <MaterialIcon
                      name={isMobileFullscreen ? 'fullscreen_exit' : 'fullscreen'}
                      className="text-[20px]"
                    />
                  </button>
                </div>
              </>
            ) : (
              <>
                {activeVideo.coverImage && (
                  <img
                    src={activeVideo.coverImage}
                    alt={activeVideo.title}
                    className="absolute inset-0 w-full h-full object-cover"
                  />
                )}
                <div className="absolute inset-0 bg-black/20" />
                <button
                  type="button"
                  onClick={() => setIsPlayingVideo(true)}
                  aria-label="Play video"
                  className="relative z-10 w-16 h-16 rounded-full bg-surface-container text-primary shadow-md flex items-center justify-center cursor-pointer active:scale-95 transition-transform"
                >
                  <MaterialIcon
                    name="play_arrow"
                    className="text-[36px]"
                    filled
                  />
                </button>
              </>
            )}
          </div>
          <div className="flex items-center justify-between gap-gutter-md">
            <div className="min-w-0 flex-1 flex flex-col gap-0.5">
              <h2 className="font-title text-title-sm sm:text-title-md text-on-surface leading-snug">
                {activeVideo.title}
              </h2>
              <p className="font-body text-body-sm text-on-surface-variant">
                {activeVideo.ageLabel} · {activeVideo.duration}
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('/kids/sing-along')}
              className="shrink-0 whitespace-nowrap px-gutter-lg py-gutter-xs rounded-full bg-kids-pink text-on-kids-pink font-label text-label-md cursor-pointer hover:opacity-90"
            >
              Sing Along
            </button>
          </div>
        </section>

        {/* Up Next Videos */}
        <section className="flex flex-col gap-gutter-md">
          <h2 className="font-title text-title-md text-on-surface">Up Next</h2>
          <div className="flex flex-col gap-gutter-sm">
            {KIDS_VIDEOS.filter((v) => v.id !== activeVideo.id).map((vid) => (
              <button
                key={vid.id}
                type="button"
                onClick={() => {
                  setActiveVideo(vid)
                  setIsPlayingVideo(true)
                }}
                className="rounded-xl bg-surface-container p-gutter-md shadow-sm flex items-center gap-gutter-md text-left cursor-pointer hover:opacity-95"
              >
                <div
                  className={`w-24 h-16 rounded-lg ${vid.bgClass} ${vid.textClass} overflow-hidden relative flex items-center justify-center shrink-0`}
                >
                  {vid.coverImage && (
                    <img
                      src={vid.coverImage}
                      alt={vid.title}
                      className="w-full h-full object-cover"
                    />
                  )}
                  <span className="absolute inset-0 bg-black/20 flex items-center justify-center">
                    <MaterialIcon
                      name="play_circle"
                      className="text-[28px] text-white"
                      filled
                    />
                  </span>
                </div>
                <div className="flex flex-col">
                  <span className="font-title text-title-sm text-on-surface">
                    {vid.title}
                  </span>
                  <span className="font-body text-body-sm text-on-surface-variant">
                    {vid.subtitle}
                  </span>
                </div>
              </button>
            ))}
          </div>
        </section>
      </main>
    </div>
  )
}
