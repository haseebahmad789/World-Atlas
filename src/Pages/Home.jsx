import React from 'react'
import Hero from '../Components/Hero'
import About from './About'

const Home = ({aboutData}) => {
  return (
    <div>
        <Hero/>
        <About aboutData = {aboutData} />
    </div>
  )
}

export default Home