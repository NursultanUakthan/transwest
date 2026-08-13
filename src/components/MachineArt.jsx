/**
 * Original, hand-drawn SVG silhouettes of heavy equipment and service icons.
 * Everything is stroke-based on a 0 0 240 140 canvas so the art scales
 * cleanly at any size and inherits colour from the parent.
 */

const S = {
  fill: 'none',
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  vectorEffect: 'non-scaling-stroke',
}

const Tracks = ({ x = 18, y = 96, w = 122 }) => (
  <>
    <rect x={x} y={y} width={w} height="26" rx="13" {...S} strokeWidth="4" />
    <circle cx={x + 13} cy={y + 13} r="6.5" {...S} strokeWidth="3" />
    <circle cx={x + w - 13} cy={y + 13} r="6.5" {...S} strokeWidth="3" />
    {[0, 1, 2, 3].map((i) => (
      <circle key={i} cx={x + 32 + i * ((w - 64) / 3)} cy={y + 15} r="4" {...S} strokeWidth="3" />
    ))}
  </>
)

const Wheel = ({ cx, cy, r }) => (
  <>
    <circle cx={cx} cy={cy} r={r} {...S} strokeWidth="4" />
    <circle cx={cx} cy={cy} r={r * 0.42} {...S} strokeWidth="3" />
  </>
)

const shapes = {
  excavator: (
    <>
      <Tracks x={16} y={98} w={104} />
      <path d="M40 96V74a6 6 0 0 1 6-6h58a6 6 0 0 1 6 6v22" {...S} strokeWidth="4" />
      <path d="M60 68V52a4 4 0 0 1 4-4h22a4 4 0 0 1 4 4v16" {...S} strokeWidth="4" />
      <path d="M108 76 168 34" {...S} strokeWidth="5" />
      <path d="M168 34l26 40" {...S} strokeWidth="5" />
      <path d="M194 74c-2 14-12 24-26 26l-4-16 14-6z" {...S} strokeWidth="4" />
      <path d="M118 62l44-24" {...S} strokeWidth="3" />
    </>
  ),
  truck: (
    <>
      <path d="M30 66h96l24-30h30l14 30v34H30z" {...S} strokeWidth="4.5" />
      <path d="M126 66V36" {...S} strokeWidth="3" />
      <path d="M150 36h30" {...S} strokeWidth="3" />
      <Wheel cx={64} cy={104} r={20} />
      <Wheel cx={166} cy={104} r={20} />
      <path d="M30 84h14M186 84h8" {...S} strokeWidth="3" />
    </>
  ),
  dozer: (
    <>
      <Tracks x={46} y={92} w={116} />
      <path d="M70 90V62a5 5 0 0 1 5-5h52a5 5 0 0 1 5 5v28" {...S} strokeWidth="4" />
      <path d="M88 57V42h30v15" {...S} strokeWidth="4" />
      <path d="M36 52v58" {...S} strokeWidth="6" />
      <path d="M36 62l30 14M36 96l30-8" {...S} strokeWidth="3" />
      <path d="M162 74h34" {...S} strokeWidth="4" />
      <path d="M196 62v30" {...S} strokeWidth="5" />
    </>
  ),
  loader: (
    <>
      <path d="M74 92V64a6 6 0 0 1 6-6h44a6 6 0 0 1 6 6v28" {...S} strokeWidth="4" />
      <path d="M92 58V42h26v16" {...S} strokeWidth="4" />
      <path d="M130 74 74 60" {...S} strokeWidth="0" />
      <path d="M74 70 36 52" {...S} strokeWidth="5" />
      <path d="M36 52v42h34" {...S} strokeWidth="5" />
      <path d="M36 94l34-12" {...S} strokeWidth="3" />
      <Wheel cx={78} cy={104} r={20} />
      <Wheel cx={158} cy={104} r={20} />
      <path d="M130 92V70h28v22" {...S} strokeWidth="4" />
    </>
  ),
  grader: (
    <>
      <path d="M150 88V62a6 6 0 0 1 6-6h30a6 6 0 0 1 6 6v26" {...S} strokeWidth="4" />
      <path d="M162 56V40h20v16" {...S} strokeWidth="4" />
      <path d="M60 78h92" {...S} strokeWidth="5" />
      <path d="M40 66l40 30" {...S} strokeWidth="5" />
      <Wheel cx={28} cy={102} r={16} />
      <Wheel cx={150} cy={104} r={18} />
      <Wheel cx={192} cy={104} r={18} />
    </>
  ),
  adt: (
    <>
      <path d="M96 62h74l22 38h-96z" {...S} strokeWidth="4.5" />
      <path d="M96 62 84 44H50a6 6 0 0 0-6 6v50" {...S} strokeWidth="4.5" />
      <path d="M44 76h40" {...S} strokeWidth="3" />
      <path d="M92 78v22" {...S} strokeWidth="3" />
      <Wheel cx={60} cy={104} r={18} />
      <Wheel cx={140} cy={104} r={18} />
      <Wheel cx={184} cy={104} r={18} />
    </>
  ),
  drill: (
    <>
      <Tracks x={40} y={98} w={122} />
      <path d="M56 96V70h96v26" {...S} strokeWidth="4" />
      <path d="M150 70V22h30v48" {...S} strokeWidth="4.5" />
      <path d="M150 34h30M150 46h30M150 58h30" {...S} strokeWidth="2.5" />
      <path d="M165 70v34" {...S} strokeWidth="4" />
      <path d="M70 70V52h30v18" {...S} strokeWidth="3.5" />
    </>
  ),
  shovel: (
    <>
      <Tracks x={20} y={96} w={112} />
      <path d="M40 94V62h84v32" {...S} strokeWidth="4" />
      <path d="M124 78 196 30" {...S} strokeWidth="6" />
      <path d="M150 62l14 40" {...S} strokeWidth="4" />
      <path d="M164 102h44V70h-44z" {...S} strokeWidth="4.5" />
      <path d="M208 102l10 10" {...S} strokeWidth="4" />
      <path d="M60 62V44h26v18" {...S} strokeWidth="3.5" />
    </>
  ),

  /* --- service / product marks --- */
  gear: (
    <>
      <circle cx="120" cy="70" r="30" {...S} strokeWidth="5" />
      <circle cx="120" cy="70" r="13" {...S} strokeWidth="4" />
      {Array.from({ length: 8 }).map((_, i) => {
        const a = (i * Math.PI) / 4
        return (
          <path
            key={i}
            d={`M${120 + Math.cos(a) * 32} ${70 + Math.sin(a) * 32}L${120 + Math.cos(a) * 44} ${70 + Math.sin(a) * 44}`}
            {...S}
            strokeWidth="7"
          />
        )
      })}
    </>
  ),
  spark: (
    <>
      {/* torch */}
      <path d="M34 118 96 66" {...S} strokeWidth="9" />
      <path d="M96 66l20-16" {...S} strokeWidth="14" />
      {/* arc */}
      <path d="M124 44c14 2 24 12 28 26" {...S} strokeWidth="5" />
      {/* sparks */}
      {[
        'M132 30 152 18',
        'M146 46 176 40',
        'M140 62 166 70',
        'M128 74 142 92',
        'M160 22 182 14',
        'M170 56 196 58',
        'M152 84 172 96',
      ].map((d) => (
        <path key={d} d={d} {...S} strokeWidth="4" />
      ))}
      <circle cx="120" cy="42" r="6" {...S} strokeWidth="4" />
    </>
  ),
  wrench: (
    <>
      <path d="M154 34a26 26 0 0 0-34 34L64 124a12 12 0 0 1-18-18l56-56a26 26 0 0 0 34-34l-20 20 6 22 22 6z" {...S} strokeWidth="5" />
      <circle cx="56" cy="114" r="3" {...S} strokeWidth="4" />
    </>
  ),
  signal: (
    <>
      <path d="M120 118V64" {...S} strokeWidth="6" />
      <circle cx="120" cy="50" r="12" {...S} strokeWidth="5" />
      <path d="M92 34a40 40 0 0 0 0 32M148 34a40 40 0 0 1 0 32" {...S} strokeWidth="4.5" />
      <path d="M74 22a64 64 0 0 0 0 56M166 22a64 64 0 0 1 0 56" {...S} strokeWidth="4" />
      <path d="M96 118h48" {...S} strokeWidth="5" />
    </>
  ),
  tooth: (
    <>
      <path d="M74 34h92l-14 46-32 44-32-44z" {...S} strokeWidth="5" />
      <path d="M74 34l22 46h48l22-46" {...S} strokeWidth="3.5" />
      <path d="M96 80l24 44 24-44" {...S} strokeWidth="3.5" />
    </>
  ),
  flame: (
    <>
      <path d="M120 20c22 26 40 38 40 62a40 40 0 0 1-80 0c0-16 10-26 18-38 6 10 12 12 16 6 4-8 2-20 6-30z" {...S} strokeWidth="5" />
      <path d="M120 68c8 12 14 16 14 26a14 14 0 0 1-28 0c0-8 8-16 14-26z" {...S} strokeWidth="4" />
    </>
  ),
  attach: (
    <>
      <path d="M70 30v40a50 50 0 0 0 100 0V30" {...S} strokeWidth="5" />
      <path d="M70 46h100" {...S} strokeWidth="3.5" />
      <path d="M92 118h56" {...S} strokeWidth="5" />
      <path d="M120 100v18" {...S} strokeWidth="4" />
    </>
  ),
  track: (
    <>
      <rect x="28" y="46" width="184" height="48" rx="24" {...S} strokeWidth="5" />
      <circle cx="58" cy="70" r="12" {...S} strokeWidth="4" />
      <circle cx="182" cy="70" r="12" {...S} strokeWidth="4" />
      <circle cx="100" cy="70" r="8" {...S} strokeWidth="4" />
      <circle cx="140" cy="70" r="8" {...S} strokeWidth="4" />
      <path d="M40 100v14M80 104v10M120 104v10M160 104v10M200 100v14" {...S} strokeWidth="4" />
    </>
  ),
  drop: (
    <>
      <path d="M120 22c26 34 44 50 44 70a44 44 0 0 1-88 0c0-20 18-36 44-70z" {...S} strokeWidth="5" />
      <path d="M98 92a22 22 0 0 0 22 22" {...S} strokeWidth="4" />
    </>
  ),
  network: (
    <>
      <circle cx="120" cy="70" r="16" {...S} strokeWidth="5" />
      <circle cx="48" cy="32" r="11" {...S} strokeWidth="4" />
      <circle cx="192" cy="32" r="11" {...S} strokeWidth="4" />
      <circle cx="48" cy="112" r="11" {...S} strokeWidth="4" />
      <circle cx="192" cy="112" r="11" {...S} strokeWidth="4" />
      <path d="M58 40l50 22M182 40l-50 22M58 104l50-22M182 104l-50-22" {...S} strokeWidth="3" />
    </>
  ),
  layers: (
    <>
      <path d="M120 22 210 62l-90 40-90-40z" {...S} strokeWidth="5" />
      <path d="M30 88l90 40 90-40" {...S} strokeWidth="4" />
      <path d="M30 110l90 40 90-40" {...S} strokeWidth="3" opacity=".55" />
    </>
  ),
  pulse: (
    <>
      <path d="M20 76h40l16-40 22 76 20-52 14 30h84" {...S} strokeWidth="5" />
      <circle cx="120" cy="70" r="0" {...S} strokeWidth="0" />
    </>
  ),

  /* --- shop marks --- */
  key: (
    <>
      <circle cx="82" cy="70" r="26" {...S} strokeWidth="5" />
      <path d="M108 70h84M170 70v20M148 70v16" {...S} strokeWidth="5" />
    </>
  ),
  cap: (
    <>
      <path d="M60 88a60 60 0 0 1 120 0z" {...S} strokeWidth="5" />
      <path d="M180 88h34a12 12 0 0 1-12 12h-22z" {...S} strokeWidth="4.5" />
      <path d="M120 28v14" {...S} strokeWidth="4" />
    </>
  ),
  jacket: (
    <>
      <path d="M96 26 60 44v76h120V44l-36-18z" {...S} strokeWidth="5" />
      <path d="M96 26l24 26 24-26" {...S} strokeWidth="4" />
      <path d="M120 52v68" {...S} strokeWidth="3.5" />
      <path d="M60 60H36v46h24M180 60h24v46h-24" {...S} strokeWidth="4.5" />
    </>
  ),
  vest: (
    <>
      <path d="M96 26 62 44v76h116V44l-34-18z" {...S} strokeWidth="5" />
      <path d="M96 26l24 24 24-24" {...S} strokeWidth="4" />
      <path d="M84 66h20v54H84zM136 66h20v54h-20z" {...S} strokeWidth="3.5" />
    </>
  ),
  model: (
    <>
      <path d="M50 100V78h60v22" {...S} strokeWidth="4.5" />
      <path d="M110 86 160 54l20 30" {...S} strokeWidth="4.5" />
      <path d="M64 78V62h26v16" {...S} strokeWidth="3.5" />
      <rect x="30" y="100" width="180" height="16" rx="4" {...S} strokeWidth="4" />
    </>
  ),
  tshirt: (
    <>
      <path d="M94 28 58 46l14 26 18-8v56h60V64l18 8 14-26-36-18z" {...S} strokeWidth="5" />
      <path d="M94 28a26 26 0 0 0 52 0" {...S} strokeWidth="4" />
    </>
  ),
  cup: (
    <>
      <path d="M84 30h72l-10 90H94z" {...S} strokeWidth="5" />
      <path d="M86 54h68" {...S} strokeWidth="3.5" />
      <path d="M156 50h20a14 14 0 0 1 0 28h-18" {...S} strokeWidth="4.5" />
    </>
  ),
  box: (
    <>
      <path d="M120 24 200 56v48l-80 32-80-32V56z" {...S} strokeWidth="5" />
      <path d="M40 56l80 32 80-32M120 88v48" {...S} strokeWidth="4" />
    </>
  ),
}

export const artKeys = Object.keys(shapes)

export default function MachineArt({ name = 'excavator', className = '', tone = 'currentColor' }) {
  const shape = shapes[name] || shapes.excavator
  return (
    <svg
      viewBox="0 0 240 140"
      role="presentation"
      aria-hidden="true"
      className={className}
      style={{ color: tone }}
      stroke="currentColor"
    >
      {shape}
    </svg>
  )
}
