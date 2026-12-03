import React from 'react'
import type { KidsProgramItem } from '../../types'
import { MaterialIcon } from '../ui/MaterialIcon'

interface KidsProgramCardProps {
  program: KidsProgramItem
  onBook: (programTitle: string) => void
}

export const KidsProgramCard: React.FC<KidsProgramCardProps> = ({
  program,
  onBook,
}) => {
  return (
    <article className="rounded-[22px] bg-white p-3 shadow-[0_8px_28px_-8px_rgba(26,24,34,0.08)] border border-[#F0EAF2] flex flex-col gap-3">
      <div className="w-full h-44 rounded-[16px] bg-kids-pink/40 overflow-hidden relative">
        <img
          src={program.image}
          alt={program.title}
          className="w-full h-full object-cover"
          loading="lazy"
        />
        <span className="absolute top-2.5 left-2.5 px-3 py-1 rounded-full bg-white/95 text-kids-dark font-label text-label-sm shadow-xs">
          {program.ageGroup}
        </span>
      </div>
      <div className="px-1.5 pb-1 flex flex-col gap-2">
        <h3 className="font-title text-title-md text-kids-dark">
          {program.title}
        </h3>
        <p className="font-body text-body-sm text-[#E11D74] flex items-start gap-1.5">
          <MaterialIcon name="location_on" className="text-[16px] shrink-0 mt-0.5" />
          <span>{program.location}</span>
        </p>
        {program.schedule && (
          <p className="font-body text-body-sm text-on-surface-variant">
            {program.schedule}
          </p>
        )}
        <p className="font-body text-body-sm text-on-surface-variant">
          {program.instruments.join(' · ')}
        </p>
        <button
          type="button"
          onClick={() => onBook(program.title)}
          className="mt-1 w-full min-h-[44px] rounded-full bg-gradient-to-r from-[#FF7A59] via-[#FF477E] to-[#E11D74] text-white font-label text-label-md shadow-sm cursor-pointer hover:opacity-95 inline-flex items-center justify-center gap-1.5"
        >
          <span>Enquire Now</span>
          <MaterialIcon name="arrow_forward" className="text-[16px]" />
        </button>
      </div>
    </article>
  )
}
