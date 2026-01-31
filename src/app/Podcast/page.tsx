import React from 'react'
import PartnershipOpportunities from '../home/components/PartnershipOpportunities'
import Heading from './components/Heading'
import Podcast from './components/Podcast'
import BigIdea from './components/BigIdea'
import BoldVoices from './components/BoldVoices'
import Spotify from './components/Spotify'

const PodcastPage = () => {
  return (
    <>
    <Heading title="PODCASTS" />
    <Podcast />
    <BigIdea />
    <BoldVoices />
    <Spotify />
     <PartnershipOpportunities />   
    </>
  )
}

export default PodcastPage