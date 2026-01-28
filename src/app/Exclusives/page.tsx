import React from 'react'
import WhyChooseUs from '../Home/components/WhyChooseUs'
import Heading from '../Podcast/components/Heading'
import Exclusives from './components/Exclusive'
import BrandInFocus from './components/BrandInFocus'
import IdeaLeader from './components/IdeaLeader'
import Editorials from './components/Editorials'
import Listicles from './components/Listicles'

const ExclusivePage = () => {
  return (
    <>
    <Heading title='EXCLUSIVES' />
    <Exclusives />
    <Listicles />
    <BrandInFocus />
    <IdeaLeader />
    <Editorials />
    <WhyChooseUs />
    </>
  )
}

export default ExclusivePage