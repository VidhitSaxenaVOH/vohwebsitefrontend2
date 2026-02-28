import React from 'react'
import PageHeader from '../privacy-policy/components/PageHeader'
import ContactUsSection from '../privacy-policy/components/ContactUsSection'
import ThanksForVisiting from '../privacy-policy/components/ThanksForVisiting'
import AIEditorialPolicyContent from './components/AIEditorialPolicyContent'

const AiEditorialPloicyPage = () => {
  return (
    <>
    <PageHeader 
    title='AI Editorial Policy'
    subtitle='Transparency in our use of AI-assisted tools'
    />
    <AIEditorialPolicyContent />
    <ContactUsSection />
    <ThanksForVisiting />
    </>
  )
}

export default AiEditorialPloicyPage