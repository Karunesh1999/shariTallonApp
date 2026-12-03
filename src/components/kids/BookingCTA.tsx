import React from 'react'
import type { NavigateFn } from '../../types'
import { MaterialIcon } from '../ui/MaterialIcon'

interface BookingCTAProps {
  title: string
  subtitle?: string
  buttonLabel?: string
  programInterest?: string
  onNavigate: NavigateFn
}

export const BookingCTA: React.FC<BookingCTAProps> = ({
  title,
  buttonLabel = 'Book Now',
  programInterest,
  onNavigate,
}) => {
  return (
    <section className="rounded-[24px] bg-kids-dark text-white p-5 shadow-md flex items-center justify-between gap-3">
      <div className="min-w-0 flex-1">
        <h3 className="font-title text-title-sm text-white leading-snug">
          {title}
        </h3>
      </div>
      <button
        type="button"
        onClick={() => onNavigate('/kids/book', { programInterest })}
        className="shrink-0 whitespace-nowrap inline-flex items-center justify-center gap-1.5 min-h-[42px] px-4 rounded-full bg-gradient-to-r from-[#FF7A59] via-[#FF477E] to-[#E11D74] text-white font-label text-label-md shadow-sm cursor-pointer hover:opacity-95"
      >
        <span>{buttonLabel}</span>
        <MaterialIcon name="arrow_forward" className="text-[16px]" />
      </button>
    </section>
  )
}
