import { useMemo, useState } from 'react'
import { useLang } from '../i18n/LanguageProvider'
import { news } from '../i18n/content'
import PageHero from '../components/PageHero'
import CTABand from '../components/CTABand'
import { Icon, Reveal, Section, Tag } from '../components/ui'
import { formatDate } from '../lib/format'
import { usePageMeta } from '../lib/usePageMeta'

export default function News() {
  const { t, lang } = useLang()
  const [cat, setCat] = useState('all')
  usePageMeta(t(news.hero.title), t(news.hero.body))

  const items = useMemo(() => {
    const sorted = [...news.items].sort((a, b) => b.date.localeCompare(a.date))
    return cat === 'all' ? sorted : sorted.filter((n) => n.cat === cat)
  }, [cat])

  const [featured, ...rest] = items

  return (
    <>
      <PageHero
        eyebrow={t(news.hero.eyebrow)}
        title={t(news.hero.title)}
        body={t(news.hero.body)}
        art="pulse"
        crumbs={[{ label: news.hero.eyebrow }]}
      />

      <Section tone="light">
        <div className="flex flex-wrap gap-2" role="tablist" aria-label={t(news.hero.eyebrow)}>
          {news.categories.map((c) => (
            <button
              key={c.id}
              type="button"
              role="tab"
              aria-selected={cat === c.id}
              onClick={() => setCat(c.id)}
              className={`border px-4 py-2 text-xs font-bold uppercase tracking-[.1em] transition-colors ${
                cat === c.id
                  ? 'border-ink-900 bg-ink-900 text-white'
                  : 'border-steel-300 text-steel-600 hover:border-ink-900 hover:text-ink-900'
              }`}
            >
              {t(c.label)}
            </button>
          ))}
        </div>

        {items.length === 0 ? (
          <p className="mt-16 text-steel-500">{t(news.empty)}</p>
        ) : (
          <>
            <Reveal className="mt-10">
              <article className="group grid gap-0 overflow-hidden border border-steel-200 lg:grid-cols-2">
                <div className="dark-surface relative flex min-h-[220px] items-center justify-center overflow-hidden bg-ink-900 p-10">
                  <div
                    className="pointer-events-none absolute inset-0 bg-grid-fade opacity-60"
                    style={{ backgroundSize: '40px 40px' }}
                    aria-hidden="true"
                  />
                  <span className="relative text-center text-6xl font-extrabold tracking-tightest text-white/10 lg:text-8xl">
                    {featured.date.slice(0, 4)}
                  </span>
                </div>
                <div className="flex flex-col justify-center p-8 lg:p-12">
                  <div className="flex items-center gap-3">
                    <Tag>{t(news.categories.find((c) => c.id === featured.cat)?.label || featured.cat)}</Tag>
                    <time className="text-xs font-bold uppercase tracking-[.12em] text-steel-400" dateTime={featured.date}>
                      {formatDate(featured.date, lang)}
                    </time>
                  </div>
                  <h2 className="mt-4 text-2xl leading-tight sm:text-3xl">{t(featured.title)}</h2>
                  <p className="mt-4 leading-relaxed text-steel-600 text-pretty">{t(featured.excerpt)}</p>
                  <span className="mt-6 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[.12em] text-brand-700">
                    {t(news.readMore)}
                    <Icon name="arrow" className="h-4 w-4" />
                  </span>
                </div>
              </article>
            </Reveal>

            <div className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {rest.map((n, i) => (
                <Reveal key={n.id} delay={(i % 3) * 70}>
                  <article className="flex h-full flex-col border-t-2 border-ink-900 bg-white p-6 transition-all hover:-translate-y-1 hover:border-signal hover:shadow-card">
                    <div className="flex items-center gap-3">
                      <Tag>{t(news.categories.find((c) => c.id === n.cat)?.label || n.cat)}</Tag>
                      <time className="text-xs font-bold uppercase tracking-[.12em] text-steel-400" dateTime={n.date}>
                        {formatDate(n.date, lang)}
                      </time>
                    </div>
                    <h3 className="mt-4 text-lg leading-snug">{t(n.title)}</h3>
                    <p className="mt-3 flex-1 text-sm leading-relaxed text-steel-600 text-pretty">{t(n.excerpt)}</p>
                    <span className="mt-5 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[.12em] text-brand-700">
                      {t(news.readMore)}
                      <Icon name="arrow" className="h-4 w-4" />
                    </span>
                  </article>
                </Reveal>
              ))}
            </div>
          </>
        )}
      </Section>

      <CTABand />
    </>
  )
}
