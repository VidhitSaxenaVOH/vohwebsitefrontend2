import React from 'react'
import PageHeader from '../privacy-policy/components/PageHeader'
import ContactUsSection from '../privacy-policy/components/ContactUsSection'
import ThanksForVisiting from '../privacy-policy/components/ThanksForVisiting'
import TermsAndConditionsContent from './components/TermsAndConditionsContent'

const TermsAndConditionPage = () => {
  return (
    <>
    <PageHeader 
    title='Terms & Conditions'
    subtitle='Effective as of 2025'
    />
    <TermsAndConditionsContent />
    <ContactUsSection />
    <ThanksForVisiting />
    </>
  )
}

export default TermsAndConditionPage