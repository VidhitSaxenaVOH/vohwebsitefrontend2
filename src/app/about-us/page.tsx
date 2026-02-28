import PartnershipOpportunities from '../home/components/PartnershipOpportunities'
import ThanksForVisiting from './components/ThanksForVisiting'
import OurValues from './components/OurValues'
import OurMission from './components/OurMission'
import WhatWeDo from './components/WhatWeDo'
import AboutUsHeading from './components/AboutUsHeading'
import AboutUs from './components/AboutUs'

const AboutUsPage = () => {
  return (
    <>
      <AboutUsHeading />
      <AboutUs />
      <OurMission />
      <WhatWeDo />
      <OurValues />
      <ThanksForVisiting />
      <PartnershipOpportunities />
    </>
  )
}

export default AboutUsPage
