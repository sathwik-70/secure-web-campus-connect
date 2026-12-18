import "dotenv/config"
import mongoose from "mongoose";

const mongourl = process.env.MONGOURL
const connectdb = async()=>{
    try{
        await mongoose.connect(mongourl);
        console.log("mongodb connected successfully");

    }catch(error){
        // The executation catches when try fails.
        console.log("error in mongo", error.message);
        process.exit(1);
       // res.status(500).json({status:"false", message:"something happened in mongo connection."})
    }
}
export default connectdb;
// dont forget to call the function in server.js


// import "dotenv/config"
// import mongoose from "mongoose";

// const connectma = async()=>{
//     try{
//         await mongoose.connect(process.env.MONGOURL);
//         console.log("mongodb connected successfully");
    
//     }catch(error){
//         console.log("erroe in mongo", error.message);
//     }
// }
//     export default connectma;