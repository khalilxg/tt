"use client"

import { useState, type FormEvent } from "react"
import { Button } from "./kit"
import { general } from "./content"

/** Opens the visitor's mail app with the request pre-filled, addressed to the AIBC inbox. */
export function ContactForm() {
  const [data, setData] = useState({ name: "", email: "", subject: "", message: "" })
  const [sent, setSent] = useState(false)

  const onSubmit = (e: FormEvent) => {
    e.preventDefault()
    const subject = encodeURIComponent(data.subject || "Demande de Consultation")
    const body = encodeURIComponent(`Nom: ${data.name}\nEmail: ${data.email}\n\nMessage:\n${data.message}`)
    window.location.href = `mailto:${general.email}?subject=${subject}&body=${body}`
    setSent(true)
  }

  if (sent) {
    return (
      <div className="c-form_done">
        <h3 className="c-heading -h2">Message prêt !</h3>
        <p className="c-text -body-medium u-margin-top-sm">
          Votre messagerie s&apos;est ouverte avec votre demande. Envoyez-la pour qu&apos;elle nous parvienne. Merci de nous
          avoir contactés !
        </p>
        <div className="u-margin-top-md">
          <Button label="Envoyer un autre message" stroke onClick={() => setSent(false)} />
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
        <label className="c-text -body-regular" htmlFor="name">Nom complet</label>
        <input id="name" placeholder="Votre nom" required autoComplete="name" {...field("name")} />
      </div>
      <div className="c-form_field">
        <label className="c-text -body-regular" htmlFor="email">Email professionnel</label>
        <input id="email" type="email" placeholder="votre@email.com" required autoComplete="email" {...field("email")} />
      </div>
      <div className="c-form_field -full">
        <label className="c-text -body-regular" htmlFor="subject">Sujet d&apos;intérêt</label>
        <input id="subject" placeholder="Ex : Solution Cloud Privé" {...field("subject")} />
      </div>
      <div className="c-form_field -full">
        <label className="c-text -body-regular" htmlFor="message">Votre projet / message</label>
        <textarea id="message" rows={5} placeholder="Décrivez brièvement vos besoins..." required {...field("message")} />
      </div>
      <div className="c-form_actions">
        <Button label="Envoyer ma demande" icon="mail" type="submit" />
        <p className="c-text -body-regular u-opacity-70">Nous répondons généralement en moins de 24 heures.</p>
      </div>
    </form>
  )
}
