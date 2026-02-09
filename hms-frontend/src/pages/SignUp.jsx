

import React ,{useContext, useState} from 'react'
import { Link } from "react-router-dom";
import { User} from 'lucide-react';
import { AppContext } from '../context/AppContext';
import {toast} from "react-hot-toast";
const SignUp = () => {


    // calling api to signup
    const {axios,navigate}=useContext(AppContext)
  const[formData,setFormData]=useState({
    name:"",
    email:"",
    password:"",
    role:""
  });
  const onChangeHandler=(e)=>{
    setFormData({
      ...formData,
      [e.target.name]:e.target.value,
    });
  };
   const submitHandler=  async (e) =>{
      e.preventDefault();

      //calling api to signup and checked the response
      try{
       const {data}=await axios.post("/api/user/signup",formData);
       console.log("Signup response:", data);
       if(data.success){
        toast.success(data.message);
        navigate("/login");
       }
       else{
        toast.error(data.message);
       }
      }
      catch(error){
        toast.error(error.response.data.message);

      }
      
    };

   /* const submitHandler = async (e) => {
  e.preventDefault();

  try {
    // call backend
    const response = await axios.post("/api/user/signup", formData);
    console.log("Signup response:", response.data); // debug
    const data = response.data;

    if (data.success) {
      toast.success(data.message, { duration: 2000 }); // success toast
      setTimeout(() => navigate("/login"), 2100); // navigate after toast
    } else {
      toast.error(data.message, { duration: 2000 });
    }
  } catch (error) {
    console.log("Signup error:", error);
    if (error.response && error.response.data && error.response.data.message) {
      toast.error(error.response.data.message);
    } else {
      toast.error("Something went wrong!");
    }
  }
};*/


  
  return (
    
      <div className="flex h-[700px]  pr-24 w-full">
            <div className="w-full hidden md:inline-block">
                <img className="h-full " src="https://raw.githubusercontent.com/prebuiltui/prebuiltui/main/assets/login/leftSideImage.png" alt="leftSideImage" />
            </div>
        
            <div className="w-full flex flex-col items-center justify-center">
        
                <form 
                onSubmit={submitHandler} 
                className="md:w-96 w-80 flex flex-col items-center justify-center">
                    <h2 className="text-4xl text-heading pt-18 font-medium">SignUp </h2>
                    <p className="text-sm text-gray-500/90 mb-0 mt-3">Welcome! Please sign up to continue</p>

                    <button type="button" className="w-full mt-3 bg-gray-500/10 flex items-center justify-center h-12 rounded-full">
                        <img src="https://raw.githubusercontent.com/prebuiltui/prebuiltui/main/assets/login/googleLogo.svg" alt="googleLogo" />
                    </button>

                    <div className="flex items-center mt-3 gap-4 w-full my-5">
                        <div className="w-full h-px bg-gray-300/90"></div>
                        <p className="w-full text-nowrap text-sm text-gray-500/90">or sign up with email</p>
                        <div className="w-full h-px bg-gray-300/90"></div>
                    </div>
                    <div className="flex items-center w-full bg-transparent mt-1 border border-gray-300/60 h-12 rounded-full overflow-hidden pl-6 gap-2">
                        <User className="w-5 h-5 text-gray-500"/>
                        <input type="text" name="name" value={formData.name} onChange={onChangeHandler} placeholder="Name" className="bg-transparent text-gray-500/80 placeholder-gray-500/80 outline-none text-sm w-full h-full" required />                 
                    </div>
        
                    <div className="flex items-center mt-4 w-full bg-transparent border border-gray-300/60 h-12 rounded-full overflow-hidden pl-6 gap-2">
                        <svg width="16" height="11" viewBox="0 0 16 11" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path fillRule="evenodd" clipRule="evenodd" d="M0 .55.571 0H15.43l.57.55v9.9l-.571.55H.57L0 10.45zm1.143 1.138V9.9h13.714V1.69l-6.503 4.8h-.697zM13.749 1.1H2.25L8 5.356z" fill="#6B7280"/>
                        </svg>
                        <input type="email" name="email" value={formData.email} onChange={onChangeHandler} placeholder="Email id" className="bg-transparent text-gray-500/80 placeholder-gray-500/80 outline-none text-sm w-full h-full" required />                 
                    </div>
                    <div className="flex items-center mt-4 w-full bg-transparent border border-gray-300/60 h-12 rounded-full overflow-hidden pl-6 gap-2">
                        <select name='role' onChange={onChangeHandler} value={formData.role} className="bg-transparent text-gray-500/80 placeholder-gray-500/80 outline-none text-sm w-full h-full" required>
                            <option value="">Select your role</option>
                            <option value="user">User</option>
                            <option value="owner">Owner</option>
                        </select>
                                   
                    </div>
        
        
                    <div className="flex items-center mt-4 w-full bg-transparent border border-gray-300/60 h-12 rounded-full overflow-hidden pl-6 gap-2">
                        <svg width="13" height="17" viewBox="0 0 13 17" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M13 8.5c0-.938-.729-1.7-1.625-1.7h-.812V4.25C10.563 1.907 8.74 0 6.5 0S2.438 1.907 2.438 4.25V6.8h-.813C.729 6.8 0 7.562 0 8.5v6.8c0 .938.729 1.7 1.625 1.7h9.75c.896 0 1.625-.762 1.625-1.7zM4.063 4.25c0-1.406 1.093-2.55 2.437-2.55s2.438 1.144 2.438 2.55V6.8H4.061z" fill="#6B7280"/>
                        </svg>
                        <input type="password" name="password" value={formData.password} onChange={onChangeHandler} placeholder="Password" className="bg-transparent text-gray-500/80 placeholder-gray-500/80 outline-none text-sm w-full h-full" required />
                    </div>
        
                    <div className="w-full flex items-center justify-between mt-8 text-gray-500/80">
                        <div className="flex items-center   gap-2">
                            <input className="h-5" type="checkbox" id="checkbox" />
                            <label className="text-sm " htmlFor="checkbox">Remember me</label>
                        </div>
                        <a className="text-sm underline" href="#">Forgot password?</a>
                    </div>
        
                    <button type="submit" className="mt-3 w-full h-11 rounded-full text-white bg-blue-500 hover:opacity-90 cursor-pointer transition-opacity">
                        Sign Up
                    </button>
                    <p className="text-gray-500/90 text-sm mt-4">Already have an account? <Link to={'/login'} className="text-blue-500 hover:underline" href="#">Login here</Link></p>
                </form>
            </div>
        
    </div>
  )
}

export default SignUp                            

