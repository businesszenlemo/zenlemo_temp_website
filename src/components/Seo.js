import React from "react"
import { useSiteMetadata } from "../hooks/useSiteMetadata"

/**
 * Document head, rendered through Gatsby's Head API. The motion class script
 * and the no-JS fallback are carried over from the reference so the page is
 * never left invisible when animations cannot run.
 */
const Seo = ({ title, description, path = "/", schema = [], children }) => {
  const defaults = useSiteMetadata()
  const seo = {
    title: title || defaults.title,
    description: description || defaults.description,
    url: defaults.siteUrl.replace(/\/$/, "") + path,
    image: defaults.siteUrl.replace(/\/$/, "") + "/favicon.png",
  }

  return (
    <>
      <html lang="en" />
      <title>{seo.title}</title>
      <meta name="description" content={seo.description} />
      <link rel="canonical" href={seo.url} />
      <meta property="og:title" content={seo.title} />
      <meta property="og:description" content={seo.description} />
      <meta property="og:type" content="website" />
      <meta property="og:url" content={seo.url} />
      <meta property="og:image" content={seo.image} />
      <meta name="twitter:card" content="summary" />
      <meta name="twitter:title" content={seo.title} />
      <meta name="twitter:description" content={seo.description} />
      <meta name="theme-color" content="#1A1A1A" />
      <meta name="google-site-verification" content="HXAMVn1yCSMvwHkhADVWrxojKZ9vd4OIG9KdUGFMxfc" />
      <link rel="icon" type="image/png" href="/favicon.png" />

      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      <link
        rel="stylesheet"
        href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,500;12..96,700;12..96,800&family=Public+Sans:wght@400;500;600;700;800&display=swap"
      />

      {/* Flags motion support before first paint, as the reference does. */}
      <script
        dangerouslySetInnerHTML={{
          __html:
            "if(!window.matchMedia('(prefers-reduced-motion: reduce)').matches){var d=document.documentElement;d.classList.add('motion');d.classList.add(window.CSS&&CSS.supports('animation-timeline: view()')?'st':'no-st');setTimeout(function(){if(!window.__zenMotionReady)d.classList.add('motion-fallback');},3500);}",
        }}
      />
      <noscript>
        <style>
          {"#preloader{display:none!important}.reveal{opacity:1!important;transform:none!important}"}
        </style>
      </noscript>
      {schema.map((block, i) => (
        <script
          key={i}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(block) }}
        />
      ))}
      {children}
    </>
  )
}

export default Seo
