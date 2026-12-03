import React, { useState } from 'react'
import type { NavigateFn } from '../../types'
import { KIDS_IMAGES } from '../../data/kidsData'
import { KidsHeader } from '../../components/kids/KidsHeader'
import { KidsBottomNavigation } from '../../components/kids/KidsBottomNavigation'
import { MaterialIcon } from '../../components/ui/MaterialIcon'
import { DatePicker } from '../../components/ui/DatePicker'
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

const QUICK_OPTIONS = [
  {
    label: 'Preschool Music',
    subtitle: 'Babies, toddlers & casa',
    value: 'Preschool Music',
    icon: 'child_care',
    tileBg: 'bg-[#E0F2FE]',
    tileText: 'text-[#0284C7]',
  },
  {
    label: 'Group Programs',
    subtitle: 'Toddle Tunes & Rainbow Rockers',
    value: 'Group Music Programs',
    icon: 'groups',
    tileBg: 'bg-[#FEF3C7]',
    tileText: 'text-[#D97706]',
  },
  {
    label: 'Private Lessons',
    subtitle: '9 instruments & drama',
    value: 'Private Music Lessons',
    icon: 'school',
    tileBg: 'bg-[#F3E8FF]',
    tileText: 'text-[#7C3AED]',
  },
  {
    label: "Kids' Concerts",
    subtitle: 'Festivals, libraries & events',
    value: "Children's Concerts",
    icon: 'celebration',
    tileBg: 'bg-[#FCE7F3]',
    tileText: 'text-[#E11D74]',
  },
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
  const [preferredDate, setPreferredDate] = useState('')
  const [preferredTime, setPreferredTime] = useState('Morning')
  const [sessionFormat, setSessionFormat] = useState('In-Person')
  const [message, setMessage] = useState('')
  const [submitted, setSubmitted] = useState(false)
  const [error, setError] = useState('')
  const [bookings, setBookings] = useState<
    Array<{
      id: string
      interest: string
      date: string
      time: string
      format: string
      name: string
    }>
  >([])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!name.trim() || !email.includes('@')) {
      setError('Please enter your name and a valid email address.')
      return
    }
    setError('')
    setBookings((prev) => [
      {
        id: `BK-${Date.now().toString().slice(-4)}`,
        interest,
        date: preferredDate || 'Flexible Date',
        time: preferredTime,
        format: sessionFormat,
        name: name.trim(),
      },
      ...prev,
    ])
    setSubmitted(true)
  }

  return (
    <div className="min-h-[100dvh] w-full max-w-[430px] sm:max-w-[480px] overflow-x-hidden mx-auto bg-gradient-to-b from-[#FDF2F8] via-[#FAF7FC] to-white flex flex-col relative pb-28">
      <KidsHeader title="Book & Contact Shari" onNavigate={onNavigate} />

      <main className="flex flex-col gap-4 px-page-margin pt-2">
        {/* Top Summary Card */}
        <div className="rounded-[22px] bg-white p-3.5 shadow-[0_6px_22px_-6px_rgba(26,24,34,0.08)] border border-[#F0EAF2] flex items-center gap-3.5">
          <img
            src={KIDS_IMAGES.shariCaricature}
            alt="Shari Tallon Music"
            className="w-14 h-14 rounded-[16px] object-cover object-top shrink-0"
          />
          <div className="min-w-0 flex-1">
            <h2 className="font-title text-[15px] font-bold text-kids-dark truncate">
              Shari Tallon Music
            </h2>
            <p className="font-body text-[12px] text-[#6B6678] flex items-center gap-1 mt-0.5 truncate">
              <MaterialIcon
                name="music_note"
                className="text-[14px] text-[#E11D74]"
              />
              <span>Preschool · Groups · Lessons · Concerts</span>
            </p>
          </div>
        </div>

        {/* Select Program Type */}
        <section className="flex flex-col gap-2.5">
          <h2 className="font-title text-[16px] font-bold text-kids-dark">
            Select Program Type
          </h2>
          <div className="flex flex-col gap-2.5">
            {QUICK_OPTIONS.map((item) => {
              const isSelected = interest === item.value
              return (
                <button
                  key={item.value}
                  type="button"
                  onClick={() => setInterest(item.value)}
                  className={`w-full rounded-[20px] bg-white p-3.5 flex items-center justify-between gap-3 text-left transition-all cursor-pointer ${
                    isSelected
                      ? 'ring-2 ring-[#E11D74] shadow-[0_8px_24px_-6px_rgba(225,29,116,0.18)]'
                      : 'border border-[#F0EAF2] shadow-[0_4px_16px_-4px_rgba(26,24,34,0.06)]'
                  }`}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span
                      className={`w-11 h-11 rounded-[14px] ${item.tileBg} ${item.tileText} flex items-center justify-center shrink-0`}
                    >
                      <MaterialIcon name={item.icon} className="text-[20px]" />
                    </span>
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <p className="font-title text-[14px] font-semibold text-kids-dark truncate">
                          {item.label}
                        </p>
                        {isSelected && (
                          <span className="px-2 py-0.5 rounded-full bg-[#E11D74] text-white font-label text-[10px] font-semibold">
                            Selected
                          </span>
                        )}
                      </div>
                      <p className="font-body text-[12px] text-[#6B6678] truncate">
                        {item.subtitle}
                      </p>
                    </div>
                  </div>
                  <span
                    className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 ${
                      isSelected
                        ? 'bg-[#E11D74] text-white'
                        : 'bg-kids-dark text-white'
                    }`}
                  >
                    <MaterialIcon
                      name={isSelected ? 'check' : 'add'}
                      className="text-[16px]"
                    />
                  </span>
                </button>
              )
            })}
          </div>
        </section>

        {submitted ? (
          <section className="rounded-[22px] bg-white p-5 shadow-[0_8px_28px_-8px_rgba(26,24,34,0.1)] border border-[#F0EAF2] text-center flex flex-col items-center gap-3">
            <span className="w-12 h-12 rounded-full bg-[#FCE7F3] text-[#E11D74] flex items-center justify-center">
              <MaterialIcon name="event_available" className="text-[28px]" filled />
            </span>
            <h2 className="font-title text-[18px] font-bold text-kids-dark">
              Booking Request Ready!
            </h2>
            <div className="w-full rounded-[16px] bg-[#FDF7FA] border border-[#F0EAF2] p-3.5 text-left flex flex-col gap-1.5 text-[12px] text-[#524E5E]">
              <p>
                <strong className="text-kids-dark">Program:</strong> {interest}
              </p>
              <p>
                <strong className="text-kids-dark">Date &amp; Time:</strong>{' '}
                {preferredDate || 'Flexible'} · {preferredTime}
              </p>
              <p>
                <strong className="text-kids-dark">Format:</strong> {sessionFormat}
              </p>
              <p>
                <strong className="text-kids-dark">Name:</strong> {name}
              </p>
            </div>
            <a
              href={`mailto:shari.tallon@gmail.com?subject=${encodeURIComponent(`Booking Request: ${interest}`)}&body=${encodeURIComponent(`Name: ${name}\nEmail: ${email}\nProgram: ${interest}\nFormat: ${sessionFormat}\nPreferred Date: ${preferredDate || 'Flexible'}\nPreferred Time: ${preferredTime}\n\n${message}`)}`}
              className="mt-1 w-full inline-flex items-center justify-center gap-2 min-h-[46px] px-6 rounded-full bg-gradient-to-r from-[#FF7A59] via-[#FF477E] to-[#E11D74] text-white font-label text-[13px] font-semibold shadow-[0_8px_20px_-4px_rgba(225,29,116,0.45)]"
            >
              <MaterialIcon name="mail" className="text-[18px]" />
              <span>Confirm &amp; Send via Email</span>
            </a>
            <button
              type="button"
              onClick={() => setSubmitted(false)}
              className="font-label text-[13px] font-medium text-[#E11D74] cursor-pointer hover:underline pt-1"
            >
              Book Another Program
            </button>
          </section>
        ) : (
          <form
            id="enquiry-form"
            onSubmit={handleSubmit}
            noValidate
            className="flex flex-col gap-4"
          >
            <div className="rounded-[22px] bg-white p-4 shadow-[0_6px_22px_-6px_rgba(26,24,34,0.08)] border border-[#F0EAF2] flex flex-col gap-3.5">
              <div className="flex flex-col gap-1.5">
                <span className="font-label text-[12px] font-semibold text-kids-dark">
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

              <div className="grid grid-cols-2 gap-2.5">
                <div className="flex flex-col gap-1.5">
                  <span className="font-label text-[12px] font-semibold text-kids-dark">
                    Preferred Date
                  </span>
                  <DatePicker
                    value={preferredDate}
                    onChange={setPreferredDate}
                    placeholder="Select date"
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <span className="font-label text-[12px] font-semibold text-kids-dark">
                    Preferred Time
                  </span>
                  <Select value={preferredTime} onValueChange={setPreferredTime}>
                    <SelectTrigger aria-label="Preferred Time">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Morning">Morning</SelectItem>
                      <SelectItem value="Afternoon">Afternoon</SelectItem>
                      <SelectItem value="Evening">Evening</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="flex flex-col gap-1.5">
                <span className="font-label text-[12px] font-semibold text-kids-dark">
                  Session Format
                </span>
                <div className="grid grid-cols-2 gap-2">
                  {(['In-Person', 'Online (Zoom)'] as const).map((fmt) => (
                    <button
                      key={fmt}
                      type="button"
                      onClick={() => setSessionFormat(fmt)}
                      className={`py-2 px-3 rounded-[14px] font-label text-[12px] font-semibold cursor-pointer transition-all ${
                        sessionFormat === fmt
                          ? 'bg-kids-dark text-white'
                          : 'bg-[#FDF7FA] text-kids-dark border border-[#E7DDE9]'
                      }`}
                    >
                      {fmt}
                    </button>
                  ))}
                </div>
              </div>

              <label className="flex flex-col gap-1.5">
                <span className="font-label text-[12px] font-semibold text-kids-dark">
                  Your Name *
                </span>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Parent or educator name"
                  className="w-full min-h-[44px] px-3.5 py-2.5 rounded-[14px] bg-[#FDF7FA] border border-[#E7DDE9] text-[13px] text-kids-dark focus:border-[#E11D74] focus:outline-none"
                />
              </label>

              <label className="flex flex-col gap-1.5">
                <span className="font-label text-[12px] font-semibold text-kids-dark">
                  Email Address *
                </span>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="w-full min-h-[44px] px-3.5 py-2.5 rounded-[14px] bg-[#FDF7FA] border border-[#E7DDE9] text-[13px] text-kids-dark focus:border-[#E11D74] focus:outline-none"
                />
              </label>

              <label className="flex flex-col gap-1.5">
                <span className="font-label text-[12px] font-semibold text-kids-dark">
                  Message
                </span>
                <textarea
                  rows={3}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share your preferred program, school, or event details..."
                  className="w-full px-3.5 py-2.5 rounded-[14px] bg-[#FDF7FA] border border-[#E7DDE9] text-[13px] text-kids-dark focus:border-[#E11D74] focus:outline-none"
                />
              </label>

              {error && (
                <p role="alert" className="font-body text-[12px] text-error">
                  {error}
                </p>
              )}
            </div>

            {/* Dark Summary Footer Bar */}
            <div className="rounded-[24px] bg-kids-dark p-4 text-white shadow-[0_14px_32px_-8px_rgba(26,24,34,0.4)] flex items-center justify-between gap-3">
              <div className="min-w-0">
                <p className="font-body text-[11px] text-white/65">
                  Selected Program
                </p>
                <p className="font-title text-[14px] font-bold text-white truncate">
                  {interest}
                </p>
              </div>
              <button
                type="submit"
                className="px-5 py-2.5 rounded-full bg-gradient-to-r from-[#FF7A59] via-[#FF477E] to-[#E11D74] text-white font-label text-[13px] font-semibold inline-flex items-center gap-1.5 shadow-[0_8px_20px_-4px_rgba(225,29,116,0.45)] cursor-pointer shrink-0"
              >
                <span>Book Now</span>
                <MaterialIcon name="arrow_forward" className="text-[16px]" />
              </button>
            </div>
          </form>
        )}

        {bookings.length > 0 && (
          <section className="rounded-[22px] bg-white p-4 shadow-[0_6px_20px_-6px_rgba(26,24,34,0.08)] border border-[#F0EAF2] flex flex-col gap-2.5">
            <h2 className="font-title text-[14px] font-bold text-kids-dark">
              Your Booking Requests ({bookings.length})
            </h2>
            {bookings.map((bk) => (
              <div
                key={bk.id}
                className="rounded-[14px] bg-[#FDF7FA] border border-[#F0EAF2] p-3 flex items-center justify-between gap-2"
              >
                <div className="min-w-0">
                  <p className="font-title text-[13px] font-semibold text-kids-dark truncate">
                    {bk.interest}
                  </p>
                  <p className="font-body text-[11px] text-[#6B6678] truncate">
                    {bk.date} · {bk.time} · {bk.format}
                  </p>
                </div>
                <span className="px-2.5 py-1 rounded-full bg-[#FCE7F3] text-[#E11D74] font-label text-[10px] font-semibold shrink-0">
                  {bk.id}
                </span>
              </div>
            ))}
          </section>
        )}
      </main>

      <KidsBottomNavigation currentRoute="/kids/book" onNavigate={onNavigate} />
    </div>
  )
}
