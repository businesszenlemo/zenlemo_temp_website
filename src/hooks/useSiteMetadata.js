import { graphql, useStaticQuery } from "gatsby"

/** Contact details and SEO defaults, edited in gatsby-config.js. */
export const useSiteMetadata = () => {
  const { site } = useStaticQuery(graphql`
    query SiteMetadata {
      site {
        siteMetadata {
          title
          description
          siteUrl
          whatsapp
          email
        }
      }
    }
  `)
  return site.siteMetadata
}

export default useSiteMetadata
