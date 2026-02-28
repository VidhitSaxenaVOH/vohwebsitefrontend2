import React from 'react'
import PageHeader from '../privacy-policy/components/PageHeader'
import ContactUsSection from '../privacy-policy/components/ContactUsSection'
import ThanksForVisiting from '../privacy-policy/components/ThanksForVisiting'
import EditorialPolicyContent from './components/EthicsContent'

const EthicsPage = () => {
  return (
    <>
    <PageHeader 
    title='Our Mission & Editorial Policy'
    subtitle='Upholding integrity, transparency, and quality in healthcare journalism'
    />
    <EditorialPolicyContent />
    <ContactUsSection />
    <ThanksForVisiting />
    </>
  )
}

export default EthicsPage