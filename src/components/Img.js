import React from "react"

/**
 * Remote image that degrades to a flat coloured block if it fails to load,
 * so the layout never collapses when a photo host is unreachable.
 */
const Img = ({ src, alt, eager = false, ...rest }) => (
  <img
    src={src}
    alt={alt}
    loading={eager ? "eager" : "lazy"}
    onError={e => e.currentTarget.classList.add("x")}
    {...rest}
  />
)

export default Img
