import express from "express";
import errorMiddleware from "./middlewares/error.middleware.js";
import authRouter from "./routes/auth.routes.js";
import cookieParser from "cookie-parser";
import cors from "cors"

const app = express()
app.use(express.json())
app.use(cookieParser())
app.use(cors({
    origin: 'http://localhost:5173',
    credentials: true
}))

//auth router 
app.use((req, res, next) => {
    console.log("INCOMING REQUEST:", req.method, req.originalUrl);
    next();
});

// Auth router
app.use("/api/v1/auth",authRouter)

app.get("/test", (req, res) => {
    res.send("Backend is working");
});


app.use(errorMiddleware)

export default app