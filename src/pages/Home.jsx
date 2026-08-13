import { Link } from 'react-router-dom'
import { useLang } from '../i18n/LanguageProvider'
import { company, equipment, home, news, ui } from '../i18n/content'
import { ArrowLink, Icon, Reveal, Section, SectionHead, Stat, StripeRule } from '../components/ui'
import MachineArt from '../components/MachineArt'
import CTABand from '../components/CTABand'
import { formatDate } from '../lib/format'

function Hero() {
  const { t, lang } = useLang()
  const title = home.hero.title[lang]

  return (
    <section className="dark-surface relative isolate overflow-hidden bg-ink-900 text-white">
      <div
        className="pointer-events-none absolute inset-0 bg-grid-fade opacity-70"
        style={{ backgroundSize: '64px 64px' }}
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -left-40 top-1/3 h-[520px] w-[520px] rounded-full bg-brand-600/25 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -right-32 -top-32 h-[460px] w-[460px] rounded-full bg-signal/10 blur-3xl"
        aria-hidden="true"
      />

      <div className="container relative pb-14 pt-12 sm:pb-16 sm:pt-16 lg:pb-20 lg:pt-20">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-7 xl:col-span-6">
            <Reveal>
              <p className="eyebrow text-signal">{t(home.hero.eyebrow)}</p>
            </Reveal>

            <h1 className="mt-6 text-[2.6rem] leading-[0.98] sm:text-6xl lg:text-[4.4rem] xl:text-[5rem]">
              {title.map((line, i) => (
                <Reveal key={line} as="span" delay={i * 90} className="block">
                  <span className={i === 1 ? 'text-signal' : ''}>{line}</span>
                </Reveal>
              ))}
            </h1>

            <Reveal delay={280} className="mt-7 max-w-xl">
              <p className="text-base leading-relaxed text-white/70 sm:text-lg text-pretty">{t(home.hero.body)}</p>
            </Reveal>

            <Reveal delay={360} className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <Link to="/equipment" className="btn-primary">
                {t(home.hero.ctaPrimary)}
                <Icon name="arrow" className="h-4 w-4" />
              </Link>
              <Link to="/services" className="btn-ghost text-white">
                {t(home.hero.ctaSecondary)}
              </Link>
            </Reveal>
          </div>

          <div className="hidden lg:col-span-5 lg:block xl:col-span-6">
            <MachineArt
              name="excavator"
              className="pointer-events-none h-auto w-full text-white/[0.13]"
            />
          </div>
        </div>

        <Reveal delay={440} className="mt-12 lg:mt-16">
          <div className="grid grid-cols-2 gap-x-6 gap-y-8 sm:gap-x-10 lg:grid-cols-4">
            {home.stats.map((s) => (
              <Stat key={s.value + t(s.label)} value={s.value} label={t(s.label)} />
            ))}
          </div>
        </Reveal>
      </div>

      <div className="stripes h-2 w-full" aria-hidden="true" />
    </section>
  )
}

function BrandMarquee() {
  const { t } = useLang()
  const list = [...home.brands.list, ...home.brands.list]
  return (
    <div className="border-b border-steel-200 bg-white py-8">
      <div className="container">
        <p className="text-center text-[11px] font-bold uppercase tracking-[.2em] text-steel-400">
          {t(home.brands.title)}
        </p>
      </div>
      <div className="relative mt-6 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
        <div className="flex w-max animate-marquee items-center gap-12 pr-12 sm:gap-16 sm:pr-16">
          {list.map((b, i) => (
            <span
              key={b + i}
              className="whitespace-nowrap text-lg font-extrabold tracking-tightest text-steel-300 sm:text-2xl"
            >
              {b}
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}

function Pillars() {
  const { t } = useLang()
  return (
    <Section tone="light">
      <SectionHead
        eyebrow={t(home.pillars.eyebrow)}
        title={t(home.pillars.title)}
        body={t(home.pillars.body)}
      />
      <div className="mt-12 grid gap-px overflow-hidden border border-steel-200 bg-steel-200 sm:grid-cols-2 lg:grid-cols-4">
        {home.pillars.items.map((item, i) => (
          <Reveal key={item.key} delay={i * 70}>
            <Link
              to={item.to}
              className="group flex h-full flex-col bg-white p-7 transition-colors hover:bg-ink-900 hover:text-white lg:p-8"
            >
              <MachineArt
                name={{ equipment: 'excavator', service: 'wrench', parts: 'gear', technology: 'network' }[item.key]}
                className="h-14 w-24 text-brand-600 transition-colors group-hover:text-signal"
              />
              <h3 className="mt-6 text-xl leading-tight">{t(item.title)}</h3>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-steel-600 transition-colors group-hover:text-white/65 text-pretty">
                {t(item.body)}
              </p>
              <span className="mt-6 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[.12em] text-brand-700 transition-colors group-hover:text-signal">
                {t(ui.learnMore)}
                <Icon name="arrow" className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </span>
            </Link>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}

function EquipmentGrid() {
  const { t } = useLang()
  return (
    <Section tone="tint">
      <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <SectionHead
          eyebrow={t(home.equipmentTeaser.eyebrow)}
          title={t(home.equipmentTeaser.title)}
          body={t(home.equipmentTeaser.body)}
        />
        <ArrowLink to="/equipment" className="shrink-0 text-brand-700">
          {t(ui.viewAll)}
        </ArrowLink>
      </div>

      <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {equipment.categories.map((c, i) => (
          <Reveal key={c.slug} delay={(i % 4) * 60}>
            <Link
              to={`/equipment/${c.slug}`}
              className="group flex h-full flex-col border border-steel-200 bg-white p-6 shadow-card transition-all duration-300 hover:-translate-y-1 hover:border-ink-900 hover:shadow-lift"
            >
              <div className="relative flex h-24 items-center justify-center overflow-hidden bg-steel-50 transition-colors group-hover:bg-ink-900">
                <MachineArt
                  name={c.art}
                  className="h-20 w-auto text-ink-800 transition-colors duration-300 group-hover:text-signal"
                />
              </div>
              <h3 className="mt-5 text-lg leading-tight">{t(c.name)}</h3>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-steel-600 text-pretty">{t(c.short)}</p>
              <span className="mt-5 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[.12em] text-brand-700">
                {t(ui.learnMore)}
                <Icon name="arrow" className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </span>
            </Link>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}

function ServiceStrip() {
  const { t } = useLang()
  return (
    <Section tone="dark">
      <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
        <div>
          <SectionHead
            tone="dark"
            eyebrow={t(home.serviceStrip.eyebrow)}
            title={t(home.serviceStrip.title)}
            body={t(home.serviceStrip.body)}
          />
          <div className="mt-8 flex flex-wrap gap-3">
            <Link to="/services" className="btn-primary">
              {t(ui.learnMore)}
            </Link>
            <a href={`tel:${company.phone.replace(/\s/g, '')}`} className="btn-ghost text-white">
              <Icon name="phone" className="h-4 w-4" />
              {t(ui.emergency)}
            </a>
          </div>
        </div>

        <div className="grid gap-px bg-white/10">
          {home.serviceStrip.points.map((p, i) => (
            <Reveal key={t(p.title)} delay={i * 80}>
              <div className="flex gap-5 bg-ink-900 py-6 pr-2">
                <span className="mt-1 shrink-0 text-2xl font-extrabold tracking-tightest text-signal">
                  0{i + 1}
                </span>
                <div>
                  <h3 className="text-lg leading-tight">{t(p.title)}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-white/60 text-pretty">{t(p.body)}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </Section>
  )
}

function Apprentice() {
  const { t } = useLang()
  return (
    <Section tone="light">
      <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-16">
        <Reveal className="lg:col-span-5">
          <div className="relative border border-steel-200 bg-steel-50 p-8 sm:p-10">
            <StripeRule className="absolute -top-1 left-8" />
            <MachineArt name="spark" className="h-32 w-full text-brand-600" />
            <div className="mt-8 grid grid-cols-2 gap-6">
              <div>
                <div className="text-4xl font-extrabold tracking-tightest text-ink-900">2017</div>
                <div className="mt-1 text-xs text-steel-500">
                  {t({ mn: 'Хөтөлбөр эхэлсэн', en: 'Programme launched' })}
                </div>
              </div>
              <div>
                <div className="text-4xl font-extrabold tracking-tightest text-ink-900">24</div>
                <div className="mt-1 text-xs text-steel-500">
                  {t({ mn: 'Сарын үргэлжлэх хугацаа', en: 'Months in programme' })}
                </div>
              </div>
            </div>
          </div>
        </Reveal>

        <div className="lg:col-span-7">
          <SectionHead
            eyebrow={t(home.apprentice.eyebrow)}
            title={t(home.apprentice.title)}
            body={t(home.apprentice.body)}
          />
          <div className="mt-8">
            <Link to="/careers" className="btn-dark">
              {t(home.apprentice.cta)}
              <Icon name="arrow" className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>
    </Section>
  )
}

function LatestNews() {
  const { t, lang } = useLang()
  const items = [...news.items].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 3)

  return (
    <Section tone="tint">
      <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <SectionHead eyebrow={t(news.hero.eyebrow)} title={t(news.hero.title)} />
        <ArrowLink to="/news" className="shrink-0 text-brand-700">
          {t(ui.viewAll)}
        </ArrowLink>
      </div>

      <div className="mt-10 grid gap-6 md:grid-cols-3">
        {items.map((n, i) => (
          <Reveal key={n.id} delay={i * 80}>
            <Link
              to="/news"
              className="group flex h-full flex-col border-t-2 border-ink-900 bg-white p-6 transition-all hover:-translate-y-1 hover:border-signal hover:shadow-lift"
            >
              <time className="text-xs font-bold uppercase tracking-[.12em] text-steel-400" dateTime={n.date}>
                {formatDate(n.date, lang)}
              </time>
              <h3 className="mt-3 text-lg leading-snug">{t(n.title)}</h3>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-steel-600 text-pretty">{t(n.excerpt)}</p>
              <span className="mt-5 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[.12em] text-brand-700">
                {t(news.readMore)}
                <Icon name="arrow" className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </span>
            </Link>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}

export default function Home() {
  return (
    <>
      <Hero />
      <BrandMarquee />
      <Pillars />
      <EquipmentGrid />
      <ServiceStrip />
      <Apprentice />
      <LatestNews />
      <CTABand />
    </>
  )
}
