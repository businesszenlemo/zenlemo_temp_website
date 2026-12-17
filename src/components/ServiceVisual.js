import React from "react"
import Img from "./Img"
import Post from "./Post"
import DeviceScreen from "./DeviceScreen"

/** Renders the artwork beside a service: a device set, a tile grid or a photo. */
const ServiceVisual = ({ visual }) => {
  if (visual.kind === "devices") {
    return (
      <div className="visual">
        <div className="devices">
          {visual.devices.map(device => (
            <DeviceScreen key={device.brand} {...device} />
          ))}
        </div>
      </div>
    )
  }

  if (visual.kind === "grid") {
    return (
      <div className="visual">
        <div className="grid3">
          {visual.cells.map((cell, i) =>
            cell.type === "image" ? (
              <Img key={i} src={cell.src} alt={cell.alt} />
            ) : (
              <Post key={i} tone={cell.tone} title={cell.title} sub={cell.sub} />
            )
          )}
        </div>
      </div>
    )
  }

  return (
    <div className="visual">
      <figure>
        <Img src={visual.src} alt={visual.alt} />
        <figcaption>{visual.caption}</figcaption>
      </figure>
    </div>
  )
}

export default ServiceVisual
