import mongoose from "mongoose"

export const connectDB=async () => {
    const connection=await mongoose.connect(process.env.MONGO_URI,{maxPoolSize:100});
  
    return connection

}