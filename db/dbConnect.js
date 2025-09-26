import mongoose from "mongoose";
import dotenv from 'dotenv'
dotenv.config()

const uri = process.env.MONGODB_URL

const connectDB = async () => {
    try {
        await mongoose.connect(uri)
        console.log("MongoDB Connected")
    } catch (error) {
        console.log("Error while Connecting DB : ", error)
    }
}

export default connectDB