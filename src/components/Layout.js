import React from "react"
import Header from "./Header"
import Footer from "./Footer"
import WhatsAppLink from "./WhatsAppLink"
import { ServiceSelectionProvider } from "../context/ServiceSelection"
import "../styles/global.css"

const Layout = ({ children }) => (
  <ServiceSelectionProvider>
    <Header />
    <main>{children}</main>
    <Footer />
    <WhatsAppLink className="btn wa">WhatsApp</WhatsAppLink>
  </ServiceSelectionProvider>
)

export default Layout
