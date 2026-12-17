import React from "react"
import { useSiteMetadata } from "../hooks/useSiteMetadata"

/** Shows the configured address and links to it. */
const EmailLink = () => {
  const { email } = useSiteMetadata()
  return <a href={`mailto:${email}`}>{email}</a>
}

export default EmailLink
