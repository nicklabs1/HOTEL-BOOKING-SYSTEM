import Home from "./pages/Home"
import React, { useContext } from 'react'
import { Routes,Route, useLocation } from 'react-router-dom'
import Hotels from "./pages/Hotels"
import Rooms from "./pages/Rooms"
import Navbar from "./components/Navbar";



import About from "./pages/About"
import SignUp from "./pages/SignUp"
import Login from "./pages/Login"

import MyBooking from "./pages/MyBooking"
import OneRoom from "./pages/OneRoom"
import Footer from "./components/Footer"
import { Toaster } from "react-hot-toast"
import { AppContext } from "./context/AppContext"
import AllHotels from "./pages/owner/AllHotels"
import RegisterHotel from "./pages/owner/RegisterHotel"
import AllRooms from "./pages/owner/AllRooms"
import AddRoom from "./pages/owner/AddRoom"
import Bookings from "./pages/owner/Bookings"
import OwnerLayout from "./pages/owner/OwnerLayout"
import Loader from "./components/Loader"
const App = () => {

  const ownerPath= useLocation().pathname.includes("owner");
  const{owner}=useContext(AppContext)
  return (
    <div className="w-full  mx-auto">
      <Toaster/>
      {
      !ownerPath&& <Navbar/>}
    <Routes >
      <Route path="/" element={<Home />} />
      <Route path="/about" element={<About />} />
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<SignUp />} />
      <Route path="/hotels" element={<Hotels />} />
       <Route path="/my-bookings" element={<MyBooking />} />
       <Route path="/loader/:nextUrl" element={<Loader />} />
      <Route path="/rooms" element={<Rooms />} />
       
    <Route path="/room/:id" element={<OneRoom />} />

      <Route path="/owner" element={owner?<OwnerLayout/>:<Login/>}>
<Route index element={owner?<AllHotels/>:<Login/>}/>
<Route path="register-hotel" element={owner?<RegisterHotel/>:<Login/>}/>
<Route path="rooms" element={owner?<AllRooms/>:<Login/>}/>
<Route path="add-room" element={owner?<AddRoom/>:<Login/>}/>
<Route path="bookings" element={owner?<Bookings/>:<Login/>}/>
      </Route>
    </Routes>
    {
      !ownerPath&& <Footer/>}
    
    
    
    </div>
  )
}

export default App
