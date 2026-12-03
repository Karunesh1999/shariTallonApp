import React from 'react'

interface KidsContentCardProps {
  eyebrow?: string
  title: string
  description?: string
  image: string
  imageAlt?: string
  children?: React.ReactNode
  onClick?: () => void
}

export const KidsContentCard: React.FC<KidsContentCardProps> = ({
  eyebrow,
  title,
  description,
  image,
  imageAlt,
  children,
  onClick,
}) => {
  const Tag = onClick ? 'button' : 'article'
  return (
    <Tag
      {...(onClick ? { type: 'button' as const, onClick } : {})}
      className={`w-full text-left rounded-[22px] bg-white p-3 shadow-[0_8px_28px_-8px_rgba(26,24,34,0.08)] border border-[#F0EAF2] flex flex-col gap-3 ${
        onClick
          ? 'cursor-pointer hover:shadow-md active:scale-[0.99] transition-all'
          : ''
      }`}
    >
      <div className="w-full h-44 rounded-[16px] bg-kids-lavender/40 overflow-hidden relative">
        <img
          src={image}
          alt={imageAlt ?? title}
          className="w-full h-full object-cover object-top"
          loading="lazy"
        />
        {eyebrow && (
          <span className="absolute top-2.5 left-2.5 px-3 py-1 rounded-full bg-white/95 backdrop-blur-xs text-kids-dark font-label text-label-sm shadow-xs">
            {eyebrow}
          </span>
        )}
      </div>
      <div className="px-1.5 pb-1 flex flex-col gap-1">
        <h3 className="font-title text-title-md text-kids-dark leading-snug">
          {title}
        </h3>
        {description && (
          <p className="font-body text-body-sm text-on-surface-variant text-pretty">
            {description}
          </p>
        )}
        {children}
      </div>
    </Tag>
  )
}
