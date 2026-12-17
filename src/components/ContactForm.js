import React, { useRef, useState } from "react"
import EmailLink from "./EmailLink"
import { useSiteMetadata } from "../hooks/useSiteMetadata"
import { useServiceSelection } from "../context/ServiceSelection"
import { waHref } from "./WhatsAppLink"
import { BUDGETS, CATEGORIES, SERVICE_CHOICES } from "../data/content"

const FIELDS = ["name", "business", "email", "phone", "category", "budget", "message"]

/**
 * There is no backend: the enquiry is composed client-side and handed to the
 * visitor's email client or to WhatsApp, whichever button they press.
 */
const ContactForm = () => {
  const { whatsapp, email } = useSiteMetadata()
  const { selected, toggle } = useServiceSelection()
  const [status, setStatus] = useState("")
  const intent = useRef("mail")

  const buildMessage = data =>
    FIELDS.map(key => `${key}: ${data.get(key) || "-"}`).join("\n") +
    `\nservices: ${selected.join(", ")}`

  const handleSubmit = e => {
    e.preventDefault()

    if (!selected.length) {
      setStatus('Please select at least one service, or "Not sure yet".')
      return
    }

    const data = new FormData(e.target)
    const body = buildMessage(data)

    if (intent.current === "wa") {
      window.open(waHref(whatsapp, body), "_blank", "noopener")
      setStatus("WhatsApp is opening. Press send there to share your enquiry.")
      return
    }

    const subject = `Website enquiry: ${data.get("business")}`
    window.location.href = `mailto:${email}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`
    setStatus(`Your email app should open. Press send there, or write to ${email}.`)
  }

  return (
    <section id="contact" className="split" style={{ alignItems: "start" }}>
      <div>
        <h2>Tell us what your business needs</h2>
        <p>
          No marketing knowledge required. Describe your business in your own words and pick
          &ldquo;Not sure yet&rdquo; if you want our suggestion.
        </p>
        <p>
          <br />
          Email: <EmailLink />
        </p>
      </div>

      <form id="form" onSubmit={handleSubmit}>
        <label>
          Your name
          <input name="name" type="text" required />
        </label>
        <label>
          Business name
          <input name="business" type="text" required />
        </label>
        <label>
          Email address
          <input name="email" type="email" required />
        </label>
        <label>
          WhatsApp number
          <input name="phone" type="tel" required />
        </label>
        <label>
          Business category
          <select name="category" defaultValue={CATEGORIES[0]}>
            {CATEGORIES.map(category => (
              <option key={category}>{category}</option>
            ))}
          </select>
        </label>
        <label>
          Approximate budget
          <select name="budget" defaultValue={BUDGETS[0]}>
            {BUDGETS.map(budget => (
              <option key={budget}>{budget}</option>
            ))}
          </select>
        </label>

        <fieldset className="full">
          <legend>Services required (choose any)</legend>
          {SERVICE_CHOICES.map(choice => (
            <label className="chip" key={choice}>
              <input
                type="checkbox"
                name="svc"
                value={choice}
                checked={selected.includes(choice)}
                onChange={e => toggle(choice, e.target.checked)}
              />{" "}
              {choice}
            </label>
          ))}
        </fieldset>

        <label className="full">
          What do you need?
          <textarea name="message" rows="4" required />
        </label>

        <div className="full btns">
          <button className="btn" type="submit" onClick={() => (intent.current = "mail")}>
            Send by email
          </button>
          <button className="btn alt" type="submit" onClick={() => (intent.current = "wa")}>
            Send on WhatsApp
          </button>
        </div>

        <p className="full" id="status" role="status">
          {status}
        </p>
      </form>
    </section>
  )
}

export default ContactForm
