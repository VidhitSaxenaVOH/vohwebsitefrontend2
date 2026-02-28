import React from 'react'
import PageHeader from '../privacy-policy/components/PageHeader'
import ContactUsSection from '../privacy-policy/components/ContactUsSection'
import ThanksForVisiting from '../privacy-policy/components/ThanksForVisiting'
import RefundPolicyContent from './components/RefundPolicyContent'

const RefundPolicyPage = () => {
  return (
    <>
    <PageHeader 
    title='Refund & Cancellation Policy'
    subtitle='Effective as of 2025'
    />
    <RefundPolicyContent />
    <ContactUsSection />
    <ThanksForVisiting />
    </>
  )
}

export default RefundPolicyPage