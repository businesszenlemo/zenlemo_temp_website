import React from "react"
import Header from "./Header"
import Footer from "./Footer"
import { useZenMotion } from "../hooks/useZenMotion"
import { useEnquiryForm } from "../hooks/useEnquiryForm"
import "../styles/global.css"
import "../styles/overrides.css"

/**
 * Page chrome. The decorative elements keep the reference's ids because
 * useZenMotion drives them: #progress (scroll bar), #zProgress (side mark),
 * #preloader (intro) and #toTop.
 */
const Layout = ({ children, path = "/" }) => {
  useZenMotion()
  useEnquiryForm()

  return (
    <>
      <div id="progress" aria-hidden="true" />
      <div id="zProgress" aria-hidden="true">
        <i className="zt" />
        <i className="zm" />
        <i className="zb" />
      </div>
      <div id="preloader" role="presentation" aria-hidden="true" title="Skip intro">
        <div className="zmark">
          <i className="zt" />
          <i className="zm" />
          <i className="zb" />
        </div>
        <div className="zname">Zenlemo</div>
        <div className="zbar">
          <i />
        </div>
      </div>
      <button id="toTop" type="button" aria-label="Back to top">
        ↑
      </button>

      <Header currentPath={path} />
      {children}
      <Footer />
    </>
  )
}

export default Layout
