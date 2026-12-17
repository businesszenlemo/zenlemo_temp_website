import React from "react"
import { WHY } from "../data/content"

const Why = () => (
  <section id="why">
    <h2>Why choose Zenlemo</h2>
    <ul className="why">
      {WHY.map(reason => (
        <li key={reason}>{reason}</li>
      ))}
    </ul>
  </section>
)

export default Why
