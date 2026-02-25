import React from 'react'
import PartnershipOpportunities from '../home/components/PartnershipOpportunities'
import ThanksForVisiting from './components/ThanksForVisiting'
import IntroductionVideo from './components/IntroductionVideo'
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
    <IntroductionVideo />
    <ThanksForVisiting />
    <PartnershipOpportunities />    
    </>
  )
}

export default AboutUsPage