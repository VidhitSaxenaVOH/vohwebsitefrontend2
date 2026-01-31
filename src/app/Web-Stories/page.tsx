import React from 'react'
import WhyChooseUs from '../home/components/WhyChooseUs'
import Heading from '../podcast/components/Heading'
import Stories from './components/Stories'

const WebStoriesPage = () => {
  return (
    <>
    {/* <div>WebStoriesPage</div> */}
    <Heading title='WEB STORIES'/>
    <Stories />
    <WhyChooseUs />
    </>
  )
}

export default WebStoriesPage