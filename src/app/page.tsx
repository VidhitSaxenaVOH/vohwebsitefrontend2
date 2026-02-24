import Heading from "./components/heading";
import Events from "./Home/components/Events";
import Exclusives from "./Home/components/VohExclusives";
import NewsGridSection from "./Home/components/NewsGridSection";
import NewsTicker from "./Home/components/NewsTicker";
import WhyChooseUs from "./Home/components/WhyChooseUs";
import Podcast from "./Home/components/Podcast";
import SubmitStory from "./Home/components/SubmitStory";
import LeadersVoices from "./Home/components/LeadersVoices";
import TrustedLeaders from "./Home/components/TrustedLeaders";
import Vohtv from "./Home/components/Vohtv";
import PartnershipOpportunities from "./Home/components/PartnershipOpportunities";
import WebStories from "./Home/components/WebStories";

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
    {/* <Insights /> */}
    <TrustedLeaders />
    <Vohtv />
    <PartnershipOpportunities />
    {/* <Heading/> */}
    </>
  );
}
