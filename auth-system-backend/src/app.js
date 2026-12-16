import express from "express";
import errorMiddleware from "./middlewares/error.middleware.js";
import authRouter from "./routes/auth.routes.js";
import cookieParser from "cookie-parser";

const app = express()
app.use(express.json())
app.use(cookieParser())

//auth router 
app.use("/api/v1/auth",authRouter)


app.use(errorMiddleware)

export default app