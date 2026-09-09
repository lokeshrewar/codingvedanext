import React from 'react'
import Link from 'next/link'
import SectionOne from './SectionOne'
import SectionTwo from './SectionTwo'
import SectionThree from './SectionThree'
import SectionFour from './SectionFour'
 
const Home = () => {
  return (
    <>
      <SectionOne /><br/>

      <Link href="/Course">
        <img src="/images/course_banner.png" alt="Course" className='course_img' />
      </Link>

      <Link href="/Course">
        <img src="/images/course_banner_mobile_view.png" alt="Course" className='course_img_banner' />
      </Link>
      <SectionTwo/>
      <SectionThree/>
      <SectionFour/>
    </>
  )
}

export default Home