import React, { useRef, useState } from "react"
import EmailLink from "./EmailLink"
import { useSiteMetadata } from "../hooks/useSiteMetadata"
import { useServiceSelection } from "../context/ServiceSelection"
import { waHref } from "./WhatsAppLink"
import { BUDGETS, CATEGORIES, SERVICE_CHOICES } from "../data/content"

const FIELDS = ["name", "business", "email", "phone", "category", "budget", "message"]

// Must match the `name` attribute on the form element: Netlify identifies
// submissions by this, and it is detected in the static HTML at deploy time.
const FORM_NAME = "enquiry"

/**
 * Enquiry form.
 *
 * "Send enquiry" posts to Netlify Forms, so the enquiry is captured server
 * side even if the visitor never opens a mail client. "Send on WhatsApp"
 * still hands the same text to WhatsApp, which suits visitors on a phone.
 */
const ContactForm = () => {
  const { whatsapp, email } = useSiteMetadata()
  const { selected, toggle, clear } = useServiceSelection()
  const [status, setStatus] = useState("")
  const [sending, setSending] = useState(false)
  const [sent, setSent] = useState(false)
  const intent = useRef("form")

  // Human-readable version of the enquiry, used for the WhatsApp message.
  const buildMessage = data =>
    FIELDS.map(key => `${key}: ${data.get(key) || "-"}`).join("\n") +
    `\nservices: ${selected.join(", ")}`

  const handleSubmit = async e => {
    e.preventDefault()

    if (!selected.length) {
      setStatus('Please select at least one service, or "Not sure yet".')
      return
    }

    const form = e.target
    const data = new FormData(form)

    if (intent.current === "wa") {
      window.open(waHref(whatsapp, buildMessage(data)), "_blank", "noopener")
      setStatus("WhatsApp is opening. Press send there to share your enquiry.")
      return
    }

    // Netlify expects a urlencoded POST that includes the form's name.
    const body = new URLSearchParams()
    body.append("form-name", FORM_NAME)
    data.forEach((value, key) => body.append(key, value))

    setSending(true)
    setStatus("Sending your enquiry...")

    try {
      const res = await fetch("/", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: body.toString(),
      })
      if (!res.ok) throw new Error(`Netlify returned ${res.status}`)

      form.reset()
      clear()
      setSent(true)
      setStatus("Thank you. Your enquiry has been sent and we will be in touch shortly.")
    } catch (err) {
      setStatus(
        `Sorry, that did not send. Please write to ${email} or use the WhatsApp button.`
      )
    } finally {
      setSending(false)
    }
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

      <form
        id="form"
        name={FORM_NAME}
        method="POST"
        data-netlify="true"
        data-netlify-honeypot="bot-field"
        onSubmit={handleSubmit}
      >
        {/* Netlify needs the form's name submitted with the data. */}
        <input type="hidden" name="form-name" defaultValue={FORM_NAME} />

        {/* Honeypot: hidden from people, tempting to bots. */}
        <p hidden>
          <label>
            Do not fill this in: <input name="bot-field" />
          </label>
        </p>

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
          <button
            className="btn"
            type="submit"
            disabled={sending}
            onClick={() => (intent.current = "form")}
          >
            {sending ? "Sending..." : "Send enquiry"}
          </button>
          <button
            className="btn alt"
            type="submit"
            disabled={sending}
            onClick={() => (intent.current = "wa")}
          >
            Send on WhatsApp
          </button>
        </div>

        <p className="full" id="status" role="status" data-sent={sent ? "true" : undefined}>
          {status}
        </p>
      </form>
    </section>
  )
}

export default ContactForm
