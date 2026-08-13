import { useLang } from '../i18n/LanguageProvider'
import { technology } from '../i18n/content'
import PageHero from '../components/PageHero'
import CTABand from '../components/CTABand'
import MachineArt from '../components/MachineArt'
import { Icon, Reveal, Section, SectionHead } from '../components/ui'
import { usePageMeta } from '../lib/usePageMeta'

export default function Technology() {
  const { t } = useLang()
  usePageMeta(t(technology.hero.title), t(technology.hero.body))

  return (
    <>
      <PageHero
        eyebrow={t(technology.hero.eyebrow)}
        title={t(technology.hero.title)}
        body={t(technology.hero.body)}
        art="network"
        crumbs={[{ label: technology.hero.eyebrow }]}
      />

      {technology.items.map((item, i) => (
        <Section key={item.id} id={item.id} tone={i % 2 === 0 ? 'light' : 'tint'}>
          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-16">
            <Reveal className={`lg:col-span-5 ${i % 2 === 1 ? 'lg:order-2' : ''}`}>
              <div className="relative overflow-hidden border border-steel-200 bg-ink-900 p-10">
                <div
                  className="pointer-events-none absolute inset-0 bg-grid-fade opacity-60"
                  style={{ backgroundSize: '40px 40px' }}
                  aria-hidden="true"
                />
                <MachineArt name={item.art} className="relative h-36 w-full text-signal" />
              </div>
            </Reveal>

            <div className={`lg:col-span-7 ${i % 2 === 1 ? 'lg:order-1' : ''}`}>
              <SectionHead
                eyebrow={`0${i + 1} · ${t(technology.hero.eyebrow)}`}
                title={t(item.title)}
                body={t(item.body)}
              />
              <ul className="mt-8 grid gap-3 sm:grid-cols-2">
                {item.bullets.map((b) => (
                  <li key={t(b)} className="flex gap-3 text-sm leading-relaxed text-steel-700">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center bg-brand-700 text-white">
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

      <Section tone="brand">
        <SectionHead tone="dark" align="center" title={t(technology.outcomes.title)} />
        <div className="mt-12 grid grid-cols-2 gap-8 lg:grid-cols-4">
          {technology.outcomes.items.map((o, i) => (
            <Reveal key={t(o.label)} delay={i * 70}>
              <div className="border-t-2 border-signal pt-4">
                <div className="text-4xl font-extrabold text-signal sm:text-5xl">{o.value}</div>
                <div className="mt-2 text-sm leading-snug text-white/70">{t(o.label)}</div>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      <CTABand />
    </>
  )
}
