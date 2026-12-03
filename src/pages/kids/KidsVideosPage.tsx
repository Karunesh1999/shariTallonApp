import React, { useState } from 'react'
import type { NavigateFn } from '../../types'
import { KIDS_VIDEOS } from '../../data/kidsData'
import { MaterialIcon } from '../../components/ui/MaterialIcon'
import { KidsHeader } from '../../components/kids/KidsHeader'
import { KidsBottomNavigation } from '../../components/kids/KidsBottomNavigation'
import { KidsVideoCard } from '../../components/kids/KidsVideoCard'

interface KidsVideosPageProps {
  onNavigate: NavigateFn
  initialVideoId?: string
}

export const KidsVideosPage: React.FC<KidsVideosPageProps> = ({
  onNavigate,
  initialVideoId,
}) => {
  const initialVideo =
    KIDS_VIDEOS.find((v) => v.id === initialVideoId) ?? KIDS_VIDEOS[0]
  const [activeVideo, setActiveVideo] = useState(initialVideo)
  const [isPlaying, setIsPlaying] = useState(false)
  const [isMobileFullscreen, setIsMobileFullscreen] = useState(false)
  const [rotationDeg, setRotationDeg] = useState(0)

  const isSideways =
    isMobileFullscreen && (rotationDeg === 90 || rotationDeg === 270)

  return (
    <div className="min-h-[100dvh] w-full max-w-[430px] sm:max-w-[480px] overflow-x-hidden mx-auto bg-gradient-to-b from-[#FDF2F8] via-[#FAF7FC] to-white flex flex-col relative pb-28">
      <KidsHeader title="Music Videos" onNavigate={onNavigate} />

      <main className="flex flex-col gap-4 px-page-margin pt-2">
        {/* Direct Local Video Player */}
        <section className="rounded-[22px] bg-white p-3.5 shadow-[0_8px_28px_-8px_rgba(26,24,34,0.08)] border border-[#F0EAF2] flex flex-col gap-3">
          <div
            className={
              isMobileFullscreen
                ? 'fixed inset-0 z-50 bg-black flex items-center justify-center overflow-hidden'
                : 'w-full aspect-video rounded-[16px] bg-black overflow-hidden relative flex items-center justify-center'
            }
          >
            {isPlaying ? (
              <>
                <video
                  key={activeVideo.videoUrl}
                  src={activeVideo.videoUrl}
                  poster={activeVideo.thumbnail}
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
                <div className="absolute top-2.5 right-2.5 z-50 flex items-center gap-2">
                  {isMobileFullscreen && (
                    <>
                      <button
                        type="button"
                        onClick={() =>
                          setRotationDeg((prev) => (prev - 90 + 360) % 360)
                        }
                        aria-label="Rotate left"
                        className="w-9 h-9 rounded-full bg-black/70 text-white flex items-center justify-center hover:bg-black/90 cursor-pointer"
                      >
                        <MaterialIcon name="rotate_left" className="text-[20px]" />
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          setRotationDeg((prev) => (prev + 90) % 360)
                        }
                        aria-label="Rotate right"
                        className="w-9 h-9 rounded-full bg-black/70 text-white flex items-center justify-center hover:bg-black/90 cursor-pointer"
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
                    className="w-9 h-9 rounded-full bg-black/70 text-white flex items-center justify-center hover:bg-black/90 cursor-pointer"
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
                <img
                  src={activeVideo.thumbnail}
                  alt={activeVideo.title}
                  className="absolute inset-0 w-full h-full object-cover object-center scale-[1.35]"
                />
                <div className="absolute inset-0 bg-black/20" />
                <button
                  type="button"
                  onClick={() => setIsPlaying(true)}
                  aria-label="Play video"
                  className="relative z-10 w-16 h-16 rounded-full bg-gradient-to-r from-[#FF7A59] via-[#FF477E] to-[#E11D74] text-white shadow-[0_10px_24px_-4px_rgba(225,29,116,0.5)] flex items-center justify-center cursor-pointer active:scale-95 transition-transform"
                >
                  <MaterialIcon name="play_arrow" className="text-[36px]" filled />
                </button>
              </>
            )}
          </div>

          <div className="flex items-center justify-between gap-gutter-md px-1">
            <div className="min-w-0 flex-1">
              <h2 className="font-title text-[16px] font-bold text-kids-dark truncate">
                {activeVideo.title}
              </h2>
              <p className="font-body text-[12px] font-medium text-[#E11D74] truncate">
                {activeVideo.category}
              </p>
            </div>
          </div>
        </section>

        {/* Video List */}
        <section className="flex flex-col gap-2.5">
          <h3 className="font-title text-[15px] font-bold text-kids-dark">Up Next</h3>
          {KIDS_VIDEOS.map((vid) => (
            <KidsVideoCard
              key={vid.id}
              video={vid}
              isActive={vid.id === activeVideo.id}
              onSelect={(v) => {
                setActiveVideo(v)
                setIsPlaying(true)
                window.scrollTo({ top: 0, behavior: 'smooth' })
              }}
            />
          ))}
        </section>
      </main>

      <KidsBottomNavigation currentRoute="/kids/videos" onNavigate={onNavigate} />
    </div>
  )
}
