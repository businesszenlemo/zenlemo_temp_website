import React from "react"
import Layout from "../components/Layout"
import Seo from "../components/Seo"

const NotFoundPage = () => (
  <Layout path="/404/">
    <section className="view">
      <div className="wrap" style={{ padding: "120px 0 80px", textAlign: "center" }}>
        <h1>Page not found</h1>
        <p style={{ maxWidth: "52ch", margin: "16px auto 28px" }}>
          Sorry, that page does not exist. It may have moved, or the link may be out of date.
        </p>
        <a className="btn btn-teal" href="/">
          Back to home
        </a>
      </div>
    </section>
  </Layout>
)

export default NotFoundPage

export const Head = () => <Seo title="Page not found | ZenLemo" path="/404/" />
