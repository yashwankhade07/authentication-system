import express from "express";
import errorMiddleware from "./middlewares/error.middleware.js";
import authRouter from "./routes/auth.routes.js";
import asyncHandler from "./utils/asyncHandler.js";
import ApiError from "./utils/ApiError.js"

const app = express()
app.use(express.json())

app.get("/api/v1/test-error",asyncHandler(async (req,res) =>{
    
    throw new ApiError(401,"Test error")
}))
//auth router 
app.use("/api/v1/auth",authRouter)
app.use(errorMiddleware)

export default app