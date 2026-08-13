import { useLang } from '../i18n/LanguageProvider'
import { careers, company } from '../i18n/content'
import PageHero from '../components/PageHero'
import CTABand from '../components/CTABand'
import MachineArt from '../components/MachineArt'
import { Icon, Reveal, Section, SectionHead } from '../components/ui'
import { usePageMeta } from '../lib/usePageMeta'

export default function Careers() {
  const { t } = useLang()
  usePageMeta(t(careers.hero.title), t(careers.hero.body))

  return (
    <>
      <PageHero
        eyebrow={t(careers.hero.eyebrow)}
        title={t(careers.hero.title)}
        body={t(careers.hero.body)}
        art="spark"
        crumbs={[{ label: careers.hero.eyebrow }]}
      >
        <a href={`mailto:${company.careersEmail}`} className="btn-primary">
          {t(careers.openings.apply)}
        </a>
      </PageHero>

      <Section tone="light">
        <SectionHead eyebrow={t(careers.why.eyebrow)} title={t(careers.why.title)} />
        <div className="mt-12 grid gap-px overflow-hidden border border-steel-200 bg-steel-200 sm:grid-cols-2 lg:grid-cols-4">
          {careers.why.items.map((it, i) => (
            <Reveal key={t(it.title)} delay={(i % 4) * 70}>
              <div className="h-full bg-white p-7">
                <span className="text-xs font-bold tracking-[.14em] text-signal-600">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <h3 className="mt-3 text-lg leading-tight">{t(it.title)}</h3>
                <p className="mt-2 text-sm leading-relaxed text-steel-600 text-pretty">{t(it.body)}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section tone="dark">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            <SectionHead
              tone="dark"
              eyebrow={t(careers.apprentice.eyebrow)}
              title={t(careers.apprentice.title)}
              body={t(careers.apprentice.body)}
            />
            <ul className="mt-8 grid gap-3 sm:grid-cols-2">
              {careers.apprentice.bullets.map((b) => (
                <li key={t(b)} className="flex gap-3 text-sm leading-relaxed text-white/75">
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center bg-signal text-ink-900">
                    <Icon name="check" className="h-3.5 w-3.5" />
                  </span>
                  {t(b)}
                </li>
              ))}
            </ul>
          </div>
          <Reveal className="lg:col-span-5">
            <div className="border border-white/15 p-10">
              <MachineArt name="gear" className="h-32 w-full text-signal" />
              <div className="mt-8 grid grid-cols-2 gap-6">
                <div>
                  <div className="text-4xl font-extrabold tracking-tightest text-white">2017</div>
                  <div className="mt-1 text-xs text-white/50">
                    {t({ mn: 'Хөтөлбөр эхэлсэн', en: 'Since' })}
                  </div>
                </div>
                <div>
                  <div className="text-4xl font-extrabold tracking-tightest text-white">100%</div>
                  <div className="mt-1 text-xs text-white/50">
                    {t({ mn: 'Цалинтай дадлага', en: 'Paid placement' })}
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </Section>

      <Section tone="tint">
        <SectionHead eyebrow={t(careers.openings.eyebrow)} title={t(careers.openings.title)} body={t(careers.openings.note)} />
        <div className="mt-10 divide-y divide-steel-200 border-y border-steel-200">
          {careers.openings.list.map((job, i) => (
            <Reveal key={t(job.title)} delay={i * 60}>
              <div className="flex flex-col gap-4 py-6 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <h3 className="text-lg leading-tight sm:text-xl">{t(job.title)}</h3>
                  <div className="mt-2 flex flex-wrap items-center gap-x-5 gap-y-1 text-sm text-steel-600">
                    <span className="inline-flex items-center gap-1.5">
                      <Icon name="pin" className="h-4 w-4 text-steel-400" />
                      {t(job.location)}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <Icon name="clock" className="h-4 w-4 text-steel-400" />
                      {t(job.type)}
                    </span>
                  </div>
                </div>
                <a
                  href={`mailto:${company.careersEmail}?subject=${encodeURIComponent(t(job.title))}`}
                  className="btn-dark shrink-0 !px-5 !py-3 !text-xs"
                >
                  {t(careers.openings.apply)}
                </a>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section tone="light">
        <SectionHead eyebrow={t(careers.process.eyebrow)} title={t(careers.process.title)} />
        <ol className="mt-12 grid gap-px bg-steel-200 sm:grid-cols-2 lg:grid-cols-5">
          {careers.process.steps.map((s, i) => (
            <Reveal key={t(s.title)} delay={i * 70} as="li">
              <div className="h-full bg-white p-6">
                <div className="flex items-center gap-3">
                  <span className="text-2xl font-extrabold tracking-tightest text-brand-700">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <span className="h-px flex-1 bg-steel-200" />
                </div>
                <h3 className="mt-4 text-base leading-tight">{t(s.title)}</h3>
                <p className="mt-2 text-sm leading-relaxed text-steel-600 text-pretty">{t(s.body)}</p>
              </div>
            </Reveal>
          ))}
        </ol>
      </Section>

      <CTABand />
    </>
  )
}
