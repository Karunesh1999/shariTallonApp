import React from 'react'
import type { KidsInstrumentItem } from '../../types'

interface InstrumentCardProps {
  instrument: KidsInstrumentItem
}

export const InstrumentCard: React.FC<InstrumentCardProps> = ({ instrument }) => {
  return (
    <article className="rounded-xl bg-white overflow-hidden shadow-sm border border-outline-variant/30 flex flex-col">
      <div className="w-full h-40 bg-kids-lavender/30 overflow-hidden relative">
        <img
          src={instrument.image}
          alt={instrument.name}
          className="w-full h-full object-cover object-top"
          loading="lazy"
        />
        <span
          className={`absolute top-3 left-3 px-3 py-1 rounded-full ${instrument.bgClass} ${instrument.textClass} font-label text-label-sm shadow-xs`}
        >
          {instrument.category}
        </span>
      </div>
      <div className="p-gutter-lg flex flex-col gap-gutter-xs">
        <h3 className="font-title text-title-md text-kids-text">
          {instrument.name}
        </h3>
        <p className="font-body text-body-md text-on-surface-variant text-pretty">
          {instrument.description}
        </p>
        {instrument.examples && (
          <div className="flex flex-wrap gap-1.5 pt-2">
            {instrument.examples.map((ex) => (
              <span
                key={ex}
                className="px-2.5 py-1 rounded-full bg-kids-mint/60 text-on-kids-mint font-label text-label-sm"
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
