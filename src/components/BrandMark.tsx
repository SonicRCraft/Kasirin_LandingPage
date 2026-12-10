interface BrandMarkProps {
  className?: string
  inverted?: boolean
}

export function BrandMark({ className = 'h-8 w-8', inverted = false }: BrandMarkProps) {
  const bg = inverted ? '#FFFFFF' : '#2563EB'
  const fg = inverted ? '#2563EB' : '#FFFFFF'
  const bar1 = inverted ? '#FFFFFF' : '#1E40AF'
  const bar2 = inverted ? '#DBEAFE' : '#64748B'
  const bar3 = inverted ? '#93C5FD' : '#059669'

  return (
    <svg
      viewBox="0 0 36 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <rect width="36" height="36" rx="9" fill={bg} />
      <path
        d="M10 8.5C10 7.67157 10.6716 7 11.5 7H24.5C25.3284 7 26 7.67157 26 8.5V28.5L23.3 26.7L20.65 28.5L18 26.7L15.35 28.5L12.7 26.7L10 28.5V8.5Z"
        fill={fg}
      />
      <rect x="13" y="11" width="10" height="2.2" rx="1" fill={bar1} />
      <rect x="13" y="15.5" width="6.5" height="2" rx="1" fill={bar2} opacity="0.7" />
      <rect x="13" y="19.5" width="10" height="2.2" rx="1" fill={bar3} />
    </svg>
  )
}
