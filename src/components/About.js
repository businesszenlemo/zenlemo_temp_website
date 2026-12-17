import React from "react"
import Img from "./Img"
import { ABOUT } from "../data/content"

const About = () => (
  <section id="about" className="split">
    <div>
      <h2>{ABOUT.heading}</h2>
      <p>{ABOUT.body}</p>
      <div className="btns">
        <a className="btn" href="#contact">
          {ABOUT.cta}
        </a>
      </div>
    </div>
    <Img src={ABOUT.image} alt={ABOUT.alt} />
  </section>
)

export default About
