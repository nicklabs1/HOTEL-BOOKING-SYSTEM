import React ,{useContext}from 'react'
import { AppContext } from '../context/AppContext'
import { motion} from 'motion/react';

const MostPicked = () => {
    const {hotelData} =useContext(AppContext);
  return (
    <div id="most-picked" >
      <h1 className='text-heading text-3xl pt-16 font-semibold text-center mx-auto'>Most Picked Hotels</h1>
      <p className='text-paragraph text-sm mx-auto text-center max-w-lg'>Explore our top rated rooms loved by guests for comfort and location.</p>
    <div className='flex flex-wrap items-center justify-center mt-12 gap-4 max-w-5xl mx-auto'>
        {
            hotelData.map((item,index)=>(
                <motion.div
                key={index} 
                className='relative group rounded-lg overflow:hidden cursor-pointer'>
                    <img src={`http://localhost:4000/images/${item.image}` } alt=" " 
                       className='size-56 object-cover object-top'
                    />
                    <div className='absolute inset-0 flex flex-col justify-end p-4 text-white bg-black/50 opacity-0 max-w-screen group-hover:opacity-100 transition-all duration-300'>
                        <h1 className='text-lg font-medium'>
                            {item.hotelName}
                            
                        </h1>
                        <p className='text-sm'>{item.hotelAddress}</p>
                        <h1 className='text-lg font-medium'>${item.price}</h1>

                    </div>

                </motion.div>
            ))
        }
    </div>
    
    </div>
  )
}

export default MostPicked

