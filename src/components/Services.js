import React from "react"
import ServiceVisual from "./ServiceVisual"
import { SERVICES } from "../data/content"

const Services = () => (
  <section id="services">
    <h2>One business. One digital partner. Everything you need to grow online.</h2>

    {SERVICES.map(service => (
      <article className="svc" id={service.id} key={service.id}>
        <div>
          <h3>{service.title}</h3>
          <p className="quote">{service.quote}</p>
          <ul>
            {service.items.map(item => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <a className="btn" href="#contact">
            {service.cta}
          </a>
        </div>
        <ServiceVisual visual={service.visual} />
      </article>
    ))}

    <div className="btns">
      <a className="btn" href="#packages">
        Find your perfect package
      </a>
    </div>
  </section>
)

export default Services
