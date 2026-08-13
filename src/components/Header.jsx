import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { useLang } from '../i18n/LanguageProvider'
import { company, nav, ui, utilityNav } from '../i18n/content'
import { Icon } from './ui'
import Logo from './Logo'
import MachineArt from './MachineArt'

function LangSwitch({ compact = false }) {
  const { lang, setLang, langs } = useLang()
  return (
    <div
      className={`inline-flex items-center border ${
        compact ? 'border-steel-300' : 'border-white/25'
      }`}
      role="group"
      aria-label={ui.language[lang]}
    >
      {langs.map((l) => {
        const active = l.code === lang
        return (
          <button
            key={l.code}
            type="button"
            onClick={() => setLang(l.code)}
            aria-pressed={active}
            className={`px-2.5 py-1 text-[11px] font-bold uppercase tracking-[.1em] transition-colors ${
              active
                ? 'bg-signal text-ink-900'
                : compact
                  ? 'text-steel-600 hover:text-ink-900'
                  : 'text-white/70 hover:text-white'
            }`}
          >
            {l.label}
          </button>
        )
      })}
    </div>
  )
}

export default function Header() {
  const { t, lang } = useLang()
  const { pathname, hash } = useLocation()
  const [open, setOpen] = useState(false)
  const [openIdx, setOpenIdx] = useState(null)
  const [mobileIdx, setMobileIdx] = useState(null)
  const [scrolled, setScrolled] = useState(false)
  const closeTimer = useRef(null)

  useEffect(() => {
    setOpen(false)
    setOpenIdx(null)
    setMobileIdx(null)
  }, [pathname, hash])

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') {
        setOpen(false)
        setOpenIdx(null)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  const hoverOpen = (i) => {
    clearTimeout(closeTimer.current)
    setOpenIdx(i)
  }
  const hoverClose = () => {
    clearTimeout(closeTimer.current)
    closeTimer.current = setTimeout(() => setOpenIdx(null), 140)
  }

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:bg-signal focus:px-4 focus:py-2 focus:text-sm focus:font-bold focus:text-ink-900"
      >
        {t(ui.skipToContent)}
      </a>

      {/* utility bar */}
      <div className="hidden bg-ink-900 text-white xl:block dark-surface">
        <div className="container flex h-10 items-center justify-between text-[12px]">
          <div className="flex items-center gap-6 text-white/70">
            <a href={`tel:${company.phone.replace(/\s/g, '')}`} className="inline-flex items-center gap-2 hover:text-signal">
              <Icon name="phone" className="h-3.5 w-3.5" />
              {company.phone}
            </a>
            <span className="inline-flex items-center gap-2">
              <Icon name="clock" className="h-3.5 w-3.5" />
              {t(company.hours)}
            </span>
          </div>
          <div className="flex items-center gap-6">
            {utilityNav.map((l) => (
              <Link key={l.to} to={l.to} className="text-white/70 transition-colors hover:text-signal">
                {t(l.label)}
              </Link>
            ))}
            <LangSwitch />
          </div>
        </div>
      </div>

      {/* main bar */}
      <header
        className={`sticky top-0 z-50 border-b bg-white/95 backdrop-blur transition-shadow ${
          scrolled ? 'border-steel-200 shadow-[0_6px_24px_-16px_rgba(10,18,32,.5)]' : 'border-transparent'
        }`}
        style={{ ['--header-h']: '76px' }}
        onMouseLeave={hoverClose}
      >
        <div className="container flex h-[64px] items-center justify-between gap-3 xl:h-[76px]">
          <Link to="/" className="shrink-0" aria-label={t(company.name)}>
            <Logo className="h-7 w-auto sm:h-8" />
          </Link>

          {/* desktop nav */}
          <nav className="hidden items-center gap-0.5 xl:flex" aria-label="Primary">
            {nav.map((item, i) => (
              <div key={item.to} className="relative" onMouseEnter={() => hoverOpen(i)}>
                <NavLink
                  to={item.to}
                  className={({ isActive }) =>
                    `relative flex items-center gap-1 whitespace-nowrap px-2 py-2 text-[11.5px] font-bold uppercase tracking-[.03em] transition-colors xl:px-3 xl:text-[12.5px] xl:tracking-[.05em] ${
                      isActive ? 'text-brand-700' : 'text-ink-800 hover:text-brand-700'
                    }`
                  }
                  onFocus={() => hoverOpen(i)}
                >
                  {({ isActive }) => (
                    <>
                      {t(item.label)}
                      {item.children && <Icon name="chevron" className="h-3.5 w-3.5 opacity-60" />}
                      <span
                        className={`absolute inset-x-3 -bottom-px h-[3px] bg-signal transition-transform duration-200 ${
                          isActive || openIdx === i ? 'scale-x-100' : 'scale-x-0'
                        }`}
                      />
                    </>
                  )}
                </NavLink>

                {item.children && openIdx === i && (
                  <div
                    className={`absolute left-0 top-full z-50 pt-3 ${item.mega ? 'w-[640px] -translate-x-24' : 'w-72'}`}
                  >
                    <div className="border border-steel-200 bg-white shadow-lift">
                      <div className={item.mega ? 'grid grid-cols-2 gap-x-2 p-3' : 'p-2'}>
                        {item.children.map((c) => (
                          <Link
                            key={c.to + t(c.label)}
                            to={c.to}
                            className="group flex items-center gap-3 px-3 py-2.5 text-sm font-semibold text-ink-800 transition-colors hover:bg-steel-50 hover:text-brand-700"
                          >
                            {item.mega && (
                              <MachineArt
                                name={
                                  {
                                    excavators: 'excavator',
                                    trucks: 'truck',
                                    bulldozers: 'dozer',
                                    'wheel-loaders': 'loader',
                                    'motor-graders': 'grader',
                                    'articulated-trucks': 'adt',
                                    drills: 'drill',
                                    'electric-rope-shovels': 'shovel',
                                  }[c.to.split('/').pop()] || 'excavator'
                                }
                                className="h-8 w-14 shrink-0 text-steel-400 transition-colors group-hover:text-brand-600"
                              />
                            )}
                            <span className="flex-1">{t(c.label)}</span>
                            <Icon
                              name="chevronRight"
                              className="h-4 w-4 -translate-x-1 opacity-0 transition-all group-hover:translate-x-0 group-hover:opacity-60"
                            />
                          </Link>
                        ))}
                      </div>
                      <Link
                        to={item.to}
                        className="flex items-center justify-between border-t border-steel-200 bg-steel-50 px-5 py-3 text-[12px] font-bold uppercase tracking-[.1em] text-brand-700 hover:bg-steel-100"
                      >
                        {t(ui.viewAll)} · {t(item.label)}
                        <Icon name="arrow" className="h-4 w-4" />
                      </Link>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <Link
              to="/contact"
              className="btn-primary hidden whitespace-nowrap !px-4 !py-2.5 !text-[11.5px] min-[1380px]:inline-flex"
            >
              {t(ui.contactShort)}
            </Link>
            <div className="hidden sm:block xl:hidden">
              <LangSwitch compact />
            </div>
            <button
              type="button"
              className="-mr-2 inline-flex h-11 w-11 items-center justify-center text-ink-900 xl:hidden"
              aria-label={open ? t(ui.close) : t(ui.menu)}
              aria-expanded={open}
              onClick={() => setOpen((v) => !v)}
            >
              <Icon name={open ? 'close' : 'menu'} className="h-6 w-6" />
            </button>
          </div>
        </div>
      </header>

      {/* mobile drawer */}
      <div
        className={`fixed inset-0 z-[60] xl:hidden ${open ? '' : 'pointer-events-none'}`}
        aria-hidden={!open}
      >
        <div
          className={`absolute inset-0 bg-ink-900/60 transition-opacity duration-300 ${open ? 'opacity-100' : 'opacity-0'}`}
          onClick={() => setOpen(false)}
        />
        <div
          className={`absolute inset-y-0 right-0 flex w-[min(88vw,26rem)] flex-col bg-white shadow-lift transition-transform duration-300 ease-[cubic-bezier(.22,1,.36,1)] ${
            open ? 'translate-x-0' : 'translate-x-full'
          }`}
        >
          <div className="flex h-[64px] shrink-0 items-center justify-between border-b border-steel-200 px-5">
            <Logo className="h-7 w-auto" />
            <button
              type="button"
              className="-mr-2 inline-flex h-11 w-11 items-center justify-center"
              aria-label={t(ui.close)}
              onClick={() => setOpen(false)}
            >
              <Icon name="close" className="h-6 w-6" />
            </button>
          </div>

          <nav className="flex-1 overflow-y-auto overscroll-contain px-5 py-4" aria-label="Mobile">
            {nav.map((item, i) => (
              <div key={item.to} className="border-b border-steel-100">
                <div className="flex items-stretch">
                  <Link
                    to={item.to}
                    className="flex-1 py-4 text-[15px] font-bold uppercase tracking-[.05em] text-ink-900"
                  >
                    {t(item.label)}
                  </Link>
                  {item.children && (
                    <button
                      type="button"
                      onClick={() => setMobileIdx(mobileIdx === i ? null : i)}
                      aria-expanded={mobileIdx === i}
                      aria-label={t(item.label)}
                      className="flex w-12 items-center justify-center text-steel-500"
                    >
                      <Icon
                        name="chevron"
                        className={`h-5 w-5 transition-transform ${mobileIdx === i ? 'rotate-180' : ''}`}
                      />
                    </button>
                  )}
                </div>
                {item.children && (
                  <div
                    className="grid transition-[grid-template-rows] duration-300"
                    style={{ gridTemplateRows: mobileIdx === i ? '1fr' : '0fr' }}
                  >
                    <div className="overflow-hidden">
                      <div className="pb-3 pl-1">
                        {item.children.map((c) => (
                          <Link
                            key={c.to + t(c.label)}
                            to={c.to}
                            className="block border-l-2 border-steel-200 py-2.5 pl-4 text-sm font-medium text-steel-600 hover:border-signal hover:text-ink-900"
                          >
                            {t(c.label)}
                          </Link>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            ))}

            <div className="mt-5 grid gap-1">
              {utilityNav.map((l) => (
                <Link key={l.to} to={l.to} className="py-2.5 text-sm font-semibold text-steel-600">
                  {t(l.label)}
                </Link>
              ))}
            </div>

            <div className="mt-6 flex items-center justify-between border-t border-steel-200 pt-5">
              <span className="text-xs font-bold uppercase tracking-[.12em] text-steel-400">
                {t(ui.language)}
              </span>
              <LangSwitch compact />
            </div>
          </nav>

          <div className="shrink-0 border-t border-steel-200 bg-steel-50 p-5">
            <Link to="/contact" className="btn-primary w-full">
              {t(ui.contactSales)}
            </Link>
            <a
              href={`tel:${company.phone.replace(/\s/g, '')}`}
              className="mt-3 flex items-center justify-center gap-2 text-sm font-bold text-ink-900"
            >
              <Icon name="phone" className="h-4 w-4" />
              {company.phone}
            </a>
          </div>
        </div>
      </div>
    </>
  )
}
