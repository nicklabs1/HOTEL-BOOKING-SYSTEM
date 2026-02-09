import React, { useEffect, useState } from 'react'

import { useContext } from 'react';
import { AppContext } from '../../context/AppContext';
import toast from 'react-hot-toast';

const AddRoom = () => {

  const {axios,navigate,hotel}=useContext(AppContext)
  const [roomData,setRoomData]=useState({
    hotel:"",
    roomType:"",
    pricePerNight:"",
    description:"",
    images:[],
    amenities:"",
    isAvailable:true,


  });
  const[hotelData,setHotelData]=useState([]);
  const fetchOwnerHotels = async()=> {
    try {
      const { data } = await axios.get("/api/hotel/get-all");
      if (data.success) {
        setHotelData(data.hotels);
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to fetch hotels")
    }
  };
  useEffect(() => {
    fetchOwnerHotels();

  }, []);
  
 
  const handleChange=(e)=>{
    setRoomData({...roomData,[e.target.name]:e.target.value})
  }
  const handleImageChange=(e,index)=>{
   const file=e.target.files[0];
   if(file){
    const updatedImages=[...roomData.images];
    updatedImages[index]=file;
    setRoomData({...roomData,images:updatedImages})
   }
  };
const handleSubmit=async(e)=>{
  e.preventDefault();
    const formData=new FormData();
    formData.append("hotel",roomData.hotel);
    formData.append("roomType",roomData.roomType);
    formData.append("pricePerNight",roomData.pricePerNight);
    formData.append("description",roomData.description);
    formData.append("isAvailable",roomData.isAvailable);
    formData.append("amenities",roomData.amenities);

    for(let i=0;i<roomData.images.length;i++){
      formData.append("images",roomData.images[i]);
    }
    try{
   const {data}=await axios.post("/api/room/add",formData,{
    headers:{
      "Content-Type":"multipart/form-data",
    },
   })
   if(data.success){
    toast.success(data.message);
    navigate("/owner/rooms");
   }else{
    toast.error(data.message);
   }
    }catch (error) {
  toast.error(error.response?.data?.message || error.message || "Something went wrong");
}

};


  return (
    
      <div className="py-10 flex flex-col justify-between bg-white">
            <form onSubmit={handleSubmit} className="md:p-10 p-4 space-y-5 max-w-lg">
                <div>
                    <p className="text-base font-medium">Room Images</p>
                   
<div className='flex flex-wrap items-center gap-3 mt-2'>
  {Array(4).fill("").map((_,index)=>(
    <label key={index}  htmlFor={`images${index}`}>
      <input type="file"
      accept="image/*"
      id={`images${index}`} hidden
      onChange={(e)=>handleImageChange(e,index)}/>
      <img src={roomData.images[index]?URL.createObjectURL(roomData.images[index]):"https://raw.githubusercontent.com/prebuiltui/prebuiltui/main/assets/e-commerce/uploadArea.png"} alt=""  width={100} height={100}className='max-w-24 rounded-md cursor-pointer'/>
    </label>
  ))}

</div>


                </div>
                <div className="flex flex-col gap-1 max-w-md">
                    <label 
                    className="text-base font-medium" htmlFor="roomType">Room Type
                    </label>
                    <input  
                    type="text"
                     name="roomType"
                    value={roomData.roomType}
                    onChange={handleChange}
                    placeholder="Type here" 
                    className="outline-none md:py-2.5 py-2 px-3 rounded border border-gray-500/40" required 
                    />
                </div>
                <div className="flex flex-col gap-1 max-w-md">
                    <label 
                    className="text-base font-medium"
                     htmlFor="product-description">
                      Room Description
                     </label>
                    <textarea 
                    name="description"
                    value={roomData.description}
                    onChange={handleChange} rows={4} 
                    className="outline-none md:py-2.5 py-2 px-3 rounded border border-gray-500/40 resize-none" 
                    placeholder="Type here"></textarea>
                </div>
                
                
                
                <div className="flex items-center gap-5 flex-wrap">
                    <div className="flex-1 flex flex-col gap-1 w-32">
                        <label className="text-base font-medium" htmlFor="product-price"> Price Per Night</label>
                        <input 
                        
                         type="number"
                         name="pricePerNight"
                         value={roomData.pricePerNight}
                         onChange={handleChange}
                         placeholder="0" className="outline-none md:py-2.5 py-2 px-3 rounded border border-gray-500/40" required />
                    </div>
                    
                </div>
                
                <div className="flex flex-col gap-1 max-w-md">
                    <label 
                    className="text-base font-medium"
                     htmlFor="product-description">
                      Room Amenities
                     </label>
                    <textarea 
                    name="amenities"
                    value={roomData.amenities}
                    onChange={handleChange} rows={4} 
                    className="outline-none md:py-2.5 py-2 px-3 rounded border border-gray-500/40 resize-none" 
                    placeholder="Type here"></textarea>
                </div>


<div className='w-full flex flex-col gap-1'>
  <label htmlFor="">Select hotel

  </label>
  <select name="hotel" id="" value={roomData.hotel} onChange={handleChange} required className='outline-none md:py-2.5 py-2 px-3 rounded border border-gray-500/40'>
  <option value="">Select Hotel</option>
 {hotelData.map((item) => (
  <option key={item._id} value={item._id}>
    {item.hotelName}
  </option>
))}



  </select>
  </div>



                <div className="flex flex-wrap items-center gap-5 ">
                  <div className="flex-1 flex flex-col gap-1 w-32">
                    <label 
                    className="text-base font-medium"
                     htmlFor="">
                      isAvailable
                     
                    <input
  type="checkbox"
  name="isAvailable"
  checked={roomData.isAvailable}
  onChange={(e) =>
    setRoomData({
      ...roomData,
      isAvailable: e.target.checked,
    })
  }
/>
</label>
                </div>
                </div>
                
                <button className="px-8 py-2.5 bg-teal-700 text-white font-medium rounded">Add Room</button>
            </form>
        </div>
    
  )
}

export default AddRoom;

