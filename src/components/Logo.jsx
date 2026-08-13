export default function Logo({ className = 'h-8', invert = false }) {
  const word = invert ? '#FFFFFF' : '#0A1220'
  return (
    <svg viewBox="0 0 220 40" className={className} role="img" aria-label="Transwest Mongolia">
      <rect x="0" y="4" width="32" height="32" fill={invert ? '#FFC629' : '#0A1220'} />
      <path
        d="M6 12h20v5h-7.4v14h-5.2V17H6z"
        fill={invert ? '#0A1220' : '#FFC629'}
      />
      <g fill={word}>
        <text
          x="42"
          y="27"
          fontFamily="Inter, sans-serif"
          fontSize="20"
          fontWeight="800"
          letterSpacing="-0.6"
        >
          TRANSWEST
        </text>
      </g>
      <text
        x="43"
        y="36.5"
        fontFamily="Inter, sans-serif"
        fontSize="7.4"
        fontWeight="700"
        letterSpacing="2.2"
        fill={invert ? '#FFC629' : '#1C43BC'}
      >
        MONGOLIA
      </text>
    </svg>
  )
}
