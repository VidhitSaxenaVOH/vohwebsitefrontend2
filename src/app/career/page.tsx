import React from 'react'
import JoinTeam from './components/JoinTeam'
import JoinTheTeam from './components/JoinTheTeam'
import WhyVOH from './components/WhyVOH'
import WhyVOH2 from '../career/components/WhyVoh2'
import OpenPositions from './components/OpenPositions'
import JobListings from './components/JobListings'
import WhatWeBelieveIn from '../career/components/WhatWeBelive'
import WhoThrivesAtVOH from '../career/components/WhoThrivesAtVOH'

const CareerPage = () => {
  return (
    <>
    {/* <div>CareerPage</div> */}
    <JoinTheTeam />
    <WhyVOH />
    <WhatWeBelieveIn />
    <WhoThrivesAtVOH />
    <OpenPositions />
    <JobListings />
    <WhyVOH2 />
    <JoinTeam />
    </>
  )
}

export default CareerPage