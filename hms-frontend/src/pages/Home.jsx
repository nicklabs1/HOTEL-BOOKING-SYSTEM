import React from 'react'
import Hero from '../components/Hero'
import { motion } from "motion/react" // correct import
import { assets } from '../assets/assets'
import MostPicked from '../components/MostPicked'
import PopularRooms from '../components/PopularRooms'
import Testimonials from '../components/Testimonials'
import NewsLetter from '../components/NewsLetter'

const Home = () => {
  return (
    <>
    <div className='relative w-full overflow-hidden min-h-screen pt-16 pb-32'> {/* parent relative + full screen height */}

      {/* Background Image */}
      <motion.img
        src={assets.rooom}
        alt=""
        className='absolute inset-0 w-full brightness-40 h-full object-cover object-center'
        animate={{ scale: [1, 1.08, 1] }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Optional dark overlay for text readability */}
      <div className='absolute inset-0 bg-black/30 -z-10'></div>

      {/* Hero content */}
      <Hero />
      
    </div>
    <MostPicked/>
    <PopularRooms/>
    <Testimonials/>
    <NewsLetter/>
    </>
  )
}

export default Home
