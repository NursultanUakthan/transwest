import { Link } from 'react-router-dom'
import { useLang } from '../i18n/LanguageProvider'
import { company, footer, ui } from '../i18n/content'
import { Icon } from './ui'
import Logo from './Logo'

export default function Footer() {
  const { t } = useLang()
  const year = new Date().getFullYear()

  return (
    <footer className="dark-surface bg-ink-900 text-white">
      <div className="stripes h-2 w-full" aria-hidden="true" />

      <div className="container py-14 lg:py-20">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-12 xl:gap-8">
          <div className="min-w-0 sm:col-span-2 lg:col-span-4 xl:col-span-4">
            <Logo className="h-9 w-auto" invert />
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-white/60 text-pretty">
              {t(footer.blurb)}
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              {company.social.map((s) => (
                <a
                  key={s.name}
                  href={s.href}
                  target="_blank"
                  rel="noreferrer"
                  className="border border-white/20 px-3 py-1.5 text-[11px] font-bold uppercase tracking-[.1em] text-white/70 transition-colors hover:border-signal hover:text-signal"
                >
                  {s.name}
                </a>
              ))}
            </div>
          </div>

          {footer.columns.map((col) => (
            <div key={t(col.title)} className="min-w-0 xl:col-span-2">
              <h3 className="text-[11px] font-bold uppercase tracking-[.16em] text-signal">{t(col.title)}</h3>
              <ul className="mt-4 space-y-2.5">
                {col.links.map((l) => (
                  <li key={l.to + t(l.label)}>
                    <Link to={l.to} className="text-sm text-white/65 transition-colors hover:text-white">
                      {t(l.label)}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div className="min-w-0 sm:col-span-2 lg:col-span-4 xl:col-span-2">
            <h3 className="text-[11px] font-bold uppercase tracking-[.16em] text-signal">
              {t({ mn: 'Холбоо барих', en: 'Contact' })}
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-white/65">
              <li className="flex gap-2.5">
                <Icon name="pin" className="mt-0.5 h-4 w-4 shrink-0 text-white/40" />
                <span className="leading-relaxed">{t(company.address)}</span>
              </li>
              <li className="flex gap-2.5">
                <Icon name="phone" className="mt-0.5 h-4 w-4 shrink-0 text-white/40" />
                <a href={`tel:${company.phone.replace(/\s/g, '')}`} className="hover:text-white">
                  {company.phone}
                </a>
              </li>
              <li className="flex gap-2.5">
                <Icon name="mail" className="mt-0.5 h-4 w-4 shrink-0 text-white/40" />
                <a href={`mailto:${company.infoEmail}`} className="hover:text-white">
                  {company.infoEmail}
                </a>
              </li>
              <li className="flex gap-2.5">
                <Icon name="clock" className="mt-0.5 h-4 w-4 shrink-0 text-white/40" />
                <span>{t(company.hours)}</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container flex flex-col gap-3 py-6 text-xs text-white/45 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {t(company.name)}. {t(footer.legal.rights)}
          </p>
          <div className="flex items-center gap-5">
            <Link to="/contact" className="hover:text-white">
              {t(footer.legal.privacy)}
            </Link>
            <Link to="/contact" className="hover:text-white">
              {t(footer.legal.terms)}
            </Link>
            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="inline-flex items-center gap-1.5 hover:text-white"
            >
              <Icon name="arrowUp" className="h-3.5 w-3.5" />
              {t({ mn: 'Дээш', en: 'Top' })}
            </button>
          </div>
        </div>
      </div>
      <span className="sr-only">{t(ui.home)}</span>
    </footer>
  )
}
