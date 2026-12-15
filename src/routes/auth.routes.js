import express from "express";
import asyncHandler from "../utils/asyncHandler.js";
import { registerUser } from "../controllers/auth.controllers.js";

const authRouter = express.Router()

authRouter.post("/register",asyncHandler(registerUser) )

export default authRouter