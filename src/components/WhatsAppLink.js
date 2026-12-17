import React from "react"
import { useSiteMetadata } from "../hooks/useSiteMetadata"

export const waHref = (number, text) =>
  `https://wa.me/${number}?text=${encodeURIComponent(text)}`

const DEFAULT_TEXT = "Hi Zenlemo, I would like to grow my business online."

/** Anchor that opens a pre-filled WhatsApp chat in a new tab. */
const WhatsAppLink = ({ className = "btn", text = DEFAULT_TEXT, children }) => {
  const { whatsapp } = useSiteMetadata()
  return (
    <a
      className={className}
      href={waHref(whatsapp, text)}
      target="_blank"
      rel="noopener noreferrer"
    >
      {children}
    </a>
  )
}

export default WhatsAppLink
