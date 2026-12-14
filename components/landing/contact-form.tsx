"use client"

import { useState, type FormEvent } from "react"
import { Button } from "./kit"
import { general } from "./content"
import { useT } from "./i18n"

/** Opens the visitor's mail app with the request pre-filled, addressed to the AIBC inbox. */
export function ContactForm() {
  const f = useT().contact.form
  const [data, setData] = useState({ name: "", email: "", subject: "", message: "" })
  const [sent, setSent] = useState(false)

  const onSubmit = (e: FormEvent) => {
    e.preventDefault()
    const subject = encodeURIComponent(data.subject || f.defaultSubject)
    const body = encodeURIComponent(`${f.mailName}: ${data.name}\nEmail: ${data.email}\n\n${f.mailMessage}:\n${data.message}`)
    window.location.href = `mailto:${general.email}?subject=${subject}&body=${body}`
    setSent(true)
  }

  if (sent) {
    return (
      <div className="c-form_done">
        <h3 className="c-heading -h2">{f.doneTitle}</h3>
        <p className="c-text -body-medium u-margin-top-sm">
          {f.doneText}
        </p>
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
