import React, { useState } from 'react'
import { BOOKING_OPTIONS } from '../data/appData'
import { MaterialIcon } from '../components/ui/MaterialIcon'
import { DatePicker } from '../components/ui/DatePicker'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '../components/ui/select'

interface BookPageProps {
  initialBookingType?: string
}

export const BookPage: React.FC<BookPageProps> = ({ initialBookingType }) => {
  const [selectedBookingType, setSelectedBookingType] = useState<string>(
    initialBookingType || BOOKING_OPTIONS[0].value,
  )
  const [fullName, setFullName] = useState('')
  const [email, setEmail] = useState('')
  const [preferredDate, setPreferredDate] = useState<string>('')
  const [preferredTime, setPreferredTime] = useState('Morning')
  const [program, setProgram] = useState('Piano / Keyboard')
  const [location, setLocation] = useState('Online Worldwide (Zoom)')
  const [message, setMessage] = useState('')

  const [nameError, setNameError] = useState(false)
  const [emailError, setEmailError] = useState(false)
  const [dateError, setDateError] = useState(false)
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const isNameValid = fullName.trim().length > 0
    const isEmailValid = email.trim().length > 0 && email.includes('@')
    
    // Future date validation
    let isDateValid = true
    if (preferredDate.trim()) {
      const d = new Date(preferredDate + 'T00:00:00')
      const today = new Date()
      today.setHours(0, 0, 0, 0)
      if (isNaN(d.getTime()) || d < today) {
        isDateValid = false
      }
    }

    setNameError(!isNameValid)
    setEmailError(!isEmailValid)
    setDateError(!isDateValid)
    setSubmitted(isNameValid && isEmailValid && isDateValid)
  }

  return (
    <main className="flex-1 px-page-margin pt-5 flex flex-col gap-5">
      {/* Booking Type Selector (3 cards) */}
      <section aria-labelledby="booking-type-heading" className="flex flex-col gap-3">
        <h2 id="booking-type-heading" className="font-title text-title-md text-on-surface">
          1. Choose Enquiry Type
        </h2>
        <div className="flex flex-col gap-2.5" role="radiogroup" aria-label="Booking type">
          {BOOKING_OPTIONS.map((option) => {
            const isSelected = selectedBookingType === option.value
            return (
              <button
                key={option.id}
                type="button"
                onClick={() => setSelectedBookingType(option.value)}
                aria-pressed={isSelected}
                className={`text-left w-full rounded-md p-4 flex items-start gap-3 transition-colors duration-state-change ease-state-change cursor-pointer ${
                  isSelected
                    ? 'bg-surface-container border-2 border-primary shadow-[0_8px_20px_-6px_rgba(94,75,110,0.14)]'
                    : 'bg-surface-container-lowest border border-outline-variant hover:border-primary/40'
                }`}
              >
                <MaterialIcon
                  name={option.icon}
                  className="text-primary text-[22px] mt-0.5 shrink-0"
                />
                <div className="flex-1 flex flex-col justify-center">
                  <span
                    className={`font-title text-title-md ${
                      isSelected ? 'text-primary' : 'text-on-surface'
                    }`}
                  >
                    {option.title}
                  </span>
                </div>
                <MaterialIcon
                  name={isSelected ? 'check_circle' : 'radio_button_unchecked'}
                  className={`text-[20px] shrink-0 ${
                    isSelected ? 'text-primary' : 'text-outline'
                  }`}
                  filled={isSelected}
                />
              </button>
            )
          })}
        </div>
      </section>

      {/* Booking Request Form */}
      <form
        onSubmit={handleSubmit}
        noValidate
        className="rounded-lg bg-surface-container p-5 shadow-[0_8px_24px_-6px_rgba(94,75,110,0.10)] border border-outline-variant/60 flex flex-col gap-4"
      >
        <h2 className="font-title text-title-md text-on-surface">2. Request Details</h2>

        {/* Full Name */}
        <label className="flex flex-col gap-1.5">
          <span className="font-label text-label-lg text-on-surface">Full Name *</span>
          <input
            type="text"
            required
            value={fullName}
            onChange={(e) => {
              setFullName(e.target.value)
              if (nameError && e.target.value.trim()) setNameError(false)
            }}
            aria-invalid={nameError || undefined}
            placeholder="Enter your full name"
            className="w-full min-h-[44px] px-3.5 py-2.5 rounded-DEFAULT bg-surface-container-lowest border border-outline text-body-md text-on-surface placeholder:text-on-surface-variant/60 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none"
          />
          {nameError && (
            <span role="alert" className="font-body text-body-sm text-error">
              Please enter your full name.
            </span>
          )}
        </label>

        {/* Email Address */}
        <label className="flex flex-col gap-1.5">
          <span className="font-label text-label-lg text-on-surface">
            Email Address *
          </span>
          <div className="relative flex items-center">
            <MaterialIcon
              name="mail"
              className="text-on-surface-variant text-[20px] absolute left-3.5 pointer-events-none"
            />
            <input
              type="email"
              required
              value={email}
              onChange={(e) => {
                setEmail(e.target.value)
                if (emailError && e.target.value.includes('@')) setEmailError(false)
              }}
              aria-invalid={emailError || undefined}
              placeholder="you@example.com"
              inputMode="email"
              className="w-full min-h-[44px] pl-10 pr-3.5 py-2.5 rounded-DEFAULT bg-surface-container-lowest border border-outline text-body-md text-on-surface placeholder:text-on-surface-variant/60 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none"
            />
          </div>
          {emailError && (
            <span role="alert" className="font-body text-body-sm text-error">
              Please enter a valid email address.
            </span>
          )}
        </label>

        {/* Booking Type Dropdown */}
        <div className="flex flex-col gap-1.5">
          <span className="font-label text-label-lg text-on-surface">Booking Type</span>
          <Select
            value={selectedBookingType}
            onValueChange={setSelectedBookingType}
          >
            <SelectTrigger aria-label="Booking Type">
              <SelectValue placeholder="Select booking type" />
            </SelectTrigger>
            <SelectContent>
              {BOOKING_OPTIONS.map((option) => (
                <SelectItem key={option.id} value={option.value}>
                  {option.value}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Preferred Date: Manual Input & Calendar Picker (Future Only) */}
        <div className="flex flex-col gap-1.5">
          <div className="flex items-center justify-between">
            <span className="font-label text-label-lg text-on-surface">
              Preferred Date
            </span>
            <span className="font-label text-label-sm text-primary">
              Future booking only
            </span>
          </div>
          <DatePicker
            value={preferredDate}
            onChange={(val) => {
              setPreferredDate(val)
              if (dateError) setDateError(false)
            }}
            placeholder="YYYY-MM-DD (e.g. 2026-12-15)"
          />
          {dateError && (
            <span role="alert" className="font-body text-body-sm text-error">
              Please enter a valid future date for your booking.
            </span>
          )}
          <p className="font-body text-body-sm text-on-surface-variant">
            Type date manually or click the calendar icon to pick any future date.
          </p>
        </div>

        {/* Preferred Time */}
        <div className="flex flex-col gap-1.5">
          <span className="font-label text-label-lg text-on-surface">Preferred Time</span>
          <Select value={preferredTime} onValueChange={setPreferredTime}>
            <SelectTrigger aria-label="Preferred Time">
              <SelectValue placeholder="Select preferred time" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="Morning">Morning</SelectItem>
              <SelectItem value="Afternoon">Afternoon</SelectItem>
              <SelectItem value="Evening">Evening</SelectItem>
              <SelectItem value="Flexible">Flexible</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Instrument or Program */}
        <div className="flex flex-col gap-1.5">
          <span className="font-label text-label-lg text-on-surface">
            Instrument or Program
          </span>
          <Select value={program} onValueChange={setProgram}>
            <SelectTrigger aria-label="Instrument or Program">
              <SelectValue placeholder="Select program" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="Piano / Keyboard">Piano / Keyboard</SelectItem>
              <SelectItem value="Flute">Flute</SelectItem>
              <SelectItem value="Guitar / Ukulele">Guitar / Ukulele</SelectItem>
              <SelectItem value="Singing / Drums / Music Theory">
                Singing / Drums / Music Theory
              </SelectItem>
              <SelectItem value="Preschool Program (Toddle Tunes, Rainbow Rockers)">
                Preschool Program (Toddle Tunes, Rainbow Rockers)
              </SelectItem>
              <SelectItem value="Exceptional Students">Exceptional Students</SelectItem>
              <SelectItem value="House Concert / Private Event">
                House Concert / Private Event
              </SelectItem>
              <SelectItem value="Family Concert / School Program">
                Family Concert / School Program
              </SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Location / Online */}
        <div className="flex flex-col gap-1.5">
          <span className="font-label text-label-lg text-on-surface">
            Location / Online
          </span>
          <Select value={location} onValueChange={setLocation}>
            <SelectTrigger aria-label="Location / Online">
              <SelectValue placeholder="Select location" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="Online Worldwide (Zoom)">
                Online Worldwide (Zoom)
              </SelectItem>
              <SelectItem value="Toronto / GTA (Inquire for In-Person)">
                Toronto / GTA (Inquire for In-Person)
              </SelectItem>
              <SelectItem value="To Be Discussed">To Be Discussed</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Short Message */}
        <label className="flex flex-col gap-1.5">
          <span className="font-label text-label-lg text-on-surface">Short Message</span>
          <textarea
            rows={3}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Share student age, event details, or musical goals..."
            className="w-full px-3.5 py-2.5 rounded-DEFAULT bg-surface-container-lowest border border-outline text-body-md text-on-surface placeholder:text-on-surface-variant/60 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none"
          />
        </label>

        {/* Form Status Feedback */}
        {submitted && (
          <div className="rounded-DEFAULT bg-surface-container-lowest p-3.5 border border-primary/40 flex flex-col gap-2 text-body-sm text-on-surface">
            <div className="flex items-center gap-2 text-success font-title">
              <MaterialIcon name="check_circle" className="text-[20px]" filled />
              <span>Enquiry details prepared!</span>
            </div>
            <p className="text-on-surface-variant">
              Click below to send this request directly to Shari Tallon via your email app.
            </p>
            <a
              href={`mailto:shari.tallon@gmail.com?subject=${encodeURIComponent(
                `Booking Request: ${selectedBookingType}`,
              )}&body=${encodeURIComponent(
                `Name: ${fullName}\nEmail: ${email}\nBooking Type: ${selectedBookingType}\nPreferred Date: ${preferredDate || 'Flexible'}\nPreferred Time: ${preferredTime}\nProgram: ${program}\nLocation: ${location}\nMessage: ${message}`,
              )}`}
              className="inline-flex items-center justify-center gap-2 py-2 px-4 rounded-sm bg-primary text-on-primary font-label text-label-sm hover:bg-secondary transition-colors"
            >
              <MaterialIcon name="mail" className="text-[18px]" />
              <span>Send via Email Client</span>
            </a>
          </div>
        )}

        {/* Primary & Secondary CTAs */}
        <div className="flex flex-col gap-2.5 pt-1">
          <button
            type="submit"
            className="w-full inline-flex items-center justify-center gap-2 min-h-[44px] px-6 py-3 rounded-md bg-primary text-on-primary shadow-sm hover:bg-secondary active:scale-[0.98] transition-colors duration-state-change ease-state-change cursor-pointer"
          >
            <span className="font-label text-label-lg">Send Booking Request</span>
          </button>

          <a
            href="mailto:shari.tallon@gmail.com"
            className="w-full inline-flex items-center justify-center gap-2 min-h-[44px] px-6 py-3 rounded-md bg-surface-container-lowest text-primary border border-primary/25 hover:bg-surface-container-low transition-colors duration-state-change ease-state-change"
          >
            <MaterialIcon name="mail" className="text-[18px]" />
            <span className="font-label text-label-lg">Email Shari (shari.tallon@gmail.com)</span>
          </a>
        </div>
      </form>
    </main>
  )
}
