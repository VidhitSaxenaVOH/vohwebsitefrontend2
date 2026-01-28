import React from 'react'
import JoinTeam from './components/JoinTeam'
import JoinTheTeam from './components/JoinTheTeam'
import WhyVOH from './components/WhyVOH'
import OpenPositions from './components/OpenPositions'
import JobListings from './components/JobListings'

const CareerPage = () => {
  return (
    <>
    {/* <div>CareerPage</div> */}
    <JoinTheTeam />
    <WhyVOH />
    <OpenPositions />
    <JobListings />
    <JoinTeam />
    </>
  )
}

export default CareerPage