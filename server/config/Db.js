import mongoose from "mongoose";
import "dotenv/config"

export const connectdB = async ()=>{
  await mongoose.connect(process.env.MONGODB_URL ,
    {dbName : "tomato_DataBase"}
).then(()=>console.log("Db connected"))
.catch(()=>console.log("something went wrong with the database"))
} 