import React, { useEffect, useState, useContext } from "react"
import logooo from "../assets/logooo.png";
import { Link } from "react-router-dom";
import { AppContext } from "../context/AppContext";
import assets from "../assets/profile_icon.png";
import toast from "react-hot-toast";
import { UserCircle } from "lucide-react";


const Navbar = () => {
    const { navigate,user,setUser,axios } = useContext(AppContext);
    const navLinks = [
        { name: 'Home', path: '/' },
        { name: 'Hotels', path: '/hotels' },
        { name: 'Rooms', path: '/rooms' },
        { name: 'About', path: '/about' },
    ];


    const [isMenuOpen, setIsMenuOpen] = React.useState(false);
    const logout=async()=>{
        try{
           const{data}=await axios.get("/api/user/logout");
           if(data.success){
               toast.success(data.message);
               setUser(false);
               navigate("/")
           }else{
       toast.error(data.message);
           }
        }catch(error){
            toast.error(error.response.data.message);
        }
    };



    return (


        <nav className={`overflow-visible fixed  top-0 left-0 bg-teal-700 w-full flex items-center text-white justify-between px-4 md:px-16 lg:px-24 xl:px-32  z-50  py-4 md:py-6`}>

            {/* Logo */}
            <a
                href="https://prebuiltui.com"
                className="flex  items-center gap-2"
            >
                <img
                    src={logooo}
                    alt="logo"
                    className="h-12 w-auto object-contain"
                />
            </a>

            {/* Desktop Nav */}
            <div className="hidden md:flex items-center gap-4 lg:gap-8">
                {navLinks.map((link, i) => (
                    <Link key={i} to={link.path} className={`group flex flex-col gap-0.5 `}>
                        {link.name}
                        <div className={` bg-white h-0.5 w-0 group-hover:w-full transition-all duration-300`} />
                    </Link>
                ))}

                
            </div>

            {/* Desktop Right */}
            <div className="hidden md:flex items-center gap-4">


{/*
this where we check if user is loggedin or not if yes then show profile icon else show login button
*/}
                {
                    user?(
                        <div className="relative group inline-block" >
                          {user?.image ? (
  <img
    src={`http://localhost:4000/images/${user.image}`}
    alt="profile"
    className="w-12 h-12 rounded-full object-cover cursor-pointer"
  />
) : (
  <UserCircle className="w-9 h-9 text-white cursor-pointer" />
)}

                            {/* dropdown menu */}
<div className="absolute right-0 mt-2 w-40 bg-white shadow-lg rounded-md opacity-0 group-hover:opacity-100 group-hover:visible invisible  z-50">
    <ul className="py-2">
        <li>
            <Link to={"/my-bookings"} className="block px-4 py-2 text-sm w-34 text-gray-700 hover:bg-gray-100">My Bookings</Link>
            
        </li>
        <li onClick={logout}>
            <Link  className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">Logout</Link>
            
        </li>
    </ul>
    
    </div>


                            </div> 
                    ):(
                        <button onClick={() => navigate("/Login")}
                    className={`px-8 py-2.5 hover:bg-black rounded-full cursor-pointer ml-4  hover:text-white  bg-white text-black`}>
                    Login
                </button>
                    )
                }

                
            </div>

            {/* Mobile Menu Button */}
            <div className="flex items-center gap-3 md:hidden">
                <svg onClick={() => setIsMenuOpen(!isMenuOpen)} className={`h-6 w-6 cursor-pointer `}
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    viewBox="0 0 24 24">
                    <line x1="4" y1="6" x2="20" y2="6" />
                    <line x1="4" y1="12" x2="20" y2="12" />
                    <line x1="4" y1="18" x2="20" y2="18" />
                </svg>
            </div>

            {/* Mobile Menu */}
            <div className={`fixed top-0 right-0 left-0 w-full h-screen bg-white text-base flex flex-col md:hidden items-center justify-center gap-6 font-medium text-gray-800 overflow-x-hidden transition-transform duration-300 ${isMenuOpen ? "translate-x-0" : "-translate-x-full"}`}
>
                <button className="absolute top-4 right-4" onClick={() => setIsMenuOpen(false)}>
                    <svg className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                        <line x1="18" y1="6" x2="6" y2="18" />
                        <line x1="6" y1="6" x2="18" y2="18" />
                    </svg>
                </button>

                {navLinks.map((link, i) => (
                    <Link key={i} to={link.path} onClick={() => setIsMenuOpen(false)}>
                        {link.name}
                    </Link>
                ))}

                

                <div className="flex md:hidden items-center gap-4">


{/*
this where we check if user is loggedin or not if yes then show profile icon else show login button
*/}
                {
                    user?(
                        <div className="relative group overflow-hidden inline-block" >
                         {user?.image ? (
  <img
    src={`http://localhost:4000/images/${user.image}`}
    alt="profile"
    className="w-9 h-9 rounded-full object-cover cursor-pointer"
  />
) : (
  <UserCircle className="w-9 h-9 text-white cursor-pointer" />
)}

                            {/* dropdown menu */}
<div className="absolute right-0  mt-2 w-40 bg-white shadow-lg rounded-md opacity-0 group-hover:opacity-100 group-hover:visible invisible  z-50">
    <ul className="py-2">
        <li>
            <Link to={"/my-bookings"} className="block px-4 py-2 text-sm w-34 text-gray-700 hover:bg-gray-100">My Bookings</Link>
            
        </li>
        <li onClick={logout}>
            <Link  className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">Logout</Link>
            
        </li>
    </ul>
    
    </div>


                            </div> 
                    ):(
                        <button onClick={() => navigate("/Login")}
                    className={`px-8 py-2.5 rounded-full cursor-pointer ml-4 hover:bg-black hover:text-white  bg-white text-black`}>
                    Login
                </button>
                    )
                }

                
            </div>
            </div>
        </nav>

    );
}
export default Navbar;