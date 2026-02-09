import Booking from "../models/booking.model.js";
import Room from "../models/room.model.js";
import Hotel from "../models/hotel.model.js";
import User from "../models/user.model.js";
import transporter from "../config/nodemailer.js";
import stripe from "stripe";

//function to check availaibility of room
export const checkAvailability=async({
    room,
    checkInDate,
    checkOutDate,
})=>{
    try{
       const booking=await Booking.find({
        room,
        checkIn: { $lte: new Date(checkOutDate) },
    checkOut: { $gte: new Date(checkInDate) },
       });
       

       const isAvailable=booking.length===0;
       return isAvailable;
    }catch(error){
        console.log("error",error);
        
    }
};



//api to check the availability of room
//api endpoint: POST /api/bookings/check-availability
export const checkRoomAvailability=async(req,res)=>{
   try{
  const {room,checkInDate,checkOutDate}=req.body;
  const isAvailable=await checkAvailability({
    room,
    checkInDate,
    checkOutDate,
  });
  res.json({success:true,isAvailable});
   }catch(error){
    res.status(500).json({message:"Internal server error"});
   }
}



//api to book a room
//api endpoint POST/api/bookings/book
export const bookRoom=async(req,res)=>{
    try{
        
       
const {id}=req.user;

//to send mail when booking
const user=await User.findById(id);
const {room,checkInDate,checkOutDate,persons,paymentMethod}=req.body;
//before booking check availability
const isAvailable=await checkAvailability({
    room,
    checkInDate,
    checkOutDate,
});
if(!isAvailable){
    return res.status(400).json({message:"Room is not available",success:false});
}
//get totalPrice of the room
const roomData=await Room.findById(room).populate("hotel");
let totalPrice=roomData.pricePerNight;
 //now calculate total price based on per night
 const checkIn=new Date(checkInDate);
 const checkOut=new Date(checkOutDate);
 const timeDiff=checkOut.getTime()-checkIn.getTime();
 const nights=Math.ceil(timeDiff/(1000*3600*24));
 totalPrice=totalPrice*nights*persons;

 const booking=await Booking.create ({
    user:id,
    room,
    hotel:roomData.hotel._id,
     checkIn: checkIn,       // ← checkInDate nahi, schema ke according
    checkOut: checkOut,  
    persons,
    totalPrice,
    paymentMethod,

 });

 const mailOptions={
    from:process.env.SENDER_EMAIL,
    to:user.email,
    subject:"Room booked successfully",
    html:`<h1>Hotel Booking Confirmation</h1>
    <p>Dear ${user.name},</p>
    <p>Thank you for booking with us . Your booking details are as follows:</p>
    <ul>
    <li>Booking ID:${booking._id}</li>
    <li>Hotel:${roomData.hotel.hotelName}</li>
    <li>Room Type:${roomData.roomType}</li>
    <li>Check-in Date:${checkInDate}</li>
    <li>Check-out Date:${checkOutDate}</li>
    <li>Number of guests:${persons}</li>
    <li>Total price:${process.env.CURRENCY || "$"}${totalPrice}</li>
    </ul>
    `,
 };
 try {
  await transporter.sendMail(mailOptions);
} catch (err) {
  console.log("Mail error:", err);
}


  
res.json({success:true,message:"Room booked successfully"})
    }catch(error){
        res.status(500).json({message:"Internal server error"});
    }
}

//api to et all boking from user
//GET /api/bookings/user
export const getUserBookings=async(req,res)=>{
    try{
        const {id}=req.user;
        const bookings=await Booking.find({user:id})
        .populate("hotel room")
        .sort({createdAt:-1});
        res.json({success:true,bookings});

    }catch(error){
res.status(500).json({message:"Internal server error"});
    }
}

//api to get all bookings from hotel
//GET /api/bokings/hotel

export const getHotelBookings=async(req,res)=>{
    try{
        if (!req.user) {
    return res.status(401).json({ message: "You must be logged in to book" });
}
const id = req.user.id;

        const hotels=await Hotel.find({owner:id}).select("_id");
        if(hotels.length===0){
            return res.status(404).json({message:"Hotels not found"});
        }
        const hotelIds=hotels.map((hotel)=>hotel._id);
        const bookings=await Booking.find({hotel: {$in:hotelIds}})
        .populate("hotel room")
        .sort({createdAt:-1});


        
        if(bookings.length===0){
            return res
            .status(404)
            .json({message:"Bookings not found",success:false});
        }else{
            res.json({success:true,bookings});
        }

        
    }catch(error){
        
    console.log("bookRoom error:", error);
    res.status(500).json({ message:"Internal server error" });


    }
}

export const stripePayment=async(req,res)=>{
    try{
      const {bookingId}=req.body;
      const booking=await Booking.findById(bookingId);
      const roomData=await Room.findById(booking.room).populate("hotel");

      const totalPrice=booking.totalPrice;
      const {origin}=req.headers;

      const stripeInstance=stripe(process.env.STRIPE_SECRET_KEY);

      const line_items=[
        {
        price_data:{
            currency:"usd",
            product_data:{
                name:roomData.hotel.hotelName,
            },
            unit_amount:totalPrice*100,
        },
        quantity:1,
        },
      ];

      //create checkout session
      const session=await stripeInstance.checkout.sessions.create({
        line_items,
        mode:"payment",
        success_url:`${origin}/loader/my-bookings`,
        cancel_url:`${origin}/my-bookings`,
        metadata:{
            bookingId,

        },
      });
      await booking.updateOne({isPaid:true,status:"confirmed"});
      res.json({success:true,url:session.url});
    }catch(error){
       console.log("error",error);
       res.status(500).json({message:"Internal server error"});
    }
}