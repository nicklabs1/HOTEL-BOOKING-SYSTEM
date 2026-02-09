import User from "../models/user.model.js";


import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
//Signup function
export const signup=async(req,res)=>{
    try{
    const{name,email,password,role}=req.body;
    if(!name || !email || !password || !role){
        return res.json ({
            message:"all fields are required",success:false
        })
    }
//we will check if any user is registered or not
const existingUser=await User.findOne({email});
if(existingUser){
    return res.json ({message:"user already exists",success:false})
}

const hashedPassword=await bcrypt.hash(password,10);
const newUser=await User({
    name,
    email,
    password:hashedPassword,
    role,
});
        await newUser.save();

        // 🔹 Send success response
        return res.json({ message: "Signup successful", success: true, user: newUser });


    }catch(error){
        return res.json({message:"internal server error",success:false})
    }
};


//Login function
export const login=async(req,res)=>{
    try{
        

        const{email,password}=req.body;
        if(!email || !password){
            return res.json({message:"all fields are required",success:false});
        }


        const user=await User.findOne({email});
        if(!user){
            return res.json({message:"user not found",success:false});
        }
        const isMatch=await bcrypt.compare(password,user.password);
        if(!isMatch){
            return res.json({message:"invalid password",success:false});
        }

        const token=jwt.sign({id:user._id,role:user.role},process.env.JWT_SECRET,{
            expiresIn:"1d"
        });
res.cookie("token", token, {
  httpOnly: true,
  secure: true,
  sameSite: "none",
  maxAge: 24 * 60 * 60 * 1000,
});


return res.json({message:"login successful",success:true,user});
    }catch(error){
       return res.json({message:"internal server error",success:false});
    }
}


//Logout function
export const logout=async(req,res)=>{
    try{
      res.clearCookie("token", {
  httpOnly: true,
  secure: true,
  sameSite: "none",
});

      return res.json({message:"logout successful",success:true});
    }catch(error){
       return res.json({message:"internal server error",success:false});
    }
};
//is-auth function
export const isAuth=async(req,res)=>{
    const {id}=req.user;
    const user=await User.findById(id).select("-password");
    try{
      res.json({success:true,user});
    }catch(error){
        return res.json({message:"internal server error",success:false})
    }
}