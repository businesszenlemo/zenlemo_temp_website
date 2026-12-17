import React from "react"
import Img from "./Img"
import { AUDIENCES } from "../data/content"

const Audiences = () => (
  <section id="who">
    <h2>{"Big Dreams Shouldn't Need Big Marketing Budgets."}</h2>
    <p>
      Whether you are starting from your neighbourhood or building your next big brand, Zenlemo
      helps you take your business online with the right digital tools.
    </p>
    <br />
    <div className="who">
      {AUDIENCES.map(audience => (
        <figure key={audience.label}>
          <Img src={audience.src} alt={audience.label} />
          <figcaption>{audience.label}</figcaption>
        </figure>
      ))}
    </div>
  </section>
)

export default Audiences
