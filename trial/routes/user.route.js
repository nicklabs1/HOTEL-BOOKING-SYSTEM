import express from "express";
import { isAuth, login, logout, signup } from "../controllers/user.controller.js";
import { isAuthenticated } from "../middlewares/isAuthenticated.js";

const userRouter=express.Router();
// /api/user/signup or login
userRouter.post("/signup",signup)
userRouter.post("/login",login)
userRouter.get("/is-auth",isAuthenticated ,isAuth);//api endpoint
userRouter.get("/logout",isAuthenticated ,logout);

export default userRouter;