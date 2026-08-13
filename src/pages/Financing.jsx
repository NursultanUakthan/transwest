import { useLang } from '../i18n/LanguageProvider'
import { financing } from '../i18n/content'
import PageHero from '../components/PageHero'
import CTABand from '../components/CTABand'
import { Reveal, Section } from '../components/ui'
import { usePageMeta } from '../lib/usePageMeta'

export default function Financing() {
  const { t } = useLang()
  usePageMeta(t(financing.hero.title), t(financing.hero.body))

  return (
    <>
      <PageHero
        eyebrow={t(financing.hero.eyebrow)}
        title={t(financing.hero.title)}
        body={t(financing.hero.body)}
        art="layers"
        crumbs={[{ label: financing.hero.eyebrow }]}
      />

      <Section tone="light">
        <div className="grid gap-px overflow-hidden border border-steel-200 bg-steel-200 md:grid-cols-3">
          {financing.options.map((o, i) => (
            <Reveal key={t(o.title)} delay={i * 80}>
              <div className="h-full bg-white p-8">
                <span className="text-2xl font-extrabold tracking-tightest text-brand-700">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <h2 className="mt-4 text-xl leading-tight">{t(o.title)}</h2>
                <p className="mt-3 text-sm leading-relaxed text-steel-600 text-pretty">{t(o.body)}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      <CTABand />
    </>
  )
}
