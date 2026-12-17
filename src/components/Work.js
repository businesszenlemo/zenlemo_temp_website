import React from "react"
import Img from "./Img"
import { WORK } from "../data/content"

const Work = () => (
  <section id="work">
    <h2>See what we can create</h2>
    <p>These are creative concepts and sample work, not completed client projects.</p>
    <br />
    <div className="gallery">
      {WORK.map(item => (
        <figure className="tile" tabIndex={0} key={item.title}>
          <Img src={item.src} alt={`${item.title} creative concept`} />
          <figcaption>
            <b>{item.title}</b>
            <span>{item.sub}</span>
          </figcaption>
        </figure>
      ))}
    </div>
  </section>
)

export default Work
