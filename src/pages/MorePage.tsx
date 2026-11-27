import React from 'react'
import type { NavigateFn } from '../types'
import {
  ABOUT_ITEMS,
  ADVOCACY_TAGS,
  IMAGES,
  SOCIAL_LINKS,
} from '../data/appData'
import { MaterialIcon } from '../components/ui/MaterialIcon'

interface MorePageProps {
  onNavigate: NavigateFn
}

const ACCOUNT_ITEMS = [
  { id: 'contact-artist', label: 'Email Shari Tallon', icon: 'mail', href: 'mailto:shari.tallon@gmail.com' },
  {
    id: 'gigsalad',
    label: 'Bookings on GigSalad',
    icon: 'verified',
    href: 'https://www.gigsalad.com/shari_tallon_music',
    external: true,
  },
  {
    id: 'press-feature',
    label: 'In The News & Press',
    icon: 'newspaper',
    href: 'https://stouffville.bulletpointnews.ca/local-news/shari-tallon/',
    external: true,
  },
]

export const MorePage: React.FC<MorePageProps> = ({ onNavigate }) => {
  return (
    <main className="flex-1 px-page-margin pt-5 flex flex-col gap-5">
      <h1 className="font-headline text-headline-lg text-on-surface">More</h1>

      {/* Account Section (UI Placeholders) */}
      <section
        aria-labelledby="account-heading"
        className="rounded-lg bg-surface-container p-5 shadow-[0_8px_24px_-6px_rgba(94,75,110,0.10)] border border-outline-variant/60 flex flex-col gap-3"
      >
        <div className="flex items-center justify-between">
          <h2 id="account-heading" className="font-headline text-headline-md text-on-surface">
            Direct Connect &amp; Press
          </h2>
          <span className="px-2.5 py-0.5 rounded-full bg-surface-container-lowest border border-outline-variant font-label text-label-sm text-primary">
            Official
          </span>
        </div>

        <div className="flex flex-col divide-y divide-outline-variant">
          {ACCOUNT_ITEMS.map((item) => (
            <a
              key={item.id}
              href={item.href}
              target={item.external ? '_blank' : undefined}
              rel={item.external ? 'noopener noreferrer' : undefined}
              className="min-h-[44px] py-2.5 flex items-center justify-between text-on-surface hover:text-primary transition-colors duration-state-change"
            >
              <div className="flex items-center gap-3">
                <MaterialIcon name={item.icon} className="text-primary text-[20px]" />
                <span className="font-title text-title-md">{item.label}</span>
              </div>
              <MaterialIcon
                name={item.external ? 'open_in_new' : 'chevron_right'}
                className="text-on-surface-variant text-[20px]"
              />
            </a>
          ))}
        </div>
      </section>

      {/* Advocacy & Press */}
      <section
        aria-labelledby="advocacy-heading"
        className="rounded-lg bg-surface-container overflow-hidden shadow-[0_8px_24px_-6px_rgba(94,75,110,0.10)] border border-outline-variant/60 flex flex-col"
      >
        <img
          src={IMAGES.advocacyPress}
          alt="Shari Tallon performing at CAMH and mental health advocacy events"
          className="w-full h-36 object-cover"
        />
        <div className="p-5 flex flex-col gap-3">
          <h2 id="advocacy-heading" className="font-headline text-headline-md text-on-surface">
            Advocacy &amp; Press
          </h2>
          <p className="font-body text-body-sm text-on-surface-variant text-pretty">
            Using music and storytelling to support mental health awareness and community
            initiatives.
          </p>
          <div className="flex flex-wrap gap-1.5">
            {ADVOCACY_TAGS.map((tag) => (
              <span
                key={tag}
                className="px-2.5 py-1 rounded-full bg-surface-container-lowest border border-outline-variant font-label text-label-sm text-on-surface"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Social & Music Links */}
      <section
        aria-labelledby="social-heading"
        className="rounded-lg bg-surface-container p-5 shadow-[0_8px_24px_-6px_rgba(94,75,110,0.10)] border border-outline-variant/60 flex flex-col gap-3"
      >
        <div className="flex items-center justify-between">
          <h2 id="social-heading" className="font-headline text-headline-md text-on-surface">
            Social &amp; Music Links
          </h2>
          <span className="font-label text-label-sm text-on-surface-variant">
            Editable Links
          </span>
        </div>

        <div className="grid grid-cols-2 gap-2.5">
          {SOCIAL_LINKS.map((link) => (
            <a
              key={link.id}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[44px] px-3.5 py-2.5 rounded-DEFAULT bg-surface-container-lowest border border-outline-variant hover:border-primary/40 flex items-center gap-2.5 transition-colors duration-state-change"
            >
              <MaterialIcon name={link.icon} className="text-primary text-[20px]" />
              <span className="font-label text-label-lg text-on-surface">
                {link.label}
              </span>
            </a>
          ))}
        </div>
      </section>

      {/* About Shari */}
      <section
        aria-labelledby="about-heading"
        className="rounded-lg bg-surface-container p-5 shadow-[0_8px_24px_-6px_rgba(94,75,110,0.10)] border border-outline-variant/60 flex flex-col gap-3"
      >
        <h2 id="about-heading" className="font-headline text-headline-md text-on-surface">
          About Shari
        </h2>
        <div className="flex flex-col gap-2.5">
          {ABOUT_ITEMS.map((item) =>
            item.hasEnquire ? (
              <div
                key={item.id}
                className="rounded-DEFAULT bg-surface-container-lowest p-3.5 border border-outline-variant flex items-center justify-between gap-2"
              >
                <div>
                  <h3 className="font-title text-title-md text-on-surface">
                    {item.title}
                  </h3>
                  <p className="font-body text-body-sm text-on-surface-variant mt-0.5">
                    {item.description}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onNavigate('/book')}
                  className="inline-flex items-center justify-center px-3.5 py-2 min-h-[40px] rounded-sm bg-primary text-on-primary font-label text-label-sm hover:bg-secondary transition-colors duration-state-change cursor-pointer"
                >
                  Enquire
                </button>
              </div>
            ) : (
              <div
                key={item.id}
                className="rounded-DEFAULT bg-surface-container-lowest p-3.5 border border-outline-variant"
              >
                <h3 className="font-title text-title-md text-on-surface">{item.title}</h3>
                <p className="font-body text-body-sm text-on-surface-variant mt-1">
                  {item.description}
                </p>
              </div>
            ),
          )}
        </div>
      </section>
    </main>
  )
}
