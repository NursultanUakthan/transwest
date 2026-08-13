import { useState } from 'react'
import { useLang } from '../i18n/LanguageProvider'
import { company, contact } from '../i18n/content'
import PageHero from '../components/PageHero'
import { Icon, Reveal, Section, SectionHead } from '../components/ui'
import { usePageMeta } from '../lib/usePageMeta'

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

function Field({ label, error, children, htmlFor }) {
  return (
    <label className="block" htmlFor={htmlFor}>
      <span className="text-xs font-bold uppercase tracking-[.12em] text-steel-500">{label}</span>
      <div className="mt-2">{children}</div>
      {error && <span className="mt-1.5 block text-xs font-semibold text-red-600">{error}</span>}
    </label>
  )
}

const inputCls =
  'w-full border border-steel-300 bg-white px-4 py-3 text-sm text-ink-900 outline-none transition-colors placeholder:text-steel-400 focus:border-brand-600'

export default function Contact() {
  const { t, lang } = useLang()
  usePageMeta(t(contact.hero.title), t(contact.hero.body))

  const [values, setValues] = useState({ name: '', org: '', email: '', phone: '', topic: '0', message: '' })
  const [errors, setErrors] = useState({})
  const [sent, setSent] = useState(false)

  const set = (k) => (e) => setValues((v) => ({ ...v, [k]: e.target.value }))

  const submit = (e) => {
    e.preventDefault()
    const next = {}
    if (!values.name.trim()) next.name = t(contact.form.required)
    if (!values.email.trim()) next.email = t(contact.form.required)
    else if (!EMAIL_RE.test(values.email.trim())) next.email = t(contact.form.invalidEmail)
    if (!values.message.trim()) next.message = t(contact.form.required)
    setErrors(next)
    if (Object.keys(next).length === 0) setSent(true)
  }

  return (
    <>
      <PageHero
        eyebrow={t(contact.hero.eyebrow)}
        title={t(contact.hero.title)}
        body={t(contact.hero.body)}
        art="signal"
        crumbs={[{ label: contact.hero.eyebrow }]}
      />

      <Section tone="light">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          {/* form */}
          <div className="lg:col-span-7">
            <h2 className="text-2xl sm:text-3xl">{t(contact.form.title)}</h2>

            {sent ? (
              <div className="mt-8 flex gap-4 border-l-4 border-signal bg-steel-50 p-6">
                <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center bg-signal text-ink-900">
                  <Icon name="check" className="h-4 w-4" />
                </span>
                <p className="text-sm leading-relaxed text-ink-800">{t(contact.form.success)}</p>
              </div>
            ) : (
              <form className="mt-8 grid gap-5 sm:grid-cols-2" onSubmit={submit} noValidate>
                <Field label={t(contact.form.name)} error={errors.name} htmlFor="f-name">
                  <input id="f-name" className={inputCls} value={values.name} onChange={set('name')} autoComplete="name" />
                </Field>
                <Field label={t(contact.form.org)} htmlFor="f-org">
                  <input id="f-org" className={inputCls} value={values.org} onChange={set('org')} autoComplete="organization" />
                </Field>
                <Field label={t(contact.form.email)} error={errors.email} htmlFor="f-email">
                  <input
                    id="f-email"
                    type="email"
                    inputMode="email"
                    className={inputCls}
                    value={values.email}
                    onChange={set('email')}
                    autoComplete="email"
                  />
                </Field>
                <Field label={t(contact.form.phone)} htmlFor="f-phone">
                  <input
                    id="f-phone"
                    type="tel"
                    inputMode="tel"
                    className={inputCls}
                    value={values.phone}
                    onChange={set('phone')}
                    autoComplete="tel"
                  />
                </Field>
                <div className="sm:col-span-2">
                  <Field label={t(contact.form.topic)} htmlFor="f-topic">
                    <select id="f-topic" className={inputCls} value={values.topic} onChange={set('topic')}>
                      {contact.form.topics.map((o, i) => (
                        <option key={o.en} value={String(i)}>
                          {o[lang]}
                        </option>
                      ))}
                    </select>
                  </Field>
                </div>
                <div className="sm:col-span-2">
                  <Field label={t(contact.form.message)} error={errors.message} htmlFor="f-message">
                    <textarea
                      id="f-message"
                      rows={5}
                      className={`${inputCls} resize-y`}
                      value={values.message}
                      onChange={set('message')}
                    />
                  </Field>
                </div>
                <div className="sm:col-span-2">
                  <button type="submit" className="btn-dark w-full sm:w-auto">
                    {t(contact.form.submit)}
                    <Icon name="arrow" className="h-4 w-4" />
                  </button>
                  <p className="mt-4 text-xs leading-relaxed text-steel-500">{t(contact.form.privacy)}</p>
                </div>
              </form>
            )}
          </div>

          {/* details */}
          <aside className="lg:col-span-5">
            <div className="dark-surface bg-ink-900 p-8 text-white">
              <h2 className="text-xl">{t({ mn: 'Төв оффис', en: 'Head office' })}</h2>
              <ul className="mt-6 space-y-4 text-sm text-white/70">
                <li className="flex gap-3">
                  <Icon name="pin" className="mt-0.5 h-4 w-4 shrink-0 text-signal" />
                  <span className="leading-relaxed">
                    {t(company.address)}
                    <br />
                    {t(company.po)}
                  </span>
                </li>
                <li className="flex gap-3">
                  <Icon name="phone" className="mt-0.5 h-4 w-4 shrink-0 text-signal" />
                  <span>
                    <a href={`tel:${company.phone.replace(/\s/g, '')}`} className="hover:text-white">
                      {company.phone}
                    </a>
                    <br />
                    <span className="text-white/45">Fax {company.fax}</span>
                  </span>
                </li>
                <li className="flex gap-3">
                  <Icon name="clock" className="mt-0.5 h-4 w-4 shrink-0 text-signal" />
                  <span>{t(company.hours)}</span>
                </li>
              </ul>
            </div>

            <div className="mt-6 grid gap-px bg-steel-200">
              {contact.departments.map((d) => (
                <div key={d.email} className="bg-white p-5">
                  <h3 className="text-sm font-bold uppercase tracking-[.08em]">{t(d.title)}</h3>
                  <p className="mt-1 text-sm text-steel-600">{t(d.body)}</p>
                  <a
                    href={`mailto:${d.email}`}
                    className="mt-2 inline-flex items-center gap-2 text-sm font-semibold text-brand-700 hover:underline"
                  >
                    <Icon name="mail" className="h-4 w-4" />
                    {d.email}
                  </a>
                </div>
              ))}
            </div>
          </aside>
        </div>
      </Section>

      <Section tone="tint">
        <SectionHead
          eyebrow={t({ mn: 'Байршил', en: 'Locations' })}
          title={t({ mn: 'Бидний ажлын байрууд', en: 'Where you can find us' })}
        />
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {contact.offices.map((o, i) => (
            <Reveal key={t(o.name)} delay={i * 80}>
              <div className="flex h-full flex-col border border-steel-200 bg-white p-7">
                <h3 className="text-lg leading-tight">{t(o.name)}</h3>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-steel-600">{t(o.address)}</p>
                <a
                  href={`tel:${o.phone.replace(/\s/g, '')}`}
                  className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-brand-700 hover:underline"
                >
                  <Icon name="phone" className="h-4 w-4" />
                  {o.phone}
                </a>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>
    </>
  )
}
