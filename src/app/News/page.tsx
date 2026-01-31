// import React from 'react'
// import WhyChooseUs from '../Home/components/WhyChooseUs'
// import NewsTicker from '../Home/components/NewsTicker'
// import NewsletterSubscription from './components/NewsletterSubscription'
// import LatestNews from './components/LatestNews'
// import Heading from './components/Heading'
// import PharmaNewsSection from './components/PharmaNewsSection'
// import HealthTechNewsSection from './components/HealthTechNewsSection'
// import HospitalNewsSection from './components/HospitalsNewsSection'
// import DiagnosticsNewsSection from './components/DiagnosticsNewsSection'
// import MedicalDevicesNewsSection from './components/MedicalDevicesNewsSection'
// import PolicyAndPublicNewsSection from './components/PolicyAndPublicNewsSection'
// import FinanceNewsSection from './components/FinanceNewsSection'
// import PrecisionNewsSection from './components/PrecisionNewsSection'
// import GlobalNewsSection from './components/GlobalNewsSection'
// import OverlaySection from './components/OverlaySection'

// const NewsPage = () => {
//   return (
//     <>
//     <NewsTicker />
//     <NewsletterSubscription />
//     <Heading />
//     <LatestNews />
//     {/* <div>NewsPage</div> */}
//     <PharmaNewsSection />
//     {/* <HealthTechNewsSection />
//     <HospitalNewsSection />
//     <DiagnosticsNewsSection />
//     <MedicalDevicesNewsSection />
//     <PolicyAndPublicNewsSection />
//     <FinanceNewsSection />
//     <PrecisionNewsSection />
//     <GlobalNewsSection /> */}
//     {/* <Test /> */}
//     <OverlaySection />
//     <WhyChooseUs />
//     </>
//   )
// }

// export default NewsPage


import React from "react";
import NewsSection from "./components/NewsSection";
import { newsData } from "./data/newsData";
import NewsTicker from "../home/components/NewsTicker";
import NewsletterSubscription from "./components/NewsletterSubscription";
import Heading from "./components/Heading";
import LatestNews from "./components/LatestNews";
import WhyChooseUs from "../home/components/WhyChooseUs";
import OverlaySection from "./components/OverlaySection";

const NewsPage = () => {
  return (
    <>
      <NewsTicker />
      <NewsletterSubscription />
      <Heading />
      <LatestNews />
      {/* Example Rendering All Sections */}
      <NewsSection
        title="PHARMA"
        categorySlug="pharma"
        newsItems={newsData.pharma}
      />

      <NewsSection
        title="HEALTHTECH"
        categorySlug="healthtech"
        newsItems={newsData.healthtech}
      />
      <NewsSection
        title="HOSPITALS & PROVIDERS"
        categorySlug="hospitals"
        newsItems={newsData.hospitals}
      />

      <NewsSection
        title="DIAGNOSTICS"
        categorySlug="diagnostics"
        newsItems={newsData.hospitals}
      />

      <NewsSection
        title="MEDICAL DEVICES"
        categorySlug="medicaldevices"
        newsItems={newsData.medicaldevices}
      />

      <NewsSection
        title="POLICY & PUBLIC HEALTH"
        categorySlug="policymedicalpublichealth"
        newsItems={newsData.policymedicalpublichealth}
      />

      <NewsSection
        title="FINANCE"
        categorySlug="finance"
        newsItems={newsData.finance}
      />

      <NewsSection
        title="PRECISION MEDICINE"
        categorySlug="precisionmedicine"
        newsItems={newsData.precisionmedicine}
      />

      <NewsSection
        title="GLOBAL"
        categorySlug="global"
        newsItems={newsData.global}
      />


      {/* Add more sections the same way */}
      {/* <OverlaySection /> */}
      <WhyChooseUs />
    </>
  );
};

export default NewsPage;
