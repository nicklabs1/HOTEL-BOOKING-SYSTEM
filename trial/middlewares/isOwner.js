//so that only user can login or add hoels or so
export const isOwner=(req,res,next)=>{
    try{
     if(req.user && req.user.role==="owner"){
        next()
     }
     else{
        return res.status(401).json({message:"Unauthorized",success:false});
     }
    }
    catch(error){
  return res.status(401).json({message:"Unauthorized",success:false});
    }
}