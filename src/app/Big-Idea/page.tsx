import React from 'react'
import PartnershipOpportunities from '../Home/components/PartnershipOpportunities'
import Heading from '../Podcast/components/Heading'
import RelatedPodcasts from '../Podcast/[slug]/components/RelatedPodcasts'
import Episodes from './components/Episodes'
import Topics from './components/Topics'
import OurGuests from './components/OurGuest'
import Gallery from './components/Gallery'

const page = () => {
  return (
    <>
    <Heading title="THE BIG IDEA" />
    <Episodes />
    <Topics />
    <OurGuests />
    <RelatedPodcasts />
    <Gallery />
    <PartnershipOpportunities />
    </>
  )
}

export default page