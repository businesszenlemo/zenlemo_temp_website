import React from "react"

const EMAIL = "business.zenlemo@gmail.com"

const SERVICES = [
  { href: "/website-design/", label: "Website Design" },
  { href: "/social-media-marketing/", label: "Social Media Marketing" },
  { href: "/meta-ads-management/", label: "Meta Ads Management" },
  { href: "/google-ads-management/", label: "Google Ads Management" },
  { href: "/local-seo/", label: "Local SEO & Google Profile" },
  { href: "/services/", label: "AI Video Ads" },
]

// The reference routed #/process, #/industries and #/faq to anchors on other
// pages; those are real anchors here.
const COMPANY = [
  { href: "/", label: "Home" },
  { href: "/#process", label: "How We Work" },
  { href: "/#industries", label: "Industries" },
  { href: "/pricing/", label: "Pricing" },
  { href: "/pricing/#faq", label: "FAQ" },
  { href: "/blog/", label: "Blog" },
  { href: "/contact/", label: "Book a Free Audit" },
]

const Footer = () => (
  <footer>
    <div className="wrap">
      <div className="foot-finale reveal">
        <div className="foot-z" aria-hidden="true">
          <i className="zt" />
          <i className="zm" />
          <i className="zb" />
        </div>
        <a className="foot-giant" href="/contact/" aria-label="ZenLemo — book a free audit">
          {["Z", "E", "N", "L", "E", "M", "O"].map((c, i) => (
            <span className="fl" key={i}>
              {c}
            </span>
          ))}
        </a>
        <p className="foot-cta-line">
          Your marketing team, professionally managed.{" "}
          <a href="/contact/">Book a free audit →</a>
        </p>
      </div>

      <div className="foot-grid">
        <div>
          <a className="brand" href="/" style={{ marginBottom: "16px" }}>
            <img
              width="160"
              height="160"
              decoding="async"
              src="/images/img10.webp"
              alt="ZenLemo logo"
            />
            <span className="brand-name">Zenlemo</span>
          </a>
          <p style={{ maxWidth: "300px" }}>
            A digital marketing studio helping small and growing Indian businesses get found,
            followed and chosen — at published, honest prices.
          </p>
        </div>
        <div>
          <h4>Services</h4>
          <ul>
            {SERVICES.map(s => (
              <li key={s.label}>
                <a href={s.href}>{s.label}</a>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h4>Company</h4>
          <ul>
            {COMPANY.map(c => (
              <li key={c.label}>
                <a href={c.href}>{c.label}</a>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h4>Contact</h4>
          <ul>
            <li>
              <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
            </li>
            <li>India and Globally</li>
            <li>Serving businesses across India and worldwide</li>
          </ul>
        </div>
      </div>

      <div className="foot-bottom">
        <span>© {new Date().getFullYear()} ZenLemo. All rights reserved.</span>
        <span>Websites · Social Media · Ads — professionally managed.</span>
      </div>
    </div>
  </footer>
)

export default Footer
