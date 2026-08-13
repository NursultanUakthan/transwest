import { Link } from 'react-router-dom'
import { useLang } from '../i18n/LanguageProvider'
import { store, ui } from '../i18n/content'
import PageHero from '../components/PageHero'
import CTABand from '../components/CTABand'
import MachineArt from '../components/MachineArt'
import { Reveal, Section } from '../components/ui'
import { usePageMeta } from '../lib/usePageMeta'

export default function Store() {
  const { t } = useLang()
  usePageMeta(t(store.hero.title), t(store.hero.body))

  return (
    <>
      <PageHero
        eyebrow={t(store.hero.eyebrow)}
        title={t(store.hero.title)}
        body={t(store.hero.body)}
        art="cap"
        crumbs={[{ label: store.hero.eyebrow }]}
      />

      <Section tone="light">
        <div className="grid gap-4 grid-cols-2 lg:grid-cols-4">
          {store.items.map((item, i) => (
            <Reveal key={item.id} delay={(i % 4) * 60}>
              <div className="group flex h-full flex-col border border-steel-200 bg-white transition-all hover:-translate-y-1 hover:border-ink-900 hover:shadow-card">
                <div className="flex h-32 items-center justify-center bg-steel-50 transition-colors group-hover:bg-ink-900 sm:h-40">
                  <MachineArt
                    name={item.art}
                    className="h-20 w-auto text-ink-800 transition-colors group-hover:text-signal sm:h-24"
                  />
                </div>
                <div className="p-4 sm:p-5">
                  <h2 className="text-sm font-bold leading-tight sm:text-base">{t(item.name)}</h2>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        <div className="mt-12 flex flex-col items-start gap-5 border border-steel-200 bg-steel-50 p-8 sm:flex-row sm:items-center sm:justify-between">
          <p className="max-w-xl text-steel-600 text-pretty">{t(store.note)}</p>
          <Link to="/contact" className="btn-dark shrink-0">
            {t(ui.contactSales)}
          </Link>
        </div>
      </Section>

      <CTABand />
    </>
  )
}
