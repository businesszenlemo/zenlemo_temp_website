import React from "react"
import Layout from "../components/Layout"
import Seo from "../components/Seo"

/**
 * Renders one route of the site. Page markup is lifted from the reference and
 * injected as HTML so the design matches exactly; useZenMotion then attaches
 * the same behaviour the reference's own script provided.
 */
const Page = ({ pageContext }) => {
  const { html, pagePath } = pageContext
  return (
    <Layout path={pagePath}>
      <section className="view" dangerouslySetInnerHTML={{ __html: html }} />
    </Layout>
  )
}

export default Page

export const Head = ({ pageContext }) => (
  <Seo
    title={pageContext.title}
    description={pageContext.description}
    path={pageContext.pagePath}
    schema={pageContext.schema}
  />
)
