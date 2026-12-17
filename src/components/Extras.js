import React from "react"
import { EXTRAS } from "../data/content"
import { useServiceSelection } from "../context/ServiceSelection"

const Extras = () => {
  const { select } = useServiceSelection()

  return (
    <section id="extras">
      <h2>Need just one thing?</h2>
      <div className="extras">
        {EXTRAS.map(extra => (
          <a key={extra} href="#contact" onClick={() => select(extra)}>
            {extra}
          </a>
        ))}
      </div>
    </section>
  )
}

export default Extras
