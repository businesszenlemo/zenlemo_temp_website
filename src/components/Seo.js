import React from "react"
import { useSiteMetadata } from "../hooks/useSiteMetadata"

/** Document head, rendered through Gatsby's Head API. */
const Seo = ({ title, description, children }) => {
  const defaults = useSiteMetadata()
  const seo = {
    title: title || defaults.title,
    description: description || defaults.description,
    url: defaults.siteUrl,
  }

  return (
    <>
      <html lang="en" />
      <title>{seo.title}</title>
      <meta name="description" content={seo.description} />
      <meta property="og:title" content={seo.title} />
      <meta property="og:description" content={seo.description} />
      <meta property="og:type" content="website" />
      <meta property="og:url" content={seo.url} />
      <meta name="twitter:card" content="summary_large_image" />
      <link rel="icon" type="image/png" href="/favicon.png" />
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      <link
        rel="stylesheet"
        href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,700&family=Figtree:wght@400;600&display=swap"
      />
      {children}
    </>
  )
}

export default Seo
