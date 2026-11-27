import React from 'react'

interface MaterialIconProps {
  name: string
  className?: string
  filled?: boolean
}

export const MaterialIcon: React.FC<MaterialIconProps> = ({
  name,
  className = 'text-[22px]',
  filled = false,
}) => {
  return (
    <span
      className={`material-symbols-outlined ${className}`}
      style={filled ? { fontVariationSettings: "'FILL' 1" } : undefined}
      aria-hidden="true"
    >
      {name}
    </span>
  )
}
