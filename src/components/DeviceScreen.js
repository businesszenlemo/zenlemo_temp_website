import React from "react"
import Img from "./Img"

/**
 * A website mock-up inside a device frame.
 * `type` is laptop, tablet or phone; the frame styling comes from global.css.
 */
const DeviceScreen = ({ type = "laptop", brand, caption, image, alt, className = "" }) => (
  <div className={`${type} ${className}`.trim()}>
    <div className="screen">
      <nav>
        <b>{brand}</b>
        <i />
      </nav>
      <Img src={image} alt={alt} />
      <h4>{caption}</h4>
      <em>Enquire now</em>
    </div>
  </div>
)

export default DeviceScreen
