import Hotel from "../models/hotel.model.js";

//register a new hotel 
export const registerHotel=async(req ,res)=>{
    //take user
    const {id}=req.user;
    try{
        //destructure the data which is coming from frontend
        const {hotelName,hotelAddress,price,rating,amenities}=req.body;
        const image=req.file.filename;
        if(
            !hotelName||
            !hotelAddress||
            !rating||
            !price||
            !amenities||
            !image
        ){
            return res.status(400).json({message:"All fields are required",success:false});
        }
        //create object
        const newHotel=new Hotel({
            hotelName,
            hotelAddress,
          rating,
            price,
            amenities,
            image,
            owner:id,
        });await newHotel.save();
        return res.status(201).json({message:"Hotel registered successfully",success:true})
    }catch(error){
        return res.status(500).json({message:"Internal server error"})
    }
}

//get owner hotel 
export const getOwnerHotels=async(req,res)=>{
    const{id}=req.user;
    try{
        const hotels=await Hotel.find({owner:id}).populate(
            "owner",
            "name",
            "email"
        );
return res.status(200).json({hotels,success:true});
    }catch(error){
        return res.status(500).json({message:"Internal server error"});
    }
}

//get all hotels 
export const getAllHotels=async(req,res)=>{
    try{
const hotels=await Hotel.find().populate("owner","name email");
return res.status(200).json({hotels,success:true})
    }catch(error){
return res.status(500).json({message:"Internal server error"})
    }
}

//delete hotel
export const deleteHotel=async(req,res)=>{
    const {hotelId}=req.params;
    try{
        const deletedHotel=await Hotel.findByIdAndDelete(hotelId);
        if(!deletedHotel){
            return res.status(404).json({message:"hotel not found"});
        }
        return res.status(200).json({message:"hotel deleted successfully ",success :true});
    }catch(error){
        return res.status(500).json({message:"Internal server error"})
    }
}