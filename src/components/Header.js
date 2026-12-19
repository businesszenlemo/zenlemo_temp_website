import React from "react"

const LINKS = [
  { href: "/", label: "Home" },
  { href: "/services/", label: "Services" },
  { href: "/pricing/", label: "Pricing" },
  { href: "/blog/", label: "Blog" },
]

const EMAIL = "business.zenlemo@gmail.com"

/**
 * Markup mirrors the reference exactly, ids included: useZenMotion attaches
 * the menu toggle and scroll behaviour to #menuBtn and #mobileMenu.
 */
const Header = ({ currentPath = "/" }) => {
  const isActive = href =>
    href === "/" ? currentPath === "/" : currentPath.startsWith(href)

  return (
    <header className="nav">
      <div className="wrap nav-in">
        <a className="brand" href="/" aria-label="ZenLemo home">
          <img
            width="160"
            height="160"
            decoding="async"
            src="/images/img10.webp"
            alt="ZenLemo logo"
          />
          <span className="brand-name">Zenlemo</span>
        </a>

        <nav className="nav-links" aria-label="Main navigation">
          {LINKS.map(l => (
            <a key={l.href} href={l.href} className={isActive(l.href) ? "active" : undefined}>
              {l.label}
            </a>
          ))}
          <a className="nav-email" href={`mailto:${EMAIL}`}>
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <rect x="3" y="5" width="18" height="14" rx="2" />
              <path d="m3 7 9 6 9-6" />
            </svg>
            {EMAIL}
          </a>
          <a className="btn btn-dark nav-cta" href="/contact/">
            Book a Free Audit
          </a>
        </nav>

        <button className="menu-btn" id="menuBtn" aria-label="Open menu" aria-expanded="false">
          ☰
        </button>
      </div>

      <div className="wrap mobile-menu" id="mobileMenu">
        {LINKS.map(l => (
          <a key={l.href} href={l.href}>
            {l.label}
          </a>
        ))}
        <a href={`mailto:${EMAIL}`} style={{ color: "var(--teal-deep)" }}>
          ✉&nbsp; {EMAIL}
        </a>
        <a href="/contact/">Book a Free Audit</a>
      </div>
    </header>
  )
}

export default Header
