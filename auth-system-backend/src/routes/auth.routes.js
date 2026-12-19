import express from "express";
import asyncHandler from "../utils/asyncHandler.js";
import { registerUser,loginUser,refreshAccessToken,logoutUser } from "../controllers/auth.controllers.js";

const authRouter = express.Router()

// authRouter.post("/register",asyncHandler(registerUser) )
authRouter.post("/register", (req, res, next) => {
    console.log("REGISTER ROUTE HIT");
    next();
}, asyncHandler(registerUser));
authRouter.post("/login",asyncHandler(loginUser))
authRouter.post("/logout",asyncHandler(logoutUser))
authRouter.post("/refresh-token",asyncHandler(refreshAccessToken))

export default authRouter