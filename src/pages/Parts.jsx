import { useLang } from '../i18n/LanguageProvider'
import { parts } from '../i18n/content'
import PageHero from '../components/PageHero'
import CTABand from '../components/CTABand'
import MachineArt from '../components/MachineArt'
import { Reveal, Section, SectionHead, Tag } from '../components/ui'
import { usePageMeta } from '../lib/usePageMeta'

export default function Parts() {
  const { t } = useLang()
  usePageMeta(t(parts.hero.title), t(parts.hero.body))

  return (
    <>
      <PageHero
        eyebrow={t(parts.hero.eyebrow)}
        title={t(parts.hero.title)}
        body={t(parts.hero.body)}
        art="track"
        crumbs={[{ label: parts.hero.eyebrow }]}
      />

      <Section tone="light">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {parts.items.map((item, i) => (
            <Reveal key={item.id} delay={(i % 3) * 70}>
              <article
                id={item.id}
                className="flex h-full scroll-mt-32 flex-col border border-steel-200 bg-white p-7 transition-shadow hover:shadow-card"
              >
                <MachineArt name={item.art} className="h-20 w-32 text-brand-600" />
                <h2 className="mt-6 text-xl leading-tight">{t(item.title)}</h2>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-steel-600 text-pretty">{t(item.body)}</p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {item.brands.map((b) => (
                    <Tag key={b}>{b}</Tag>
                  ))}
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section tone="dark">
        <SectionHead tone="dark" eyebrow={t(parts.logistics.eyebrow)} title={t(parts.logistics.title)} />
        <div className="mt-12 grid gap-px bg-white/10 md:grid-cols-3">
          {parts.logistics.points.map((p, i) => (
            <Reveal key={t(p.title)} delay={i * 80}>
              <div className="h-full bg-ink-900 p-7">
                <span className="text-2xl font-extrabold tracking-tightest text-signal">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <h3 className="mt-4 text-lg leading-tight">{t(p.title)}</h3>
                <p className="mt-2 text-sm leading-relaxed text-white/60 text-pretty">{t(p.body)}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      <CTABand />
    </>
  )
}
