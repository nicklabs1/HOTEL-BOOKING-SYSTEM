import React ,{useContext}from 'react'
import { AppContext } from '../context/AppContext';
import RoomCard from './RoomCard';

const PopularRooms = () => {
    const{roomData}=useContext(AppContext);
  return (
    <div className='py-12'>
      <h1 className='text-heading text-3xl pt-16 font-semibold text-center mx-auto'>Popular Rooms</h1>
      <p className='text-paragraph text-sm mx-auto text-center max-w-lg'>Explore our top rated rooms loved by guests for comfort and location.</p>
 <div className='grid grid-cols-1 transition-all duration-1 cursor-pointer  md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 max-w-7xl mx-auto gap-6 mt-12'>
        {roomData.map((room) => (
            <RoomCard key={room._id} room={room}/>
        ))}
      </div>
    </div>
  )
}

export default PopularRooms
