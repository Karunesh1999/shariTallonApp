import React from 'react'

interface ButterflyLogoProps {
  className?: string
}

export const ButterflyLogo: React.FC<ButterflyLogoProps> = ({
  className = 'w-7 h-7 text-primary shrink-0',
}) => {
  return (
    <svg className={className} viewBox="0 0 32 32" fill="none" aria-hidden="true">
      <path
        d="M16 15C13.5 9.5 7 6.5 4.5 9.5C2.5 12 5 17 10 17.5C6.5 19 5.5 23.5 8 25C10.5 26.5 14 22.5 16 18.5C18 22.5 21.5 26.5 24 25C26.5 23.5 25.5 19 22 17.5C27 17 29.5 12 27.5 9.5C25 6.5 18.5 9.5 16 15Z"
        fill="currentColor"
        fillOpacity="0.18"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path
        d="M16 10V23"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </svg>
  )
}
