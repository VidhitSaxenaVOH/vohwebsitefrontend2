import React from 'react'
import PageHeader from './components/PageHeader'
import PrivacyPolicyContent from './components/PrivacyPolicyContent'
import ContactUsSection from './components/ContactUsSection'
import ThanksForVisiting from './components/ThanksForVisiting'

const PrivacypolicyPage = () => {
  return (
    <>
        <PageHeader 
    title="Privacy Policy" 
    subtitle="Effective as of 2025" 
/>
    <PrivacyPolicyContent />
    <ContactUsSection />
    <ThanksForVisiting />
    </>
  )
}

export default PrivacypolicyPage