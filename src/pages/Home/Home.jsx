import React from 'react'
import Hero from '../../components/Hero/Hero'
import Categories from '../../components/Categories/Categories'
import Collections from '../../components/Collections/Collections'
import WhyUs from '../../components/WhyUs/WhyUs'
import RugProcess from '../../components/RugProcess/RugProcess'
import PartsOfRug from '../../components/PartsOfRug/PartsOfRug'
import QualityGrading from '../../components/QualityGrading/QualityGrading'
import Testimonials from '../../components/Testimonials/Testimonials'
import Partners from '../../components/Partners/Partners'
import CtaBanner from '../../components/CtaBanner/CtaBanner'

export default function Home() {
  return (
    <main>
      <Hero />
      <Categories />
      <Collections />
      <WhyUs />
      <RugProcess />
      <PartsOfRug />
      <QualityGrading />
      <CtaBanner />
      <Testimonials />
      <Partners />
    </main>
  )
}

