import WhyChooseUs from '@/app/home/components/WhyChooseUs'
import React from 'react'
import KnowledgeHub from './components/KnowledgeHub'

export const revalidate = 60;

const KnowledgeHubPage = () => {
  return (
    <>
    <KnowledgeHub />
    <WhyChooseUs />
    </>
  )
}

export default KnowledgeHubPage;