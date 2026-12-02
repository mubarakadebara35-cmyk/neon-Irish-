import React from 'react'
import PageBanner from '../components/PageBanner'
import WhoWeAre from '../components/about/WhoWeAre'
import OurStory from '../components/about/OurStory'
import OurMissionVision from '../components/about/OurMissionVision'
import WhyChooseUs from '../components/about/WhyChooseUs'

const AboutUs = () => {
  return (


  <div>
    <PageBanner
    title="About Us"
    subtitle="Experience movies on the biggest screen"
    backgroundImage=""
    />
    
    <WhoWeAre/>
    <OurStory />
    <OurMissionVision />
    <WhyChooseUs />
  
    
  </div>
  )
}

export default AboutUs
