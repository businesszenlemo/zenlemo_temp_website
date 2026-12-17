import React from "react"
import { FAQS } from "../data/content"

const Faq = () => (
  <section id="faq">
    <h2>Questions, answered</h2>
    {FAQS.map(item => (
      <details key={item.q}>
        <summary>{item.q}</summary>
        <p>{item.a}</p>
      </details>
    ))}
  </section>
)

export default Faq
