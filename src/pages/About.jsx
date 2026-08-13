import { useLang } from '../i18n/LanguageProvider'
import { about, home } from '../i18n/content'
import PageHero from '../components/PageHero'
import CTABand from '../components/CTABand'
import { Icon, Reveal, Section, SectionHead, Stat } from '../components/ui'
import MachineArt from '../components/MachineArt'
import { usePageMeta } from '../lib/usePageMeta'

export default function About() {
  const { t, lang } = useLang()
  usePageMeta(t(about.hero.title), t(about.hero.body))

  return (
    <>
      <PageHero
        eyebrow={t(about.hero.eyebrow)}
        title={t(about.hero.title)}
        body={t(about.hero.body)}
        art="gear"
        crumbs={[{ label: about.hero.eyebrow }]}
      />

      {/* Intro + stats */}
      <Section tone="light">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            <SectionHead eyebrow={t(about.intro.title)} title={t(about.hero.title)} />
            <div className="mt-6 space-y-5">
              {about.intro.paragraphs[lang].map((p) => (
                <p key={p.slice(0, 24)} className="leading-relaxed text-steel-600 text-pretty">
                  {p}
                </p>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="grid grid-cols-2 gap-x-6 gap-y-8 border-t border-steel-200 pt-8 lg:border-t-0 lg:pt-0">
              {home.stats.map((s) => (
                <Stat key={s.value + t(s.label)} value={s.value} label={t(s.label)} tone="light" />
              ))}
            </div>
          </div>
        </div>
      </Section>

      {/* Mission / vision */}
      <Section tone="dark">
        <div className="grid gap-px bg-white/10 md:grid-cols-2">
          {[about.mission, about.vision].map((b, i) => (
            <Reveal key={t(b.title)} delay={i * 90}>
              <div className="h-full bg-ink-900 p-8 lg:p-12">
                <MachineArt name={i === 0 ? 'signal' : 'layers'} className="h-16 w-28 text-signal" />
                <h2 className="mt-8 text-2xl sm:text-3xl">{t(b.title)}</h2>
                <p className="mt-4 text-lg leading-relaxed text-white/70 text-pretty">{t(b.body)}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* Values */}
      <Section tone="light" id="values">
        <SectionHead eyebrow={t(about.values.eyebrow)} title={t(about.values.title)} />
        <div className="mt-12 grid gap-px overflow-hidden border border-steel-200 bg-steel-200 sm:grid-cols-2 lg:grid-cols-4">
          {about.values.items.map((v, i) => (
            <Reveal key={t(v.title)} delay={(i % 4) * 60}>
              <div className="h-full bg-white p-6 lg:p-7">
                <span className="text-xs font-bold tracking-[.14em] text-signal-600">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <h3 className="mt-3 text-base leading-tight sm:text-lg">{t(v.title)}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-steel-600 text-pretty">{t(v.body)}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* Timeline */}
      <Section tone="tint">
        <SectionHead eyebrow={t(about.timeline.eyebrow)} title={t(about.timeline.title)} />
        <ol className="mt-12 grid gap-px bg-steel-200 md:grid-cols-2 lg:grid-cols-3">
          {about.timeline.items.map((m, i) => (
            <Reveal key={m.year} delay={(i % 3) * 70} as="li">
              <div className="flex h-full flex-col bg-steel-50 p-7">
                <div className="flex items-baseline gap-3">
                  <span className="text-3xl font-extrabold tracking-tightest text-brand-700">{m.year}</span>
                  <span className="h-px flex-1 bg-steel-300" />
                </div>
                <h3 className="mt-4 text-lg leading-tight">{t(m.title)}</h3>
                <p className="mt-2 text-sm leading-relaxed text-steel-600 text-pretty">{t(m.body)}</p>
              </div>
            </Reveal>
          ))}
        </ol>
      </Section>

      {/* OHSE */}
      <Section tone="light" id="ohse">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-6">
            <SectionHead eyebrow={t(about.ohse.eyebrow)} title={t(about.ohse.title)} body={t(about.ohse.body)} />
          </div>
          <div className="lg:col-span-6">
            <ul className="space-y-4">
              {about.ohse.points.map((p, i) => (
                <Reveal key={t(p)} delay={i * 60} as="li">
                  <div className="flex gap-4 border-b border-steel-200 pb-4">
                    <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center bg-signal text-ink-900">
                      <Icon name="check" className="h-4 w-4" />
                    </span>
                    <span className="text-sm leading-relaxed text-steel-700 sm:text-base">{t(p)}</span>
                  </div>
                </Reveal>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      {/* Community */}
      <Section tone="tint" id="community">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-16">
          <Reveal className="order-2 lg:order-1 lg:col-span-5">
            <div className="border border-steel-200 bg-white p-10">
              <MachineArt name="network" className="h-40 w-full text-brand-600" />
            </div>
          </Reveal>
          <div className="order-1 lg:order-2 lg:col-span-7">
            <SectionHead
              eyebrow={t(about.community.eyebrow)}
              title={t(about.community.title)}
              body={t(about.community.body)}
            />
          </div>
        </div>
      </Section>

      <CTABand />
    </>
  )
}
