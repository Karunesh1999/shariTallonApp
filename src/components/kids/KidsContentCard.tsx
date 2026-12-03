import React from 'react'

interface KidsContentCardProps {
  eyebrow?: string
  title: string
  description: string
  image: string
  imageAlt?: string
  bgClass?: string
  children?: React.ReactNode
  onClick?: () => void
}

export const KidsContentCard: React.FC<KidsContentCardProps> = ({
  eyebrow,
  title,
  description,
  image,
  imageAlt,
  bgClass = 'bg-white',
  children,
  onClick,
}) => {
  const Tag = onClick ? 'button' : 'article'
  return (
    <Tag
      {...(onClick ? { type: 'button' as const, onClick } : {})}
      className={`w-full text-left rounded-xl ${bgClass} overflow-hidden shadow-sm border border-outline-variant/30 flex flex-col ${
        onClick ? 'cursor-pointer hover:opacity-95 active:scale-[0.99] transition-transform' : ''
      }`}
    >
      <div className="w-full h-44 bg-kids-mint/30 overflow-hidden">
        <img
          src={image}
          alt={imageAlt ?? title}
          className="w-full h-full object-cover object-top"
          loading="lazy"
        />
      </div>
      <div className="p-gutter-lg flex flex-col gap-gutter-xs">
        {eyebrow && (
          <span className="font-label text-label-sm text-primary uppercase tracking-wider">
            {eyebrow}
          </span>
        )}
        <h3 className="font-title text-title-md text-kids-text">{title}</h3>
        <p className="font-body text-body-md text-on-surface-variant text-pretty">
          {description}
        </p>
        {children}
      </div>
    </Tag>
  )
}
