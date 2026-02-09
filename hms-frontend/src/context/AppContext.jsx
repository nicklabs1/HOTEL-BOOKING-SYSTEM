//this is a store kind of 

import { createContext, useState,useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { hotelsData ,roomsData} from "../assets/assets.js";
import {toast} from "react-hot-toast"
import axios from "axios";
axios.defaults.withCredentials=true;
axios.defaults.baseURL="https://hotel-booking-system-yufw.onrender.com";//so that we dont have to write backend port again and again
export const AppContext = createContext();


const AppContextProvider = ({ children }) => {
   const navigate = useNavigate();

   const [user, setUser] = useState(null);
   const [owner, setOwner] = useState(null);
   const[hotelData,setHotelData]=useState([]);  
   const[roomData,setRoomData]=useState([]);


   const checkUserLoggedInOrNot=async()=>{
      try{
 const {data}=await axios.get("/api/user/is-auth");
 if(data.success){
   setUser(data.user);
 }
      }catch(error){
  console.log(error.response?.data || error.message);
      }
   }
   const fetchRoomsData=async()=>{
    try{
          const {data}=await axios.get("/api/room/get-all");
          if(data.success){
            setRoomData(data.rooms);
          }else{
            toast.error(data.message);
          }
        }catch(error){
    toast.error(error.message);
        }
   }
   const fetchHotelsData=async ()=>{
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
   }
   useEffect(()=>{
      checkUserLoggedInOrNot();
      fetchHotelsData();
      fetchRoomsData();
   },[]);
   const value = {
      navigate,
      user,
      setUser,
      owner,
      setOwner,hotelData,roomData,
      axios
   };
   return (
      <AppContext.Provider value={value}>
         {children}
      </AppContext.Provider>
   )
}
export default AppContextProvider;
