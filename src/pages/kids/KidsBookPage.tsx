import React, { useState } from 'react'
import type { NavigateFn } from '../../types'
import { OFFICIAL_BOOKING_LINKS } from '../../data/kidsData'
import { KidsHeader } from '../../components/kids/KidsHeader'
import { KidsBottomNavigation } from '../../components/kids/KidsBottomNavigation'
import { MaterialIcon } from '../../components/ui/MaterialIcon'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '../../components/ui/select'

interface KidsBookPageProps {
  onNavigate: NavigateFn
  initialInterest?: string
}

const PROGRAM_INTERESTS = [
  'Preschool Music',
  'Group Music Programs',
  'Private Music Lessons',
  "Children's Concerts",
  'Musical Theatre / Drama',
  'Teacher Workshops / Classroom Music',
]

export const KidsBookPage: React.FC<KidsBookPageProps> = ({
  onNavigate,
  initialInterest,
}) => {
  const [interest, setInterest] = useState(
    initialInterest ?? PROGRAM_INTERESTS[0],
  )
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')
  const [submitted, setSubmitted] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!name.trim() || !email.includes('@')) {
      setError('Please enter your name and a valid email address.')
      return
    }
    setError('')
    setSubmitted(true)
  }

  return (
    <div className="min-h-[100dvh] w-full max-w-[430px] sm:max-w-[480px] overflow-x-hidden mx-auto bg-kids-bg flex flex-col relative pb-28">
      <KidsHeader
        title="Book & Contact Shari"
        onNavigate={onNavigate}
        bgClass="bg-kids-lavender/60"
      />

      <main className="flex flex-col gap-gutter-lg px-page-margin pt-gutter-md">
        <p className="font-body text-body-md text-on-surface-variant">
          Interested in Preschool Music, Group Music Programs, Private Music
          Lessons, or Children&apos;s Concerts? Contact Shari directly below.
        </p>

        {/* Quick Inquiry Categories */}
        <div className="grid grid-cols-2 gap-gutter-sm">
          {[
            { label: 'Preschool Music?', value: 'Preschool Music', bg: 'bg-kids-mint text-on-kids-mint' },
            { label: 'Group Programs?', value: 'Group Music Programs', bg: 'bg-kids-yellow text-on-kids-yellow' },
            { label: 'Private Lessons?', value: 'Private Music Lessons', bg: 'bg-kids-lavender text-on-kids-lavender' },
            { label: "Kids' Concerts?", value: "Children's Concerts", bg: 'bg-kids-pink text-on-kids-pink' },
          ].map((item) => (
            <button
              key={item.value}
              type="button"
              onClick={() => setInterest(item.value)}
              className={`p-3 rounded-xl ${item.bg} font-title text-title-sm text-left cursor-pointer transition-all ${
                interest === item.value ? 'ring-2 ring-primary shadow-sm' : 'opacity-85'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>

        {submitted ? (
          <section className="rounded-xl bg-white p-gutter-xl shadow-sm text-center flex flex-col items-center gap-gutter-sm">
            <MaterialIcon
              name="check_circle"
              className="text-[40px] text-success"
              filled
            />
            <h2 className="font-title text-title-md text-kids-text">
              Enquiry Prepared!
            </h2>
            <p className="font-body text-body-sm text-on-surface-variant">
              Thank you, {name}. You can also send your {interest} enquiry directly
              via email or on sharitallonmusic.com.
            </p>
            <a
              href={`mailto:shari.tallon@gmail.com?subject=${encodeURIComponent(`Enquiry: ${interest}`)}&body=${encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`)}`}
              className="mt-1 inline-flex items-center justify-center gap-2 min-h-[44px] px-6 rounded-full bg-primary text-on-primary font-label text-label-lg"
            >
              <MaterialIcon name="mail" className="text-[18px]" />
              <span>Open Email to Shari</span>
            </a>
            <button
              type="button"
              onClick={() => setSubmitted(false)}
              className="font-label text-label-md text-primary cursor-pointer hover:underline pt-1"
            >
              Edit Enquiry
            </button>
          </section>
        ) : (
          <form
            onSubmit={handleSubmit}
            noValidate
            className="rounded-xl bg-white p-gutter-lg shadow-sm border border-outline-variant/30 flex flex-col gap-gutter-md"
          >
            <div className="flex flex-col gap-1.5">
              <span className="font-label text-label-md text-kids-text">
                Program / Service Interest
              </span>
              <Select value={interest} onValueChange={setInterest}>
                <SelectTrigger aria-label="Program Interest">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {PROGRAM_INTERESTS.map((p) => (
                    <SelectItem key={p} value={p}>
                      {p}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <label className="flex flex-col gap-1.5">
              <span className="font-label text-label-md text-kids-text">
                Your Name *
              </span>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Parent or educator name"
                className="w-full min-h-[44px] px-3.5 py-2.5 rounded-DEFAULT bg-kids-bg border border-outline text-body-md text-kids-text focus:border-primary focus:outline-none"
              />
            </label>

            <label className="flex flex-col gap-1.5">
              <span className="font-label text-label-md text-kids-text">
                Email Address *
              </span>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="w-full min-h-[44px] px-3.5 py-2.5 rounded-DEFAULT bg-kids-bg border border-outline text-body-md text-kids-text focus:border-primary focus:outline-none"
              />
            </label>

            <label className="flex flex-col gap-1.5">
              <span className="font-label text-label-md text-kids-text">
                Message
              </span>
              <textarea
                rows={3}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Share your preferred program, school, or event details..."
                className="w-full px-3.5 py-2.5 rounded-DEFAULT bg-kids-bg border border-outline text-body-md text-kids-text focus:border-primary focus:outline-none"
              />
            </label>

            {error && (
              <p role="alert" className="font-body text-body-sm text-error">
                {error}
              </p>
            )}

            <button
              type="submit"
              className="w-full min-h-[48px] rounded-full bg-primary text-on-primary font-label text-label-lg shadow-sm cursor-pointer hover:opacity-95"
            >
              Contact Shari
            </button>
          </form>
        )}

        {/* Official Website Links */}
        <section className="rounded-xl bg-white p-gutter-lg shadow-sm border border-outline-variant/30 flex flex-col gap-2">
          <h2 className="font-title text-title-sm text-kids-text">
            Official Booking &amp; Registration Links
          </h2>
          <a
            href={OFFICIAL_BOOKING_LINKS.contact}
            target="_blank"
            rel="noopener noreferrer"
            className="font-body text-body-sm text-primary hover:underline flex items-center justify-between py-1"
          >
            <span>Official Contact Page (sharitallonmusic.com)</span>
            <MaterialIcon name="open_in_new" className="text-[16px]" />
          </a>
          <a
            href={OFFICIAL_BOOKING_LINKS.community}
            target="_blank"
            rel="noopener noreferrer"
            className="font-body text-body-sm text-primary hover:underline flex items-center justify-between py-1"
          >
            <span>Community Center Schedules &amp; Info</span>
            <MaterialIcon name="open_in_new" className="text-[16px]" />
          </a>
          <a
            href={OFFICIAL_BOOKING_LINKS.email}
            className="font-body text-body-sm text-primary hover:underline flex items-center justify-between py-1"
          >
            <span>Email: shari.tallon@gmail.com</span>
            <MaterialIcon name="mail" className="text-[16px]" />
          </a>
        </section>
      </main>

      <KidsBottomNavigation currentRoute="/kids/book" onNavigate={onNavigate} />
    </div>
  )
}
