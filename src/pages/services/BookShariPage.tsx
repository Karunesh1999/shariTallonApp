import React, { useState } from 'react'
import type { NavigateFn } from '../../types'
import { MaterialIcon } from '../../components/ui/MaterialIcon'
import { DatePicker } from '../../components/ui/DatePicker'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '../../components/ui/select'

interface BookShariPageProps {
  onNavigate: NavigateFn
  initialBookingType?: string
}

const BOOKING_TYPES = [
  'Free 15-Min Zoom Consultation',
  'House Concert / Private Event',
  'Family Concert / School Program',
]

export const BookShariPage: React.FC<BookShariPageProps> = ({
  onNavigate,
  initialBookingType,
}) => {
  const [fullName, setFullName] = useState('')
  const [email, setEmail] = useState('')
  const [bookingType, setBookingType] = useState(
    initialBookingType ?? BOOKING_TYPES[0],
  )
  const [preferredDate, setPreferredDate] = useState('')
  const [preferredTime, setPreferredTime] = useState('Morning')
  const [program, setProgram] = useState('Piano / Keyboard')
  const [location, setLocation] = useState('Online Worldwide (Zoom)')
  const [notes, setNotes] = useState('')
  const [submitted, setSubmitted] = useState(false)
  const [errorMsg, setErrorMsg] = useState('')

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!fullName.trim() || !email.includes('@')) {
      setErrorMsg('Please enter your full name and a valid email address.')
      return
    }
    setErrorMsg('')
    setSubmitted(true)
  }

  return (
    <div className="min-h-[100dvh] w-full max-w-[430px] sm:max-w-[480px] overflow-x-hidden mx-auto bg-surface flex flex-col relative pb-12">
      <header className="flex items-center justify-between px-page-margin pt-gutter-lg pb-gutter-md">
        <button
          type="button"
          onClick={() =>
            window.history.length > 1
              ? window.history.back()
              : onNavigate('/profile')
          }
          aria-label="Back"
          className="w-10 h-10 rounded-full bg-surface-container shadow-sm flex items-center justify-center text-on-surface cursor-pointer"
        >
          <MaterialIcon name="arrow_back" className="text-[22px]" />
        </button>
        <h1 className="font-headline text-headline-md text-on-surface">
          Book Shari
        </h1>
        <span className="w-10 h-10" />
      </header>

      <main className="flex flex-col gap-gutter-lg px-page-margin">
        {submitted ? (
          <section className="rounded-xl bg-surface-container p-section shadow-sm text-center flex flex-col items-center gap-gutter-md my-auto">
            <div className="w-16 h-16 rounded-full bg-kids-mint text-on-kids-mint flex items-center justify-center">
              <MaterialIcon name="check_circle" className="text-[36px]" filled />
            </div>
            <h2 className="font-headline text-headline-md text-on-surface">
              Enquiry Prepared!
            </h2>
            <p className="font-body text-body-md text-on-surface-variant">
              Thank you, {fullName}. Tap below to send your {bookingType.toLowerCase()} enquiry directly to Shari Tallon via email or her official website.
            </p>
            <a
              href={`mailto:shari.tallon@gmail.com?subject=${encodeURIComponent(`Enquiry: ${bookingType}`)}&body=${encodeURIComponent(`Name: ${fullName}\nEmail: ${email}\nProgram: ${program}\nLocation: ${location}\nPreferred Date: ${preferredDate || 'Flexible'} (${preferredTime})\n\n${notes}`)}`}
              className="min-h-[44px] px-section rounded-full bg-primary text-on-primary font-label text-label-lg inline-flex items-center justify-center gap-2"
            >
              <MaterialIcon name="mail" className="text-[18px]" />
              <span>Open Email to Shari</span>
            </a>
            <a
              href="https://sharitallonmusic.com/contact"
              target="_blank"
              rel="noopener noreferrer"
              className="font-label text-label-md text-primary hover:underline"
            >
              Visit sharitallonmusic.com/contact
            </a>
            <button
              type="button"
              onClick={() => setSubmitted(false)}
              className="font-label text-label-md text-on-surface-variant cursor-pointer hover:underline"
            >
              Edit Request
            </button>
          </section>
        ) : (
          <form
            onSubmit={handleSubmit}
            noValidate
            className="rounded-xl bg-surface-container p-gutter-xl shadow-sm flex flex-col gap-gutter-md"
          >
            <label className="flex flex-col gap-1.5">
              <span className="font-label text-label-md text-on-surface">
                Full Name *
              </span>
              <input
                type="text"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="Enter your full name"
                className="w-full min-h-[44px] px-3.5 py-2.5 rounded-DEFAULT bg-surface border border-outline text-body-md text-on-surface focus:border-primary focus:outline-none"
              />
            </label>

            <label className="flex flex-col gap-1.5">
              <span className="font-label text-label-md text-on-surface">
                Email Address *
              </span>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="w-full min-h-[44px] px-3.5 py-2.5 rounded-DEFAULT bg-surface border border-outline text-body-md text-on-surface focus:border-primary focus:outline-none"
              />
            </label>

            <div className="flex flex-col gap-1.5">
              <span className="font-label text-label-md text-on-surface">
                Booking Type
              </span>
              <Select value={bookingType} onValueChange={setBookingType}>
                <SelectTrigger aria-label="Booking Type">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {BOOKING_TYPES.map((type) => (
                    <SelectItem key={type} value={type}>
                      {type}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="flex flex-col gap-1.5">
              <span className="font-label text-label-md text-on-surface">
                Preferred Date (Future Only)
              </span>
              <DatePicker
                value={preferredDate}
                onChange={setPreferredDate}
                placeholder="YYYY-MM-DD"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <span className="font-label text-label-md text-on-surface">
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
                  <SelectItem value="Flexible">Flexible</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="flex flex-col gap-1.5">
              <span className="font-label text-label-md text-on-surface">
                Instrument or Program
              </span>
              <Select value={program} onValueChange={setProgram}>
                <SelectTrigger aria-label="Instrument or Program">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Piano / Keyboard">Piano / Keyboard</SelectItem>
                  <SelectItem value="Flute">Flute</SelectItem>
                  <SelectItem value="Guitar / Ukulele">Guitar / Ukulele</SelectItem>
                  <SelectItem value="Preschool Program (Toddle Tunes, Rainbow Rockers)">
                    Preschool Program (Toddle Tunes, Rainbow Rockers)
                  </SelectItem>
                  <SelectItem value="Exceptional Students">
                    Exceptional Students
                  </SelectItem>
                  <SelectItem value="House Concert / Private Event">
                    House Concert / Private Event
                  </SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="flex flex-col gap-1.5">
              <span className="font-label text-label-md text-on-surface">
                Location / Online
              </span>
              <Select value={location} onValueChange={setLocation}>
                <SelectTrigger aria-label="Location / Online">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Online Worldwide (Zoom)">
                    Online Worldwide (Zoom)
                  </SelectItem>
                  <SelectItem value="Toronto / GTA (In-Person)">
                    Toronto / GTA (In-Person)
                  </SelectItem>
                  <SelectItem value="To Be Discussed">To Be Discussed</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <label className="flex flex-col gap-1.5">
              <span className="font-label text-label-md text-on-surface">
                Notes (Optional)
              </span>
              <textarea
                rows={3}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Tell Shari about your event or learning goals..."
                className="w-full px-3.5 py-2.5 rounded-DEFAULT bg-surface border border-outline text-body-md text-on-surface focus:border-primary focus:outline-none"
              />
            </label>

            {errorMsg && (
              <p role="alert" className="font-body text-body-sm text-error">
                {errorMsg}
              </p>
            )}

            <button
              type="submit"
              className="w-full min-h-[48px] rounded-full bg-primary text-on-primary font-label text-label-lg shadow-sm hover:opacity-95 cursor-pointer"
            >
              Send Request
            </button>

            <a
              href="mailto:shari.tallon@gmail.com"
              className="text-center font-label text-label-md text-primary hover:underline py-1"
            >
              Or email shari.tallon@gmail.com directly
            </a>
          </form>
        )}
      </main>
    </div>
  )
}
