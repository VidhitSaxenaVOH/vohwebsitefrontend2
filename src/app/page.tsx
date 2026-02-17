import Heading from "./components/heading";
import Events from "./Home/components/Events";
import Exclusives from "./Home/components/VohExclusives";
import NewsGridSection from "./home/components/NewsGridSection";
import NewsTicker from "./home/components/NewsTicker";
import WhyChooseUs from "./home/components/WhyChooseUs";
import Podcast from "./home/components/Podcast"
import SubmitStory from "./home/components/SubmitStory";
import LeadersVoices from "./home/components/LeadersVoices";
import Insights from "./home/components/Insights";
import TrustedLeaders from "./home/components/TrustedLeaders";
import Vohtv from "./home/components/Vohtv";
import PartnershipOpportunities from "./home/components/PartnershipOpportunities";
import WebStories from "./home/components/WebStories";

export default function Home() {
  return (
    <>
    {/* <h1>Test voice of healthcare</h1> */}
    <NewsTicker/>
    <NewsGridSection sectionId={5}/>
    <Events/>
    <WhyChooseUs/>
    <WebStories />
    <Exclusives/>
    <Podcast />
    <SubmitStory />
    <LeadersVoices />
    <Insights />
    <TrustedLeaders />
    <Vohtv />
    <PartnershipOpportunities />
    {/* <Heading/> */}
    </>
  );
}
