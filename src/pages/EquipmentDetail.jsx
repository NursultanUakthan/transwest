import { Link, Navigate, useParams } from 'react-router-dom'
import { useLang } from '../i18n/LanguageProvider'
import { equipment, ui } from '../i18n/content'
import PageHero from '../components/PageHero'
import CTABand from '../components/CTABand'
import MachineArt from '../components/MachineArt'
import { Icon, Reveal, Section, SectionHead } from '../components/ui'
import { usePageMeta } from '../lib/usePageMeta'

export default function EquipmentDetail() {
  const { slug } = useParams()
  const { t, lang } = useLang()
  const item = equipment.categories.find((c) => c.slug === slug)

  usePageMeta(item ? t(item.name) : '', item ? t(item.short) : '')

  if (!item) return <Navigate to="/equipment" replace />

  const others = equipment.categories.filter((c) => c.slug !== slug).slice(0, 4)

  return (
    <>
      <PageHero
        eyebrow={t(equipment.hero.eyebrow)}
        title={t(item.name)}
        body={t(item.short)}
        art={item.art}
        crumbs={[{ label: equipment.hero.eyebrow, to: '/equipment' }, { label: item.name }]}
      >
        <Link to="/contact" className="btn-primary">
          {t(ui.requestQuote)}
        </Link>
        <Link to="/parts" className="btn-ghost text-white">
          {t({ mn: 'Сэлбэг хангамж', en: 'Parts support' })}
        </Link>
      </PageHero>

      <Section tone="light">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            <p className="text-lg leading-relaxed text-steel-700 text-pretty">{t(item.body)}</p>

            <h2 className="mt-12 text-2xl">{t({ mn: 'Гол онцлог', en: 'Key features' })}</h2>
            <div className="mt-6 grid gap-px bg-steel-200 sm:grid-cols-1">
              {item.features.map((f, i) => (
                <Reveal key={t(f.title)} delay={i * 70}>
                  <div className="flex gap-5 bg-white py-5">
                    <span className="mt-1 shrink-0 text-lg font-extrabold tracking-tightest text-brand-600">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <div>
                      <h3 className="text-base leading-tight sm:text-lg">{t(f.title)}</h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-steel-600 text-pretty">{t(f.body)}</p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>

            <div className="mt-12 grid gap-4 sm:grid-cols-3">
              {[
                {
                  to: '/services',
                  title: { mn: 'Засвар үйлчилгээ', en: 'Service' },
                  body: { mn: 'Талбайн дуудлага, төлөвлөгөөт үйлчилгээ', en: 'Field call-outs and planned maintenance' },
                },
                {
                  to: '/parts',
                  title: { mn: 'Сэлбэг хангамж', en: 'Parts supply' },
                  body: { mn: 'Эх сэлбэг, явах анги, тосолгоо', en: 'Genuine parts, undercarriage, lubricants' },
                },
                {
                  to: '/technology',
                  title: { mn: 'Ухаалаг технологи', en: 'Smart technology' },
                  body: { mn: 'Телематик, машины ухаалаг удирдлага', en: 'Telematics and machine control' },
                },
              ].map((c) => (
                <Link
                  key={c.to}
                  to={c.to}
                  className="group border border-steel-200 p-5 transition-colors hover:border-ink-900 hover:bg-steel-50"
                >
                  <h3 className="flex items-center justify-between text-sm font-bold uppercase tracking-[.06em]">
                    {t(c.title)}
                    <Icon
                      name="arrow"
                      className="h-4 w-4 text-brand-600 transition-transform group-hover:translate-x-1"
                    />
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-steel-600">{t(c.body)}</p>
                </Link>
              ))}
            </div>
          </div>

          <aside className="lg:col-span-5">
            <div className="sticky top-28 space-y-6">
              <div className="border border-steel-200 bg-steel-50 p-8">
                <MachineArt name={item.art} className="h-32 w-full text-ink-800" />
              </div>

              <div className="border border-steel-200 p-7">
                <h3 className="text-xs font-bold uppercase tracking-[.14em] text-steel-400">
                  {t({ mn: 'Ангилал, багтаамж', en: 'Classes & capacity' })}
                </h3>
                <ul className="mt-4 space-y-3">
                  {item.classes[lang].map((c) => (
                    <li key={c} className="flex items-start gap-3 text-sm text-steel-700">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 bg-signal" />
                      {c}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="dark-surface bg-ink-900 p-7 text-white">
                <h3 className="text-lg leading-tight">
                  {t({ mn: 'Тохиргоо, үнийн санал', en: 'Configuration and pricing' })}
                </h3>
                <p className="mt-2 text-sm text-white/65 text-pretty">
                  {t({
                    mn: 'Ажлын нөхцөлдөө тохирсон тохиргоог манай багтай ярилцаж тодорхойлно уу.',
                    en: 'Talk to our team about the right configuration for your application.',
                  })}
                </p>
                <Link to="/contact" className="btn-primary mt-5 w-full">
                  {t(ui.requestQuote)}
                </Link>
              </div>
            </div>
          </aside>
        </div>
      </Section>

      <Section tone="tint">
        <SectionHead
          eyebrow={t(equipment.hero.eyebrow)}
          title={t({ mn: 'Бусад ангилал', en: 'Other classes' })}
        />
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {others.map((c) => (
            <Link
              key={c.slug}
              to={`/equipment/${c.slug}`}
              className="group flex items-center gap-4 border border-steel-200 bg-white p-5 transition-all hover:-translate-y-0.5 hover:border-ink-900 hover:shadow-card"
            >
              <MachineArt
                name={c.art}
                className="h-12 w-20 shrink-0 text-steel-400 transition-colors group-hover:text-brand-600"
              />
              <span className="flex-1 text-sm font-bold leading-tight">{t(c.name)}</span>
              <Icon name="chevronRight" className="h-4 w-4 shrink-0 text-steel-400" />
            </Link>
          ))}
        </div>
      </Section>

      <CTABand />
    </>
  )
}
