import React, { useState } from "react"
import logo from "../images/logo.png"
import { NAV } from "../data/content"

const Header = () => {
  const [open, setOpen] = useState(false)
  const close = () => setOpen(false)

  return (
    <header>
      <a className="logo" href="#top">
        <img src={logo} alt="Zenlemo logo" />
        Zenlemo
      </a>
      <button
        id="burger"
        aria-expanded={open}
        aria-controls="menu"
        onClick={() => setOpen(o => !o)}
      >
        Menu
      </button>
      <nav id="menu" className={open ? "open" : ""}>
        {NAV.map(item => (
          // Following a link closes the menu, which is only ever open on mobile.
          <a key={item.href} href={item.href} onClick={close}>
            {item.label}
          </a>
        ))}
        <a className="btn" href="#contact" onClick={close}>
          Get a free consultation
        </a>
      </nav>
    </header>
  )
}

export default Header
