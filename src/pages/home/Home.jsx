import React from 'react'
import Hero from './heropage/Hero';
import About from './about/About';
import Whychoose from './whychoose/Whychoose';

const Home = () => {
  return (
    <div className='homepage'>
        <Hero />
        <About />
        <Whychoose />
    </div>
  )
}

export default Home