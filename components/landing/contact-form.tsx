"use client"

import { useEffect, useState, type FormEvent } from "react"
import { Button } from "./kit"
import { general } from "./content"
import { appCategories, categoryBySlug, type AppCategorySlug } from "./apps"
import { useT } from "./i18n"

/**
 * Opens the visitor's mail app with the request pre-filled, addressed to the AIBC inbox.
 * Visitors can pick the apps they want installed on their dedicated server.
 * `?pack=<category>` (or `?pack=server`) and `?apps=Odoo,n8n` pre-select choices.
 */
export function ContactForm() {
  const t = useT()
  const f = t.contact.form
  const [data, setData] = useState({ name: "", email: "", subject: "", message: "" })
  const [apps, setApps] = useState<string[]>([])
  const [server, setServer] = useState(false)
  const [sent, setSent] = useState(false)

  useEffect(() => {
    const q = new URLSearchParams(window.location.search)
    const pack = q.get("pack")
    const picked = new Set<string>()
    if (pack === "server") setServer(true)
    else if (pack && pack in categoryBySlug) {
      categoryBySlug[pack as AppCategorySlug].apps.forEach((a) => picked.add(a.name))
      setServer(true)
    }
    q.get("apps")
      ?.split(",")
      .map((s) => s.trim())
      .forEach((n) => appCategories.some((c) => c.apps.some((a) => a.name === n)) && picked.add(n))
    if (picked.size) setApps([...picked])
  }, [])

  const toggle = (name: string) => setApps((cur) => (cur.includes(name) ? cur.filter((n) => n !== name) : [...cur, name]))

  const onSubmit = (e: FormEvent) => {
    e.preventDefault()
    const subject = encodeURIComponent(data.subject || f.defaultSubject)
    const appLines = [...(server ? [f.server] : []), ...apps].map((a) => `- ${a}`).join("\n")
    const body = encodeURIComponent(
      `${f.mailName}: ${data.name}\nEmail: ${data.email}\n` +
        (appLines ? `\n${f.mailApps}:\n${appLines}\n` : "") +
        `\n${f.mailMessage}:\n${data.message}`,
    )
    window.location.href = `mailto:${general.email}?subject=${subject}&body=${body}`
    setSent(true)
  }

  if (sent) {
    return (
      <div className="c-form_done">
        <h3 className="c-heading -h2">{f.doneTitle}</h3>
        <p className="c-text -body-medium u-margin-top-sm">{f.doneText}</p>
        <div className="u-margin-top-md">
          <Button label={f.again} stroke onClick={() => setSent(false)} />
        </div>
      </div>
    )
  }

  const field = (key: keyof typeof data) => ({
    value: data[key],
    onChange: (e: { target: { value: string } }) => setData({ ...data, [key]: e.target.value }),
  })

  return (
    <form className="c-form" onSubmit={onSubmit}>
      <div className="c-form_field">
        <label className="c-text -body-regular" htmlFor="name">{f.name}</label>
        <input id="name" placeholder={f.namePh} required autoComplete="name" {...field("name")} />
      </div>
      <div className="c-form_field">
        <label className="c-text -body-regular" htmlFor="email">{f.email}</label>
        <input id="email" type="email" placeholder={f.emailPh} required autoComplete="email" {...field("email")} />
      </div>
      <div className="c-form_field -full">
        <label className="c-text -body-regular" htmlFor="subject">{f.subject}</label>
        <input id="subject" placeholder={f.subjectPh} {...field("subject")} />
      </div>

      <fieldset className="c-form_field -full c-picker">
        <legend className="c-text -body-regular">
          {f.apps}
          {(apps.length > 0 || server) && (
            <span className="c-picker_count">
              {" "}
              · {apps.length + (server ? 1 : 0)} {f.appsSelected}
            </span>
          )}
        </legend>
        <p className="c-text -body-regular u-opacity-70">{f.appsHint}</p>
        <label className="c-picker_server c-text -body-regular">
          <input type="checkbox" checked={server} onChange={(e) => setServer(e.target.checked)} />
          <span>{f.server}</span>
        </label>
        <div className="c-picker_groups">
          {appCategories.map((cat) => (
            <div className="c-picker_group" key={cat.slug}>
              <p className="c-picker_label c-text -label-small">{t.apps.cats[cat.slug].title}</p>
              <div className="c-picker_chips">
                {cat.apps.map((app) => (
                  <button
                    type="button"
                    key={app.name}
                    className="c-picker_chip"
                    aria-pressed={apps.includes(app.name)}
                    onClick={() => toggle(app.name)}
                  >
                    {app.name}
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>
      </fieldset>

      <div className="c-form_field -full">
        <label className="c-text -body-regular" htmlFor="message">{f.message}</label>
        <textarea id="message" rows={5} placeholder={f.messagePh} required {...field("message")} />
      </div>
      <div className="c-form_actions">
        <Button label={f.submit} icon="mail" type="submit" />
        <p className="c-text -body-regular u-opacity-70">{f.responseTime}</p>
      </div>
    </form>
  )
}
