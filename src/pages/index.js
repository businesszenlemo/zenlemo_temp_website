import React from "react"
import Layout from "../components/Layout"
import Seo from "../components/Seo"
import Hero from "../components/Hero"
import Strip from "../components/Strip"
import About from "../components/About"
import Services from "../components/Services"
import Work from "../components/Work"
import Audiences from "../components/Audiences"
import Packages from "../components/Packages"
import Extras from "../components/Extras"
import Why from "../components/Why"
import Process from "../components/Process"
import CallToAction from "../components/CallToAction"
import Faq from "../components/Faq"
import ContactForm from "../components/ContactForm"

const IndexPage = () => (
  <Layout>
    <Hero />
    <Strip />
    <About />
    <Services />
    <Work />
    <Audiences />
    <Packages />
    <Extras />
    <Why />
    <Process />
    <CallToAction />
    <Faq />
    <ContactForm />
  </Layout>
)

export default IndexPage

export const Head = () => <Seo />
