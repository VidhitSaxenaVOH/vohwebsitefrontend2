import React from 'react'
import PartnershipOpportunities from '../home/components/PartnershipOpportunities'
import Tv from './components/Tv'
import DailyBroadcast from './components/DailyBroadcast'
import ExpertSpeakers from './components/ExpertSpeakers'

const page = () => {
  return (
    <>
    <Tv />
    <DailyBroadcast />
    <ExpertSpeakers />
    <PartnershipOpportunities />
    </>
  )
}

export default page