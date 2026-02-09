import React from 'react'
import {motion} from "motion/react"
import { assets, cities, homePageData } from '../assets/assets'
import { useNavigate } from "react-router-dom";
import { useState } from "react";


const Hero = () => {
  const navigate = useNavigate();

const [location, setLocation] = useState("");
const [checkIn, setCheckIn] = useState("");
const [checkOut, setCheckOut] = useState("");
const [persons, setPersons] = useState(1);

  return (
  <><div>
    <main className='relative z-10 flex flex-col md:flex-row items-center max-md:text-center justify-between mt-16 pb-16 px-6 sm:px-10 md:px-24 max-w-7xl mx-auto w-full'>
      
      
      {/* first div */}
      <motion.div 
      initial={{opacity:0}}
      animate={{opacity:1}}
      transition={{duration:2}}
      className='flex flex-col items-center md:items-start'>
       <motion.h1
  initial={{ opacity: 0, y: 40 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{
    duration: 1.2,
    ease: "easeOut",
    repeat: Infinity,
    repeatType: "loop",
    repeatDelay: 1,
  }}
  className="text-white font-bold text-3xl sm:text-4xl md:text-5xl max-w-2xl leading-tight"
>
  A pause you truly deserve.
</motion.h1>


      <p className=' mt-4 max-w-md text-sm sm:text-base  text-paragraph leading-relax'> 
        Your cozy getaway awaits at our charming bed and breakfast, 
        where comfort meets memorable experiences.</p>
     <div className='flex flex-col md:flex-row items-center mt-8 gap-3'>
     <motion.button
  whileHover={{ scale: 1.2 }}
  onClick={() => {
    document.getElementById("most-picked")?.scrollIntoView({
      behavior: "smooth",
    });
  }}
  className='bg-teal-700 text-white rounded-md px-6 py-2.5 text-sm font-medium flex items-center cursor-pointer'
>
  Show More
</motion.button>

     </div>
      
      {/*   Second div */}
      <div className='flex flex-wrap items-center gap-16 mt-8'> 
{
  homePageData.map((item,index)=>(
    <motion.div key={index}  className='flex items-center flex-col'>
    
    <img src={item.icon} alt="" className='w-6 h-6'/>
    <div className='flex items-center gap-1 mt-4'>
      <p className='text-paragraph'>{item.value}</p>
      <p className='text-paragraph'>{item.title}</p>
    </div>
    
    
    </motion.div>
  ))
}



      
        
      <form
  onSubmit={(e) => {
    e.preventDefault();

    navigate(
      `/hotels?location=${location}&checkIn=${checkIn}&checkOut=${checkOut}&persons=${persons}`
    );
  }}
  className='absolute 
  -bottom-20 
  left-1/2 
  -translate-x-1/2
  max-w-4xl w-full 
  bg-[#EAF1FF]/80
  text-gray-800
  rounded-2xl 
  px-6 py-4
  flex flex-col md:flex-row
  gap-4'
>


            <div>
                <div className='flex items-center gap-2'>
                    <img src={assets.calendar_icon} alt='' className='w-4 h-4'/>
                    <label htmlFor="destinationInput">Select Location</label>
                </div>
                <input list='destinations' id="destinationInput" type="text"
                 className=" rounded border border-gray-200 px-3 py-1.5 mt-1.5 text-sm outline-none" 
                 value={location}
                  onChange={(e) => setLocation(e.target.value)}
                 placeholder="Type here" required />
            
            <datalist id='destinations'>
{cities.map((city,index)=>(
  <option key={index} value={city}/>
))}
            </datalist>
            
            
            </div>

            <div>
                <div className='flex items-center gap-2'>
                    <img src={assets.calendar_icon} alt='' className='w-4 h-4'/>
                    <label htmlFor="checkIn">Check in</label>
                </div>
                <input id="checkIn" 
                type="date"
                value={checkIn}
  onChange={(e) => setCheckIn(e.target.value)}
                 className=" rounded border border-gray-200 px-3 py-1.5 mt-1.5 text-sm outline-none" />
            </div>

            <div>
                <div className='flex items-center gap-2'>
                    <img src={assets.calendar_icon} alt='' className='w-4 h-4'/>
                    <label htmlFor="checkOut">Check out</label>
                </div>
                <input id="checkOut" type="date"
                value={checkOut}
  onChange={(e) => setCheckOut(e.target.value)}
                className=" rounded border border-gray-200 px-3 py-1.5 mt-1.5 text-sm outline-none" />
            </div>

            <div className='flex md:flex-col max-md:gap-2 max-md:items-center'>
                <label htmlFor="guests"> Persons</label>
                <input min={1} max={4} id="guests"
                 type="number"
                 value={persons}
  onChange={(e) => setPersons(e.target.value)}
                 className=" rounded border border-gray-200 px-3 py-1.5 mt-1.5 text-sm outline-none  max-w-16" placeholder="0" />
            </div>

            <button type="submit"
            className='flex items-center justify-center gap-1 mt-2 rounded-md bg-black py-3 px-4 bg-teal-700 text-white my-auto cursor-pointer max-md:w-full max-md:py-1' >
                
                <span>Check  availaibility</span>
            </button>
        </form>
        </div>
       </motion.div>

   
    </main>




    
    </div>
    </>
  )
}

export default Hero
