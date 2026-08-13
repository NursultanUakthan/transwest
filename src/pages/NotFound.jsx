import { Link } from 'react-router-dom'
import { useLang } from '../i18n/LanguageProvider'
import { ui } from '../i18n/content'
import MachineArt from '../components/MachineArt'
import { usePageMeta } from '../lib/usePageMeta'

export default function NotFound() {
  const { t } = useLang()
  usePageMeta(t(ui.notFoundTitle))

  return (
    <section className="dark-surface bg-ink-900 text-white">
      <div className="container flex min-h-[70vh] flex-col items-center justify-center py-20 text-center">
        <MachineArt name="dozer" className="h-32 w-56 text-white/15" />
        <p className="mt-8 text-6xl font-extrabold tracking-tightest text-signal sm:text-8xl">404</p>
        <h1 className="mt-4 text-2xl sm:text-3xl">{t(ui.notFoundTitle)}</h1>
        <p className="mt-3 max-w-md text-white/60">{t(ui.notFoundBody)}</p>
        <Link to="/" className="btn-primary mt-8">
          {t(ui.backHome)}
        </Link>
      </div>
    </section>
  )
}
