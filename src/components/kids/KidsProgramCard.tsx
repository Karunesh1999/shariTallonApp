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
    <article className="rounded-xl bg-white overflow-hidden shadow-xs border border-outline-variant/20 flex flex-col">
      <div className="w-full h-44 bg-kids-mint/30 overflow-hidden relative">
        <img
          src={program.image}
          alt={program.title}
          className="w-full h-full object-cover"
          loading="lazy"
        />
        <span
          className={`absolute top-3 left-3 px-3 py-1 rounded-full ${program.bgClass} ${program.textClass} font-label text-label-sm`}
        >
          {program.ageGroup}
        </span>
      </div>
      <div className="p-gutter-lg flex flex-col gap-2">
        <h3 className="font-title text-title-md text-kids-text">{program.title}</h3>
        <p className="font-body text-body-sm text-primary flex items-start gap-1.5">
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
          className="mt-1 w-full min-h-[42px] rounded-full bg-primary text-on-primary font-label text-label-md cursor-pointer hover:opacity-95"
        >
          Enquire
        </button>
      </div>
    </article>
  )
}
