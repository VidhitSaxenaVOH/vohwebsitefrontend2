import WhyChooseUs from '@/app/home/components/WhyChooseUs'
import React from 'react'
import Listicles from './components/Listicles'

export const dynamic = 'force-dynamic';

const ListiclePage = () => {
  return (
    <>
    <Listicles />
    <WhyChooseUs />
    </>
  )
}

export default ListiclePage