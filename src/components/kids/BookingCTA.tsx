import React from 'react'
import type { NavigateFn } from '../../types'
import { MaterialIcon } from '../ui/MaterialIcon'

interface BookingCTAProps {
  title: string
  subtitle: string
  buttonLabel?: string
  programInterest?: string
  onNavigate: NavigateFn
  bgClass?: string
}

export const BookingCTA: React.FC<BookingCTAProps> = ({
  title,
  subtitle,
  buttonLabel = 'Book / Contact Shari',
  programInterest,
  onNavigate,
  bgClass = 'bg-kids-lavender/60',
}) => {
  return (
    <section
      className={`rounded-xl ${bgClass} p-gutter-xl shadow-sm flex flex-col gap-gutter-sm text-center items-center`}
    >
      <h3 className="font-title text-title-md text-kids-text">{title}</h3>
      <p className="font-body text-body-sm text-on-surface-variant max-w-xs">
        {subtitle}
      </p>
      <button
        type="button"
        onClick={() => onNavigate('/kids/book', { programInterest })}
        className="mt-1 inline-flex items-center justify-center gap-2 min-h-[44px] px-6 rounded-full bg-primary text-on-primary font-label text-label-lg shadow-sm cursor-pointer hover:opacity-95"
      >
        <MaterialIcon name="calendar_month" className="text-[18px]" />
        <span>{buttonLabel}</span>
      </button>
    </section>
  )
}
