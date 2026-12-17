import React from "react"
import { STEPS } from "../data/content"

const Process = () => (
  <section id="process">
    <h2>How we work</h2>
    <ol className="steps">
      {STEPS.map(step => (
        <li key={step.title}>
          <h3>{step.title}</h3>
          <p>{step.body}</p>
        </li>
      ))}
    </ol>
  </section>
)

export default Process
