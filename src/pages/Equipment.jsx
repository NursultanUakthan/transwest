import { Link } from 'react-router-dom'
import { useLang } from '../i18n/LanguageProvider'
import { equipment, ui } from '../i18n/content'
import PageHero from '../components/PageHero'
import CTABand from '../components/CTABand'
import MachineArt from '../components/MachineArt'
import { Icon, Reveal, Section } from '../components/ui'
import { usePageMeta } from '../lib/usePageMeta'

export default function Equipment() {
  const { t, lang } = useLang()
  usePageMeta(t(equipment.hero.title), t(equipment.hero.body))

  return (
    <>
      <PageHero
        eyebrow={t(equipment.hero.eyebrow)}
        title={t(equipment.hero.title)}
        body={t(equipment.hero.body)}
        art="excavator"
        crumbs={[{ label: equipment.hero.eyebrow }]}
      >
        <Link to="/contact" className="btn-primary">
          {t(ui.requestQuote)}
        </Link>
      </PageHero>

      <Section tone="light">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {equipment.categories.map((c, i) => (
            <Reveal key={c.slug} delay={(i % 3) * 70}>
              <Link
                to={`/equipment/${c.slug}`}
                className="group flex h-full flex-col overflow-hidden border border-steel-200 bg-white transition-all duration-300 hover:-translate-y-1 hover:border-ink-900 hover:shadow-lift"
              >
                <div className="relative flex h-40 items-center justify-center bg-steel-50 transition-colors duration-300 group-hover:bg-ink-900">
                  <div
                    className="absolute inset-0 opacity-[0.06]"
                    style={{
                      backgroundImage:
                        'repeating-linear-gradient(-45deg, currentColor 0 1px, transparent 1px 12px)',
                    }}
                    aria-hidden="true"
                  />
                  <MachineArt
                    name={c.art}
                    className="relative h-28 w-auto text-ink-800 transition-colors duration-300 group-hover:text-signal"
                  />
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <h2 className="text-xl leading-tight">{t(c.name)}</h2>
                  <p className="mt-2.5 flex-1 text-sm leading-relaxed text-steel-600 text-pretty">{t(c.short)}</p>
                  <ul className="mt-4 space-y-1.5 border-t border-steel-100 pt-4">
                    {c.classes[lang].slice(0, 3).map((cl) => (
                      <li key={cl} className="flex items-start gap-2 text-xs text-steel-500">
                        <span className="mt-1.5 h-1 w-1 shrink-0 bg-signal" />
                        {cl}
                      </li>
                    ))}
                  </ul>
                  <span className="mt-5 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[.12em] text-brand-700">
                    {t(ui.learnMore)}
                    <Icon name="arrow" className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </Section>

      <CTABand />
    </>
  )
}
