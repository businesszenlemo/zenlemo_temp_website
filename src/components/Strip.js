import React from "react"
import { STRIP } from "../data/content"

const Strip = () => (
  <section className="strip">
    {STRIP.map(line => (
      <p key={line}>{line}</p>
    ))}
  </section>
)

export default Strip
