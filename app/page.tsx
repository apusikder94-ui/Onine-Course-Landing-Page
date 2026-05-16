import Benefits from '@/components/Benefits'
import Course from '@/components/Course'
import Expertise from '@/components/Expertise'
import FavoriteClass from '@/components/FavoriteClass'
import Footer from '@/components/Footer'
import Hero from '@/components/Hero'
import Stats from '@/components/Stats'
import Testimonials from '@/components/Testimonials'
import { Button } from '@/components/ui/button'
import React from 'react'

const page = () => {
  return (
    <div>
      <Hero/>
      <Stats/>
      <Course/>
      <FavoriteClass/>
      <Expertise/>
      <Benefits/>
      <Testimonials/>
      <Footer/>
    </div>
  )
}

export default page