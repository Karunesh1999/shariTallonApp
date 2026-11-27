import React, { useState, useRef, useEffect } from 'react'
import { ChevronLeft, ChevronRight, Calendar as CalendarIcon, AlertCircle } from 'lucide-react'
import { cn } from '../../lib/utils'

interface DatePickerProps {
  value: string // Format: YYYY-MM-DD
  onChange: (value: string) => void
  placeholder?: string
  className?: string
  label?: string
}

const MONTH_NAMES = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
]

const DAYS_OF_WEEK = ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa']

function formatDateISO(year: number, month: number, day: number): string {
  const y = year.toString()
  const m = (month + 1).toString().padStart(2, '0')
  const d = day.toString().padStart(2, '0')
  return `${y}-${m}-${d}`
}

function getToday(): Date {
  const d = new Date()
  d.setHours(0, 0, 0, 0)
  return d
}

export const DatePicker: React.FC<DatePickerProps> = ({
  value,
  onChange,
  placeholder = 'YYYY-MM-DD',
  className,
  label,
}) => {
  const [isOpen, setIsOpen] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const containerRef = useRef<HTMLDivElement>(null)

  const parsedValueDate = value ? new Date(value + 'T00:00:00') : null

  const [viewYear, setViewYear] = useState<number>(() => {
    return parsedValueDate && !isNaN(parsedValueDate.getTime())
      ? parsedValueDate.getFullYear()
      : getToday().getFullYear()
  })

  const [viewMonth, setViewMonth] = useState<number>(() => {
    return parsedValueDate && !isNaN(parsedValueDate.getTime())
      ? parsedValueDate.getMonth()
      : getToday().getMonth()
  })

  const today = getToday()

  const toggleOpen = () => {
    setIsOpen((prev) => {
      const next = !prev
      if (next && value) {
        const d = new Date(value + 'T00:00:00')
        if (!isNaN(d.getTime())) {
          setViewYear(d.getFullYear())
          setViewMonth(d.getMonth())
        }
      }
      return next
    })
  }

  // Handle outside click to close calendar popup
  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setIsOpen(false)
      }
    }
    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside)
    }
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [isOpen])

  // Validate date is strictly in the future or today
  const validateFutureDate = (val: string): boolean => {
    if (!val.trim()) {
      setError(null)
      return true
    }

    // Check format YYYY-MM-DD
    const regex = /^\d{4}-\d{2}-\d{2}$/
    if (!regex.test(val)) {
      setError('Please enter date in YYYY-MM-DD format')
      return false
    }

    const d = new Date(val + 'T00:00:00')
    if (isNaN(d.getTime())) {
      setError('Please enter a valid date')
      return false
    }

    if (d < today) {
      setError('Events/concerts must be booked for future dates only')
      return false
    }

    setError(null)
    return true
  }

  // Handle manual input change
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newVal = e.target.value
    onChange(newVal)
    validateFutureDate(newVal)
  }

  // Month navigation
  const canGoPrev =
    viewYear > today.getFullYear() ||
    (viewYear === today.getFullYear() && viewMonth > today.getMonth())

  const handlePrevMonth = () => {
    if (!canGoPrev) return
    if (viewMonth === 0) {
      setViewMonth(11)
      setViewYear(viewYear - 1)
    } else {
      setViewMonth(viewMonth - 1)
    }
  }

  const handleNextMonth = () => {
    if (viewMonth === 11) {
      setViewMonth(0)
      setViewYear(viewYear + 1)
    } else {
      setViewMonth(viewMonth + 1)
    }
  }

  // Select day from calendar
  const handleSelectDay = (day: number) => {
    const selectedDate = new Date(viewYear, viewMonth, day)
    selectedDate.setHours(0, 0, 0, 0)
    if (selectedDate < today) return

    const isoStr = formatDateISO(viewYear, viewMonth, day)
    onChange(isoStr)
    setError(null)
    setIsOpen(false)
  }

  // Calculate calendar grid for viewYear & viewMonth
  const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate()
  const firstDayIndex = new Date(viewYear, viewMonth, 1).getDay()

  const calendarDays: Array<{ day: number; isPast: boolean; isSelected: boolean; isToday: boolean }> = []
  for (let i = 1; i <= daysInMonth; i++) {
    const d = new Date(viewYear, viewMonth, i)
    d.setHours(0, 0, 0, 0)
    const isPast = d < today
    const isToday = d.getTime() === today.getTime()
    const isSelected = value === formatDateISO(viewYear, viewMonth, i)
    calendarDays.push({ day: i, isPast, isSelected, isToday })
  }

  return (
    <div ref={containerRef} className={cn('relative flex flex-col gap-1.5 w-full', className)}>
      {label && <span className="font-label text-label-lg text-on-surface">{label}</span>}

      {/* Manual Input Field with Calendar Trigger Button */}
      <div className="relative flex items-center">
        <input
          type="text"
          value={value}
          onChange={handleInputChange}
          placeholder={placeholder}
          aria-label={label || 'Preferred Date'}
          aria-invalid={!!error}
          className={cn(
            'w-full min-h-[44px] pl-3.5 pr-11 py-2.5 rounded-DEFAULT bg-surface-container-lowest border text-body-md text-on-surface',
            'placeholder:text-on-surface-variant/60 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-colors',
            error ? 'border-error text-error' : 'border-outline',
          )}
        />
        <button
          type="button"
          onClick={toggleOpen}
          aria-label="Open calendar to pick date"
          aria-expanded={isOpen}
          className="absolute right-2 inline-flex items-center justify-center w-8 h-8 rounded-full text-primary hover:bg-surface-container transition-colors cursor-pointer"
        >
          <CalendarIcon className="w-5 h-5" />
        </button>
      </div>

      {/* Error message */}
      {error && (
        <div className="flex items-center gap-1.5 text-error text-body-sm font-label">
          <AlertCircle className="w-4 h-4 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      {/* Floating Interactive Calendar Popup */}
      {isOpen && (
        <div className="absolute top-[calc(100%+6px)] left-0 right-0 z-50 p-4 rounded-md bg-surface-container-lowest border border-outline-variant shadow-[0_16px_36px_-6px_rgba(94,75,110,0.22)] animate-in fade-in-0 zoom-in-95 duration-state-change">
          {/* Calendar Header */}
          <div className="flex items-center justify-between mb-3 pb-2 border-b border-outline-variant">
            <span className="font-title text-title-md text-on-surface">
              {MONTH_NAMES[viewMonth]} {viewYear}
            </span>
            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={handlePrevMonth}
                disabled={!canGoPrev}
                aria-label="Previous month"
                className={cn(
                  'inline-flex items-center justify-center w-8 h-8 rounded-full text-primary hover:bg-surface-container transition-colors cursor-pointer',
                  !canGoPrev && 'opacity-30 cursor-not-allowed hover:bg-transparent',
                )}
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={handleNextMonth}
                aria-label="Next month"
                className="inline-flex items-center justify-center w-8 h-8 rounded-full text-primary hover:bg-surface-container transition-colors cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Weekday Labels */}
          <div className="grid grid-cols-7 gap-1 text-center mb-1.5">
            {DAYS_OF_WEEK.map((day) => (
              <span
                key={day}
                className="font-label text-label-sm text-on-surface-variant/80 py-1"
              >
                {day}
              </span>
            ))}
          </div>

          {/* Days Grid */}
          <div className="grid grid-cols-7 gap-1 text-center tabular-nums">
            {/* Empty slots for start offset */}
            {Array.from({ length: firstDayIndex }).map((_, i) => (
              <div key={`empty-${i}`} className="min-h-[36px]" />
            ))}

            {calendarDays.map(({ day, isPast, isSelected, isToday }) => (
              <button
                key={day}
                type="button"
                disabled={isPast}
                onClick={() => handleSelectDay(day)}
                className={cn(
                  'min-h-[36px] min-w-[36px] rounded-sm text-body-sm font-label transition-colors duration-state-change flex items-center justify-center',
                  isPast && 'text-on-surface-variant/30 cursor-not-allowed',
                  !isPast && !isSelected && 'hover:bg-surface-container text-on-surface cursor-pointer',
                  isToday && !isSelected && 'border border-primary font-bold text-primary',
                  isSelected && 'bg-primary text-on-primary shadow-xs font-semibold cursor-pointer',
                )}
              >
                {day}
              </button>
            ))}
          </div>

          {/* Helper caption */}
          <div className="mt-3 pt-2 border-t border-outline-variant flex items-center justify-between text-label-sm text-on-surface-variant">
            <span>* Past dates disabled</span>
            <button
              type="button"
              onClick={() => {
                const tomorrow = new Date(today)
                tomorrow.setDate(tomorrow.getDate() + 1)
                const str = formatDateISO(
                  tomorrow.getFullYear(),
                  tomorrow.getMonth(),
                  tomorrow.getDate(),
                )
                onChange(str)
                setError(null)
                setIsOpen(false)
              }}
              className="text-primary hover:underline font-label cursor-pointer"
            >
              Select Tomorrow
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
export default DatePicker
