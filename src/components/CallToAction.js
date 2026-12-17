import React from "react"
import WhatsAppLink from "./WhatsAppLink"

const CallToAction = () => (
  <section className="cta">
    <h2>Ready to be found by more customers?</h2>
    <div className="btns">
      <a className="btn" href="#contact">
        Start your digital journey
      </a>
      <WhatsAppLink className="btn alt">Chat on WhatsApp</WhatsAppLink>
    </div>
  </section>
)

export default CallToAction
