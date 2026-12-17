import React from "react"
import Layout from "../components/Layout"
import Seo from "../components/Seo"

const NotFoundPage = () => (
  <Layout>
    <section>
      <h1>Page not found</h1>
      <p>Sorry, that page does not exist. Everything lives on the home page.</p>
      <div className="btns">
        <a className="btn" href="/">
          Back to Zenlemo
        </a>
      </div>
    </section>
  </Layout>
)

export default NotFoundPage

export const Head = () => <Seo title="Page not found | Zenlemo" />
