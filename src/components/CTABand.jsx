import { Link } from 'react-router-dom'
import { useLang } from '../i18n/LanguageProvider'
import { company, home, ui } from '../i18n/content'
import { Icon, Reveal } from './ui'

export default function CTABand() {
  const { t } = useLang()
  return (
    <section className="dark-surface relative overflow-hidden bg-brand-900 text-white">
      <div
        className="pointer-events-none absolute inset-0 bg-grid-fade opacity-50"
        style={{ backgroundSize: '48px 48px' }}
        aria-hidden="true"
      />
      <div className="container relative py-14 sm:py-16 lg:py-20">
        <Reveal className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="eyebrow text-signal">{t(company.short)}</p>
            <h2 className="mt-4 text-3xl leading-tight sm:text-4xl lg:text-[2.75rem]">{t(home.cta.title)}</h2>
            <p className="mt-4 text-white/70 text-pretty">{t(home.cta.body)}</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link to="/contact" className="btn-primary">
              {t(ui.contactSales)}
            </Link>
            <a href={`tel:${company.phone.replace(/\s/g, '')}`} className="btn-ghost text-white">
              <Icon name="phone" className="h-4 w-4" />
              {company.phone}
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
