import { Link } from 'react-router-dom'
import { useLang } from '../i18n/LanguageProvider'
import { ui } from '../i18n/content'
import { Icon } from './ui'
import MachineArt from './MachineArt'

export default function PageHero({ eyebrow, title, body, art = 'gear', crumbs = [], children }) {
  const { t } = useLang()

  return (
    <section className="dark-surface relative overflow-hidden bg-ink-900 text-white">
      <div
        className="pointer-events-none absolute inset-0 bg-grid-fade opacity-60"
        style={{ backgroundSize: '56px 56px' }}
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -right-24 -top-24 h-[420px] w-[420px] rounded-full bg-brand-600/25 blur-3xl"
        aria-hidden="true"
      />
      <MachineArt
        name={art}
        className="pointer-events-none absolute -bottom-6 right-0 hidden h-[300px] w-auto text-white/[0.07] lg:block"
      />

      <div className="container relative py-14 sm:py-16 lg:py-24">
        {crumbs.length > 0 && (
          <nav aria-label="Breadcrumb" className="mb-6 flex flex-wrap items-center gap-1.5 text-xs text-white/50">
            <Link to="/" className="hover:text-signal">
              {t(ui.home)}
            </Link>
            {crumbs.map((c) => (
              <span key={c.to || t(c.label)} className="flex items-center gap-1.5">
                <Icon name="chevronRight" className="h-3 w-3 opacity-50" />
                {c.to ? (
                  <Link to={c.to} className="hover:text-signal">
                    {t(c.label)}
                  </Link>
                ) : (
                  <span className="text-white/80">{t(c.label)}</span>
                )}
              </span>
            ))}
          </nav>
        )}

        <div className="max-w-3xl">
          {eyebrow && <p className="eyebrow text-signal">{eyebrow}</p>}
          <h1 className="mt-4 text-[2.1rem] leading-[1.05] sm:text-5xl lg:text-6xl">{title}</h1>
          {body && <p className="mt-6 max-w-2xl text-base leading-relaxed text-white/70 sm:text-lg text-pretty">{body}</p>}
          {children && <div className="mt-8 flex flex-wrap gap-3">{children}</div>}
        </div>
      </div>
      <div className="stripes h-1.5 w-full" aria-hidden="true" />
    </section>
  )
}
