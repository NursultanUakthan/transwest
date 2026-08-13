import { Link } from 'react-router-dom'
import { useLang } from '../i18n/LanguageProvider'
import { company, services, ui } from '../i18n/content'
import PageHero from '../components/PageHero'
import CTABand from '../components/CTABand'
import MachineArt from '../components/MachineArt'
import { Icon, Reveal, Section, SectionHead, Stat } from '../components/ui'
import { usePageMeta } from '../lib/usePageMeta'

export default function Services() {
  const { t } = useLang()
  usePageMeta(t(services.hero.title), t(services.hero.body))

  return (
    <>
      <PageHero
        eyebrow={t(services.hero.eyebrow)}
        title={t(services.hero.title)}
        body={t(services.hero.body)}
        art="wrench"
        crumbs={[{ label: services.hero.eyebrow }]}
      >
        <a href={`tel:${company.phone.replace(/\s/g, '')}`} className="btn-primary">
          <Icon name="phone" className="h-4 w-4" />
          {t(ui.emergency)}
        </a>
      </PageHero>

      {/* capability numbers */}
      <section className="dark-surface bg-brand-900 text-white">
        <div className="container py-12 lg:py-14">
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-3">
            {services.stats.map((s) => (
              <Stat key={s.value + t(s.label)} value={s.value} label={t(s.label)} />
            ))}
          </div>
        </div>
      </section>

      {/* the four service lines */}
      {services.items.map((item, i) => (
        <Section key={item.id} id={item.id} tone={i % 2 === 0 ? 'light' : 'tint'}>
          <div className={`grid items-center gap-10 lg:grid-cols-12 lg:gap-16`}>
            <Reveal
              className={`lg:col-span-5 ${i % 2 === 0 ? 'lg:order-2' : ''}`}
            >
              <div className="relative border border-steel-200 bg-white p-10">
                <div className="stripes absolute -top-1 left-8 h-2 w-20" aria-hidden="true" />
                <MachineArt name={item.art} className="h-36 w-full text-brand-600" />
              </div>
            </Reveal>

            <div className={`lg:col-span-7 ${i % 2 === 0 ? 'lg:order-1' : ''}`}>
              <SectionHead
                eyebrow={`0${i + 1} · ${t(services.hero.eyebrow)}`}
                title={t(item.title)}
                body={t(item.body)}
              />
              <ul className="mt-8 grid gap-3 sm:grid-cols-2">
                {item.bullets.map((b) => (
                  <li key={t(b)} className="flex gap-3 text-sm leading-relaxed text-steel-700">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center bg-ink-900 text-signal">
                      <Icon name="check" className="h-3.5 w-3.5" />
                    </span>
                    {t(b)}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Section>
      ))}

      {/* process */}
      <Section tone="dark">
        <SectionHead tone="dark" eyebrow={t(services.process.eyebrow)} title={t(services.process.title)} />
        <ol className="mt-12 grid gap-px bg-white/10 md:grid-cols-2 lg:grid-cols-4">
          {services.process.steps.map((s, i) => (
            <Reveal key={t(s.title)} delay={i * 80} as="li">
              <div className="h-full bg-ink-900 p-7">
                <div className="flex items-center gap-3">
                  <span className="text-3xl font-extrabold tracking-tightest text-signal">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <span className="h-px flex-1 bg-white/15" />
                </div>
                <h3 className="mt-4 text-lg leading-tight">{t(s.title)}</h3>
                <p className="mt-2 text-sm leading-relaxed text-white/60 text-pretty">{t(s.body)}</p>
              </div>
            </Reveal>
          ))}
        </ol>
        <div className="mt-10">
          <Link to="/contact" className="btn-primary">
            {t(ui.contactSales)}
          </Link>
        </div>
      </Section>

      <CTABand />
    </>
  )
}
