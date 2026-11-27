import React, { useState, useRef } from 'react'
import type { NavigateFn } from '../types'
import { HERO_SLIDES, IMAGES, TESTIMONIALS } from '../data/appData'
import { MaterialIcon } from '../components/ui/MaterialIcon'

interface HomePageProps {
  onNavigate: NavigateFn
}

export const HomePage: React.FC<HomePageProps> = ({ onNavigate }) => {
  const [isPlayingPreview, setIsPlayingPreview] = useState(false)
  const [activeSlide, setActiveSlide] = useState(0)
  const carouselRef = useRef<HTMLDivElement>(null)

  const handleCarouselScroll = () => {
    const el = carouselRef.current
    if (!el || el.clientWidth === 0) return
    const index = Math.round(el.scrollLeft / el.clientWidth)
    setActiveSlide(Math.min(Math.max(index, 0), HERO_SLIDES.length - 1))
  }

  return (
    <main className="flex-1 px-page-margin pt-5 flex flex-col gap-7">
      {/* Hero Section */}
      <section aria-label="Hero showcase" className="flex flex-col gap-4">
        {/* Swipeable Performance Photography Carousel */}
        <div className="flex flex-col gap-2">
          <div
            ref={carouselRef}
            onScroll={handleCarouselScroll}
            className="flex gap-3 overflow-x-auto snap-x snap-mandatory no-scrollbar rounded-lg"
          >
            {HERO_SLIDES.map((slide) => (
              <figure
                key={slide.id}
                className="snap-center shrink-0 w-full rounded-lg overflow-hidden bg-surface-container shadow-[0_8px_24px_-6px_rgba(94,75,110,0.12)]"
              >
                <img
                  src={slide.src}
                  alt={slide.alt}
                  className="w-full h-48 object-cover"
                />
              </figure>
            ))}
          </div>
          <div className="flex items-center justify-center gap-1.5" aria-hidden="true">
            {HERO_SLIDES.map((slide, idx) => (
              <span
                key={slide.id}
                className={`h-1.5 rounded-full transition-all duration-state-change ${
                  activeSlide === idx ? 'w-5 bg-primary' : 'w-1.5 bg-outline'
                }`}
              />
            ))}
          </div>
        </div>

        {/* Hero CTAs */}
        <div className="flex flex-col gap-2.5 pt-1">
          <button
            type="button"
            onClick={() =>
              onNavigate('/book', { bookingType: 'Free 15-Min Zoom Consultation' })
            }
            className="w-full inline-flex items-center justify-center gap-2 min-h-[44px] px-6 py-3 rounded-md bg-primary text-on-primary shadow-sm hover:bg-secondary active:scale-[0.98] transition-colors duration-state-change ease-state-change cursor-pointer"
          >
            <span className="font-label text-label-lg">
              Book Free 15-Min Consultation
            </span>
          </button>
          <button
            type="button"
            onClick={() => onNavigate('/concerts')}
            className="w-full inline-flex items-center justify-center gap-2 min-h-[44px] px-6 py-3 rounded-md bg-surface-container-lowest text-primary border border-primary/25 hover:bg-surface-container active:scale-[0.98] transition-colors duration-state-change ease-state-change cursor-pointer"
          >
            <span className="font-label text-label-lg">Explore Concerts</span>
          </button>
        </div>
      </section>

      {/* Featured Music Card */}
      <section aria-labelledby="featured-music-heading" className="flex flex-col gap-3">
        <div className="flex items-center justify-between">
          <h2
            id="featured-music-heading"
            className="font-headline text-headline-md text-on-surface"
          >
            Featured Music
          </h2>
          <MaterialIcon name="music_note" className="text-primary text-[20px]" />
        </div>

        <article className="rounded-lg bg-surface-container p-5 shadow-[0_8px_24px_-6px_rgba(94,75,110,0.10)] border border-outline-variant/60 flex flex-col gap-4">
          <div className="flex items-center gap-4">
            <img
              src={IMAGES.concertSundaySerenade}
              alt="Sunday Serenade album cover art"
              className="w-20 h-20 rounded-DEFAULT object-cover shrink-0 shadow-sm"
            />
            <div className="flex flex-col gap-1 min-w-0">
              <span className="font-label text-label-sm text-primary">
                Flute &amp; Piano
              </span>
              <h3 className="font-headline text-headline-md text-on-surface">
                Sunday Serenade
              </h3>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setIsPlayingPreview((prev) => !prev)}
              aria-label={
                isPlayingPreview
                  ? 'Pause Rain and Sunshine preview'
                  : 'Play Rain and Sunshine preview'
              }
              className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-primary text-on-primary shadow-sm hover:bg-secondary transition-colors duration-state-change ease-state-change shrink-0 cursor-pointer"
            >
              <MaterialIcon
                name={isPlayingPreview ? 'pause' : 'play_arrow'}
                className="text-[22px]"
                filled
              />
            </button>
            <button
              type="button"
              onClick={() => onNavigate('/concerts', { hash: '#listen' })}
              className="flex-1 inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2.5 rounded-md bg-surface-container-lowest text-primary border border-primary/20 hover:bg-surface-container-low transition-colors duration-state-change ease-state-change cursor-pointer"
            >
              <MaterialIcon name="headphones" className="text-[18px]" />
              <span className="font-label text-label-lg">Listen &amp; Watch</span>
            </button>
          </div>

          {/* Sunday Serenade Highlight */}
          <div className="rounded-DEFAULT bg-surface-container-lowest p-3.5 border border-outline-variant flex items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <span className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-surface-container text-primary shrink-0">
                <MaterialIcon name="piano" className="text-[18px]" />
              </span>
              <div className="flex flex-col">
                <span className="font-title text-title-md text-on-surface">
                  Sunday Serenade
                </span>
              </div>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('/concerts', { hash: '#listen' })}
              aria-label="Open Sunday Serenade"
              className="text-primary p-2 cursor-pointer"
            >
              <MaterialIcon name="chevron_right" className="text-[20px]" />
            </button>
          </div>

          {/* Official Bandcamp Link */}
          <div className="flex items-center justify-between pt-1 border-t border-outline-variant/80">
            <span className="font-body text-body-sm text-on-surface-variant">
              Official releases on Bandcamp
            </span>
            <a
              href="https://sharitallon.bandcamp.com/album/sunday-serenade-live"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-label text-label-sm text-primary hover:underline"
            >
              <span>Listen on Bandcamp</span>
              <MaterialIcon name="open_in_new" className="text-[15px]" />
            </a>
          </div>
        </article>
      </section>

      {/* Quick Discovery Categories */}
      <section aria-labelledby="discover-heading" className="flex flex-col gap-3">
        <h2
          id="discover-heading"
          className="font-headline text-headline-md text-on-surface"
        >
          Explore Programs &amp; Music
        </h2>
        <div className="grid grid-cols-2 gap-3">
          <button
            type="button"
            onClick={() => onNavigate('/concerts')}
            className="text-left rounded-md bg-surface-container-lowest p-4 border border-outline-variant hover:border-primary/40 hover:bg-surface-container-low transition-colors duration-state-change ease-state-change flex flex-col gap-2 cursor-pointer"
          >
            <MaterialIcon name="weekend" className="text-primary text-[22px]" />
            <span className="font-title text-title-md text-on-surface">
              House Concerts
            </span>
          </button>

          <button
            type="button"
            onClick={() => onNavigate('/concerts')}
            className="text-left rounded-md bg-surface-container-lowest p-4 border border-outline-variant hover:border-primary/40 hover:bg-surface-container-low transition-colors duration-state-change ease-state-change flex flex-col gap-2 cursor-pointer"
          >
            <MaterialIcon name="celebration" className="text-primary text-[22px]" />
            <span className="font-title text-title-md text-on-surface">
              Family Shows
            </span>
          </button>

          <button
            type="button"
            onClick={() => onNavigate('/learn')}
            className="text-left rounded-md bg-surface-container-lowest p-4 border border-outline-variant hover:border-primary/40 hover:bg-surface-container-low transition-colors duration-state-change ease-state-change flex flex-col gap-2 cursor-pointer"
          >
            <MaterialIcon name="child_care" className="text-primary text-[22px]" />
            <span className="font-title text-title-md text-on-surface">
              Preschool Music
            </span>
          </button>

          <button
            type="button"
            onClick={() => onNavigate('/learn')}
            className="text-left rounded-md bg-surface-container-lowest p-4 border border-outline-variant hover:border-primary/40 hover:bg-surface-container-low transition-colors duration-state-change ease-state-change flex flex-col gap-2 cursor-pointer"
          >
            <MaterialIcon name="music_note" className="text-primary text-[22px]" />
            <span className="font-title text-title-md text-on-surface">
              Music Lessons
            </span>
          </button>

          <button
            type="button"
            onClick={() => onNavigate('/learn')}
            className="col-span-2 text-left rounded-md bg-surface-container-lowest p-4 border border-outline-variant hover:border-primary/40 hover:bg-surface-container-low transition-colors duration-state-change ease-state-change flex items-center justify-between gap-2 cursor-pointer"
          >
            <div className="flex items-center gap-3">
              <MaterialIcon name="favorite" className="text-primary text-[22px]" />
              <span className="font-title text-title-md text-on-surface">
                Exceptional Students
              </span>
            </div>
            <MaterialIcon name="arrow_forward" className="text-primary text-[20px]" />
          </button>
        </div>
      </section>

      {/* Testimonials Carousel */}
      <section aria-labelledby="testimonials-heading" className="flex flex-col gap-3">
        <div className="flex items-center justify-between">
          <h2
            id="testimonials-heading"
            className="font-headline text-headline-md text-on-surface"
          >
            Kind Words
          </h2>
          <span className="font-label text-label-sm text-on-surface-variant">
            Swipe
          </span>
        </div>

        <div className="flex gap-3 overflow-x-auto snap-x snap-mandatory no-scrollbar pb-1">
          {TESTIMONIALS.map((item) => (
            <article
              key={item.id}
              className="snap-start shrink-0 w-[85%] rounded-lg bg-surface-container p-5 shadow-[0_8px_24px_-6px_rgba(94,75,110,0.10)] border border-outline-variant/60 flex flex-col justify-between gap-3"
            >
              <p className="font-body text-body-md text-on-surface text-pretty">
                {item.quote}
              </p>
              <footer className="flex items-center gap-2 pt-2 border-t border-outline-variant/80">
                <MaterialIcon
                  name="format_quote"
                  className="text-primary text-[16px]"
                />
                <span className="font-label text-label-sm text-on-surface-variant">
                  {item.source}
                </span>
              </footer>
            </article>
          ))}
        </div>
      </section>
    </main>
  )
}
