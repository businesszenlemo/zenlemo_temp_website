import React from "react"
import { PACKAGES } from "../data/content"
import { useServiceSelection } from "../context/ServiceSelection"

const Packages = () => {
  const { select } = useServiceSelection()

  return (
    <section id="packages">
      <h2>Choose where you want to start</h2>
      <div className="packs">
        {PACKAGES.map(pack => (
          <div className={`pack${pack.best ? " best" : ""}`} key={pack.name}>
            {pack.badge && <small>{pack.badge}</small>}
            <h3>{pack.name}</h3>
            <p>{pack.tagline}</p>
            <strong className="price">{pack.price}</strong>
            <ul>
              {pack.items.map(item => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <p className="note">{pack.note}</p>
            <a className="btn" href="#contact" onClick={() => select(pack.name)}>
              Choose {pack.name}
            </a>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Packages
