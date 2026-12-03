import React from 'react'
import { MaterialIcon } from '../ui/MaterialIcon'

interface KidsSectionHeaderProps {
  title: string
  subtitle?: string
  actionLabel?: string
  onAction?: () => void
}

export const KidsSectionHeader: React.FC<KidsSectionHeaderProps> = ({
  title,
  subtitle,
  actionLabel,
  onAction,
}) => {
  return (
    <div className="flex items-center justify-between gap-gutter-sm">
      <div className="flex flex-col">
        <h2 className="font-title text-title-md text-kids-text">{title}</h2>
        {subtitle && (
          <p className="font-body text-body-sm text-on-surface-variant">
            {subtitle}
          </p>
        )}
      </div>
      {onAction && (
        <button
          type="button"
          onClick={onAction}
          aria-label={actionLabel ?? `See all ${title}`}
          className="inline-flex items-center gap-1 text-primary font-label text-label-md shrink-0 cursor-pointer hover:underline"
        >
          {actionLabel && <span>{actionLabel}</span>}
          <MaterialIcon name="chevron_right" className="text-[20px]" />
        </button>
      )}
    </div>
  )
}
