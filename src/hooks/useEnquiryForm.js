import { useEffect } from "react"

/**
 * Posts the contact page's enquiry form to Netlify Forms.
 *
 * The reference site opened a mailto: link, which loses the enquiry whenever
 * the visitor has no mail client configured. The markup carries name,
 * data-netlify and a honeypot (added when the page data is generated), so
 * Netlify detects the form at deploy time and records submissions.
 */
export const useEnquiryForm = () => {
  useEffect(() => {
    const form = document.getElementById("enquiryForm")
    if (!form) return

    const note = form.querySelector(".form-note")
    const button = form.querySelector('button[type="submit"]')

    const say = text => {
      if (note) note.textContent = text
    }

    const onSubmit = async e => {
      e.preventDefault()

      const body = new URLSearchParams()
      body.append("form-name", "enquiry")
      new FormData(form).forEach((value, key) => body.append(key, value))

      if (button) button.disabled = true
      say("Sending your enquiry...")

      try {
        const res = await fetch("/", {
          method: "POST",
          headers: { "Content-Type": "application/x-www-form-urlencoded" },
          body: body.toString(),
        })
        if (!res.ok) throw new Error(`Netlify returned ${res.status}`)
        form.reset()
        say("Thank you. Your enquiry has been sent and we will be in touch shortly.")
      } catch (err) {
        say("Sorry, that did not send. Please write to business.zenlemo@gmail.com.")
      } finally {
        if (button) button.disabled = false
      }
    }

    form.addEventListener("submit", onSubmit)
    return () => form.removeEventListener("submit", onSubmit)
  }, [])
}

export default useEnquiryForm
