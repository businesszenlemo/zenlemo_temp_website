import React from "react"
import Img from "./Img"
import Post from "./Post"
import DeviceScreen from "./DeviceScreen"
import { HERO, IMG } from "../data/content"

const Hero = () => (
  <section className="hero">
    <div>
      <h1>{HERO.title}</h1>
      <p className="lead">{HERO.lead}</p>
      <div className="btns">
        <a className="btn" href="#packages">
          Explore Our Packages
        </a>
        <a className="btn alt" href="#contact">
          {"Let's Grow Together"}
        </a>
      </div>
      <ul className="offer">
        {HERO.offers.map(offer => (
          <li key={offer}>{offer}</li>
        ))}
      </ul>
    </div>

    <div className="stage">
      <div className="owner">
        <Img src={IMG.owner(800)} alt="Small business owner serving a customer" eager />
      </div>
      <Post tone="p" title="Now taking orders" sub="Sample social post" />
      <DeviceScreen
        type="laptop"
        brand="Your Cafe"
        caption="Fresh food, warm welcome"
        image={IMG.cafe(700)}
        alt="Your Cafe website concept"
      />
      <DeviceScreen
        type="phone"
        brand="yourbrand"
        caption={"Today’s special"}
        image={IMG.food(700)}
        alt="yourbrand website concept"
      />
      <span className="tag">&#8599; Get discovered online</span>
    </div>
  </section>
)

export default Hero
