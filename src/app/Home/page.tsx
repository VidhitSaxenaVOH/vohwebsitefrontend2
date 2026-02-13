import React from 'react'
import Events from './components/Events';
import Podcast from './components/Podcast';
import Exclusives from './components/VohExclusives';
import Insights from './components/Insights';
import Vohtv from './components/Vohtv';
import WebStories from './components/WebStories';
import TrustedLeaders from './components/TrustedLeaders';
import LeadersVoices from './components/LeadersVoices';
import NewsTicker from './components/NewsTicker';
import NewsGridSection from './components/NewsGridSection';
import WhyChooseUs from './components/WhyChooseUs';
import SubmitStory from './components/SubmitStory';
import PartnershipOpportunities from './components/PartnershipOpportunities';

const page = () => {
  return (
    <>
    <NewsTicker />
    <NewsGridSection sectionId={5} />
    <Events/>
    <WhyChooseUs />
    <WebStories />
    <Exclusives />
    <Podcast />
    <SubmitStory />
    <LeadersVoices />
    <Insights />
    {/* <Vohtv /> */}
    <TrustedLeaders />
    <Vohtv />
    <PartnershipOpportunities />
    </>
  )
}

export default page