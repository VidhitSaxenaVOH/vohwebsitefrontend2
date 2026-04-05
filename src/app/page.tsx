export const revalidate = 60; // ISR: revalidate home page every 60 seconds

import Heading from "./components/heading";
import Events from "./home/components/Events";
import Exclusives from "./home/components/VohExclusives";
import NewsGridSection from "./home/components/NewsGridSection";
import NewsTicker from "./home/components/NewsTicker";
import WhyChooseUs from "./home/components/WhyChooseUs";
import Podcast from "./home/components/Podcast";
import SubmitStory from "./home/components/SubmitStory";
import LeadersVoices from "./home/components/LeadersVoices";
import TrustedLeaders from "./home/components/TrustedLeaders";
import Vohtv from "./home/components/Vohtv";
import PartnershipOpportunities from "./home/components/PartnershipOpportunities";
import WebStories from "./home/components/WebStories";
import NewsletterSubscription from "./news/components/NewsletterSubscription";

export default function Home() {
  return (
    <>
    {/* <h1>Test voice of healthcare</h1> */}
    <NewsTicker/>
    <NewsletterSubscription />
    <NewsGridSection sectionId={2}/>
    <Events/>
    <WhyChooseUs/>
    <WebStories />
    <Exclusives/>
    <Podcast />
    <SubmitStory />
    <LeadersVoices />
    {/* <Insights /> */}
    <TrustedLeaders />
    <Vohtv />
    <PartnershipOpportunities />
    {/* <Heading/> */}
    </>
  );
}
