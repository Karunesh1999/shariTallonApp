import React from 'react'
import type { KidsInstrumentItem } from '../../types'

interface InstrumentCardProps {
  instrument: KidsInstrumentItem
}

export const InstrumentCard: React.FC<InstrumentCardProps> = ({ instrument }) => {
  return (
    <article className="rounded-[22px] bg-white p-3 shadow-[0_8px_28px_-8px_rgba(26,24,34,0.08)] border border-[#F0EAF2] flex flex-col gap-3">
      <div className="w-full h-40 rounded-[16px] bg-kids-lavender/30 overflow-hidden relative">
        <img
          src={instrument.image}
          alt={instrument.name}
          className="w-full h-full object-cover object-top"
          loading="lazy"
        />
        <span className="absolute top-2.5 left-2.5 px-3 py-1 rounded-full bg-white/95 text-kids-dark font-label text-label-sm shadow-xs">
          {instrument.category}
        </span>
      </div>
      <div className="px-1.5 pb-1 flex flex-col gap-1.5">
        <h3 className="font-title text-title-md text-kids-dark">
          {instrument.name}
        </h3>
        {instrument.examples && (
          <div className="flex flex-wrap gap-1.5 pt-1">
            {instrument.examples.map((ex) => (
              <span
                key={ex}
                className="px-2.5 py-1 rounded-full bg-[#FDF2F8] text-[#BE185D] font-label text-label-sm border border-[#FCE7F3]"
              >
                {ex}
              </span>
            ))}
          </div>
        )}
      </div>
    </article>
  )
}
