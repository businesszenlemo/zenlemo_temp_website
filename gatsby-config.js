/**
 * ZenLemo - static marketing site.
 * No backend: the enquiry form posts to Netlify Forms.
 *
 * EDIT CONTACT DETAILS HERE
 *   whatsapp: country code + number, digits only (no +, no spaces)
 *   email:    the address enquiries should land in
 */
const adapter = require("gatsby-adapter-netlify").default

module.exports = {
  // Pinned explicitly. Netlify auto-installs this adapter anyway; declaring it
  // means the generated _headers can be checked locally before deploying.
  adapter: adapter(),

  siteMetadata: {
    title: "Digital Marketing for Small Businesses in India | ZenLemo",
    description:
      "ZenLemo helps Indian small businesses get found and chosen: websites from \u20B94,999, social media packages, Meta & Google Ads, local SEO. No lock-in.",
    siteUrl: "https://zenlemo.com",
    whatsapp: "918910568863",
    email: "business.zenlemo@gmail.com",
  },
  /**
   * HTTP headers.
   *
   * On Netlify, Gatsby auto-installs its Netlify adapter, and the adapter
   * GENERATES public/_headers - overwriting anything placed in static/. So a
   * static/_headers file (or a netlify.toml, which _headers outranks) is
   * ignored in production. Header rules belong here, where the adapter picks
   * them up.
   *
   * Gatsby's own defaults are kept and merged with these: x-frame-options
   * DENY, x-content-type-options nosniff, referrer-policy same-origin,
   * x-xss-protection, and immutable caching for its fingerprinted JS and CSS.
   * Those defaults are stricter than what we would have set by hand, so the
   * only gap worth closing is images, which Gatsby treats as revalidate-always.
   */
  headers: [
    {
      // Filenames here are stable across builds, so a day of browser caching
      // saves a revalidation round trip per image, per visitor.
      source: `/images/*`,
      headers: [
        { key: `cache-control`, value: `public, max-age=86400, must-revalidate` },
      ],
    },
  ],

  plugins: [],
}
