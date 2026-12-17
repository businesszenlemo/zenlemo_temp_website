import React, { useState } from "react"
import logo from "../images/logo.png"
import { NAV } from "../data/content"

const Header = () => {
  const [open, setOpen] = useState(false)

  // Close the mobile menu once a link inside it is followed.
  const handleNavClick = e => {
    if (e.target.tagName === "A") setOpen(false)
  }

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
      <nav id="menu" className={open ? "open" : ""} onClick={handleNavClick}>
        {NAV.map(item => (
          <a key={item.href} href={item.href}>
            {item.label}
          </a>
        ))}
        <a className="btn" href="#contact">
          Get a free consultation
        </a>
      </nav>
    </header>
  )
}

export default Header
