import mongoose from "mongoose";

async function databaseConnect(){
    await mongoose.connect(process.env.MONGO_URI).then(()=>{
        console.log("MongoDB connected successfully");
    })
}

export default databaseConnect;