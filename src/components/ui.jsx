import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'

/* ------------------------------------------------------------------ */
/* Icons                                                               */
/* ------------------------------------------------------------------ */

const base = {
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 2,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
}

export function Icon({ name, className = 'h-5 w-5' }) {
  const paths = {
    arrow: <path d="M5 12h14M13 6l6 6-6 6" {...base} />,
    arrowUp: <path d="M12 19V5M6 11l6-6 6 6" {...base} />,
    chevron: <path d="M6 9l6 6 6-6" {...base} />,
    chevronRight: <path d="M9 6l6 6-6 6" {...base} />,
    menu: <path d="M4 7h16M4 12h16M4 17h16" {...base} />,
    close: <path d="M6 6l12 12M18 6L6 18" {...base} />,
    phone: (
      <path
        d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.2a2 2 0 0 1 2.1-.5c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z"
        {...base}
      />
    ),
    mail: (
      <>
        <rect x="2" y="4" width="20" height="16" rx="2" {...base} />
        <path d="m2 7 10 6 10-6" {...base} />
      </>
    ),
    pin: (
      <>
        <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0z" {...base} />
        <circle cx="12" cy="10" r="3" {...base} />
      </>
    ),
    clock: (
      <>
        <circle cx="12" cy="12" r="9" {...base} />
        <path d="M12 7v5l3 2" {...base} />
      </>
    ),
    check: <path d="M4 12.5 9 17.5 20 6.5" {...base} />,
    globe: (
      <>
        <circle cx="12" cy="12" r="9" {...base} />
        <path d="M3 12h18M12 3a15 15 0 0 1 0 18 15 15 0 0 1 0-18z" {...base} />
      </>
    ),
    spark: <path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l3 3M15 15l3 3M18 6l-3 3M9 15l-3 3" {...base} />,
  }
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={className}>
      {paths[name] || paths.arrow}
    </svg>
  )
}

/* ------------------------------------------------------------------ */
/* Scroll reveal                                                       */
/* ------------------------------------------------------------------ */

export function Reveal({ children, delay = 0, as: Tag = 'div', className = '' }) {
  const ref = useRef(null)
  const [shown, setShown] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (typeof IntersectionObserver === 'undefined') {
      setShown(true)
      return
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShown(true)
          io.disconnect()
        }
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.08 }
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])

  return (
    <Tag
      ref={ref}
      className={className}
      style={{
        opacity: shown ? 1 : 0,
        transform: shown ? 'none' : 'translateY(20px)',
        transition: `opacity .65s cubic-bezier(.22,1,.36,1) ${delay}ms, transform .65s cubic-bezier(.22,1,.36,1) ${delay}ms`,
      }}
    >
      {children}
    </Tag>
  )
}

/* ------------------------------------------------------------------ */
/* Layout primitives                                                   */
/* ------------------------------------------------------------------ */

export function Section({ children, className = '', tone = 'light', id }) {
  const tones = {
    light: 'bg-white text-ink-900',
    tint: 'bg-steel-50 text-ink-900',
    dark: 'bg-ink-900 text-white dark-surface',
    brand: 'bg-brand-900 text-white dark-surface',
  }
  return (
    <section id={id} className={`${tones[tone]} py-16 sm:py-20 lg:py-28 ${className}`}>
      <div className="container">{children}</div>
    </section>
  )
}

export function SectionHead({ eyebrow, title, body, align = 'left', tone = 'light', className = '' }) {
  const dim = tone === 'light' ? 'text-steel-600' : 'text-white/70'
  const eye = tone === 'light' ? 'text-brand-600' : 'text-signal'
  return (
    <div className={`${align === 'center' ? 'mx-auto max-w-3xl text-center' : 'max-w-3xl'} ${className}`}>
      {eyebrow && <p className={`eyebrow ${eye}`}>{eyebrow}</p>}
      {title && (
        <h2 className="mt-4 text-3xl leading-[1.08] sm:text-4xl lg:text-[2.9rem]">{title}</h2>
      )}
      {body && <p className={`mt-5 text-base leading-relaxed sm:text-lg text-pretty ${dim}`}>{body}</p>}
    </div>
  )
}

export function Stat({ value, label, tone = 'dark' }) {
  return (
    <div className={`border-t-2 pt-4 ${tone === 'dark' ? 'border-signal' : 'border-brand-600'}`}>
      <div className="text-3xl font-extrabold tracking-tightest sm:text-4xl lg:text-5xl">{value}</div>
      <div className={`mt-2 text-xs leading-snug sm:text-sm ${tone === 'dark' ? 'text-white/65' : 'text-steel-600'}`}>
        {label}
      </div>
    </div>
  )
}

export function ArrowLink({ to, children, className = '', external = false }) {
  const cls = `link-arrow group ${className}`
  const inner = (
    <>
      {children}
      <span className="transition-transform duration-200 group-hover:translate-x-1">
        <Icon name="arrow" className="h-4 w-4" />
      </span>
    </>
  )
  if (external) {
    return (
      <a href={to} className={cls} target="_blank" rel="noreferrer">
        {inner}
      </a>
    )
  }
  return (
    <Link to={to} className={cls}>
      {inner}
    </Link>
  )
}

/** Diagonal safety-stripe rule used as a section accent. */
export function StripeRule({ className = '' }) {
  return <div className={`stripes h-2 w-24 ${className}`} aria-hidden="true" />
}

export function Tag({ children, tone = 'light' }) {
  return (
    <span
      className={`inline-block px-2.5 py-1 text-[11px] font-bold uppercase tracking-[.12em] ${
        tone === 'light' ? 'bg-brand-50 text-brand-700' : 'bg-white/10 text-signal'
      }`}
    >
      {children}
    </span>
  )
}
