import dns from "dns"

dns.setServers(["8.8.8.8","8.8.4.4"])

import "dotenv/config";
import app from "./app.js";
import connectDB from "./config/db.js";

connectDB()

app.listen(process.env.PORT, ()=>{
    console.log(`Server is running on port: ${process.env.PORT} `);
    
})