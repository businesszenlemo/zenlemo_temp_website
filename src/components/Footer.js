import React from "react"
import logo from "../images/logo.png"
import { NAV } from "../data/content"

const Footer = () => (
  <footer>
    <div>
      <a className="logo" href="#top">
        <img src={logo} alt="Zenlemo logo" />
        Zenlemo
      </a>
      <p>Your Business. Better Online.</p>
    </div>
    <nav className="btns">
      {NAV.map(item => (
        <a key={item.href} href={item.href}>
          {item.label}
        </a>
      ))}
      <a href="#contact">Contact</a>
    </nav>
    <p>&copy; {new Date().getFullYear()} Zenlemo</p>
  </footer>
)

export default Footer
