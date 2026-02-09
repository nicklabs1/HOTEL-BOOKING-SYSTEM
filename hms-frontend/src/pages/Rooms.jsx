import React ,{useContext }from 'react'
import { AppContext } from '../context/AppContext';
import RoomCard from '../components/RoomCard';
const Rooms = () => {
  const {roomData}=useContext(AppContext);
  return (
    <div className='py-24 max-w-7xl mx-auto'>
      <h1 className='text-3xl font-semibold text-heading my-8 px-2'>All Rooms</h1>

      <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 cursor-pointer xl:grid-cols-4 max-w-7xlmx-auto gap-6 mt-12'>
        {roomData.map((room, index) => (
            <RoomCard
           key={room._id} room={room}/>
        ))}
      </div>
    </div>
  )
}

export default Rooms
