
import Room from "../models/room.model.js";

//add a new room
export const addRoom=async(req,res)=>{
   try{
const {
    roomType,
    hotel,
    pricePerNight,
    description,
    amenities,
    isAvailable,
}=req.body;

const images = req.files?.map(file => file.filename) || [];



const newRoom =await Room.create({
    roomType,
    hotel,
    pricePerNight: Number(pricePerNight),
    description,
    amenities,
    isAvailable,
    images:images,
});
return res.status(201).json({message:"Room added successfully",success:true});
   }catch(error){
    console.error("Room add error",error);
return res.status(500).json({message:"Internal server error"})
   }
}


//get all rooms for specific owner
export const getOwnerRooms=async(req,res)=>{
    try{
        const {id}=req.user;
        const rooms=await Room.find().populate({
            path:"hotel",
            match:{owner:id},
            select:"hotelName hotelAddress rating amenities owner"
        });
        const ownerRooms = rooms.filter(room => room.hotel !== null);


        return res.status(200).json({rooms:ownerRooms,success:true});
    }catch(error){
        console.error(error)
        return res.status(500).json({message:"Internal server error"})
    }
};



        //get all room for users
export const getAllRooms=async(req,res)=>{
    console.log(req.user);

    try{
        
        const rooms=await Room.find()
        .populate({
            path:"hotel",
            
            select:"hotelName hotelAddress rating amenities ",//include owner field
            populate:{
                path:"owner",//populate the owner from the hotel model
                select:"name email"//choose which owner fields to return 
            },
        })                                                                             
        .exec();
        res.json({success:true , rooms});
    } catch(error){
        console.error(error);
        res.status(500).json({message:"Internal server error"})
        }
    };

    export const deleteRoom=async(req,res)=>{
        
        try{
            const {roomId}=req.params;
            const deletedRoom=await Room.findByIdAndDelete(roomId);
            if(!deletedRoom){
                return res.status(404).json({success:false ,message:"room not found"});
            }
            res.json({message:"room deleted successfully ",success :true});
        }catch(error){
         res.status(500).json({message:"Internal server error"})
        }
    }