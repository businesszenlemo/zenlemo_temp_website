import React from "react"

/**
 * A mock social post tile. `tone` picks the palette: t (teal), p (peach),
 * y (yellow), k (ink); add "tall" for the 3:5 poster shape.
 */
const Post = ({ tone = "t", title, sub, className = "" }) => (
  <div className={`post ${tone} ${className}`.trim()}>
    <b>{title}</b>
    <span>{sub}</span>
  </div>
)

export default Post
