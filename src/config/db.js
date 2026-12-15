import mongoose from "mongoose";

async function connectDB() {
    
    try {

        await mongoose.connect(`${process.env.MONGODB_URI}/${process.env.DB_NAME}`)
        console.log("DB connected successfully !");
        
        
    } catch (error) {

        console.log("DB connection failed");
        throw error
        
    }
}

export default connectDB