//middlewares are made to check whether user is logged in or not
import jwt from "jsonwebtoken";

export const isAuthenticated=(req,res,next)=>{
    try{
    
       //token is destructuredi.e when the user wll login token will store in cookies
        const{ token }=req.cookies;
        if(!token){
            return res.status(401).json({message:"Unauthorized",success:false});
        }
        const decoded=jwt.verify(token,process.env.JWT_SECRET);//role
        req.user=decoded;
        next();//if everything goes well it will take you to controller
    }
    catch(error){
return res.status(401).json({message:"Unauthorized",success:false});
    }
}