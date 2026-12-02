import mongoose from "mongoose";

export const connectDB = async(url)=> {
    try {
      await mongoose.connect(process.env.MONGO_URI)
      console.log(`DB connect sucessfully`);
      
    } catch(error){
        console.log(`DB error${error}`);
        
    }
}