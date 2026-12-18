import User from "./models/user.js"
import "dotenv/config";
import mongoose, { connect } from "mongoose";
import connectdb from "./config/mongodb.js";
import express from 'express';
import {mymiddleware,middleman} from "./middleware/mymiddleware.js"
import authRoutes from "./routes/auth.js"
const app = express();

app.use(express.json());

// This is a middleware we build at application level


//app.use(middleman);     


// Middle ware types: --- application level app.use(logger),
//  routerlevel -- router.use(auth), 
// builtin -- express.json(). express.state(),
//  thirdparty -- cors, multer
//  error handling -- (err,req,res,next)


// app.use(mymiddleware);


await connectdb();


app.get("/",(req,res)=>{
    res.status(200).send("Welcome to Campus Connect ");
})

app.get("/user",(req,res)=>{
    res.status(200).send("user access is shown");
})
app.get("/login",(req,res)=>{
    res.status(200).send("Welcome to Login page");
})

app.put("/login",(req,res)=>{
    res.status(200).send("try to put data");
})
app.post("/login",(req,res)=>{
    res.status(200).send("data is sent in post method");
})
app.patch("/login",(req,res)=>{
    res.status(200).send("Trying to update partial data");
})
app.delete("/login",(req,res)=>{
    res.status(200).send("Deleting the data");
})

app.post("/create-user",(req,res)=>{
    const data = req.body;
    //console.log("req", req)
    console.log("data", data)
    res.status(200).json({
        status:"true",
        message:"Welcome to post method",
        Data: data
    });

})

app.use("/api/auth/",authRoutes)
// app.post("/register",async(req,res)=>{

//     try{
//         // res.status(200).json({message:"register route"});
//     const {name, email,password,role}= req.body;
//     // const userdata ={
//     //     name:name,
//     //     email:email,
//     //     password:password,
//     //     role: role
//     // }


//     // This is a required fields validation
//     // if (!name || !email || !password || !role){
//     //     return res.status(400).json({status: "false", message: "----Invalid data/ missing fields-----"})
//     // }
//     if (!name){
//         return res.status(400).json({status: "false", message: "----Invalid data/ missing fields-----name"})
//     }
//     if ( !email ) {
//         return res.status(400).json({status: "false", message: "----Invalid data/ missing fields----email"})
//     }
//     if ( !password ){
//         return res.status(400).json({status: "false", message: "----Invalid data/ missing fields-----password"})
//     }
//     if ( !role){
//         return res.status(400).json({status: "false", message: "----Invalid data/ missing fields-----role"})
//     }
    
//     const user = await User.create({name,email, password,role});
//     console.log("user response from mongo", user)
//     res.status(200).json({status:"true", message:"user created successfully.",data:user})

//     }catch(error){
//         console.log("error occured in register api", error.message);
//             res.status(500).json({status:"false", message:"user not created",error:error.message})
//     }


//     // console.log("req body data in register api ", req.body);
//     // //res.status(200).json({status: "true", message:"user is  registered", data:userdata});
//     // res.status(200).json({status: "true", message:"user is  registered"});

// })
// app.post
// app.delete
// get, post, put, patch, delete

app.listen(5001,()=>{
    console.log("server is listening on port 5001");
})

