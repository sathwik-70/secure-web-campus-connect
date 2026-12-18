import "dotenv/config"
import mongoose from "mongoose"

const murl = process.env.MONGOURL;
const dbconnect= async()=>{
    try{
        await mongoose.connect(murl);
        console.log("mongodb connected successfully");
    }
    catch(error){
        console.log("error: ", error);
    }
}
export default dbconnect;