import express from "express";
import cors from "cors";
import { mymidware } from "./middleware/middleware.js";
import dbconnect from "./config/mongodb.js";
import sampleUser, { userdata } from "./models/user.js"
import authorisedroutes from "./routes/authRoutes.js"
import { regcontroller ,logincontroller} from "./controllers/auth.js";
import { verifyToken } from "./middleware/authmiddleware.js";
import { requireadmin } from "./middleware/rolemiddleware.js";
import  postroutes from "./routes/postRoutes.js";

const app = express();

app.use(cors({origin : process.env.FRONTENDURL || "https://localhost:5173"}))

app.use(express.json())
app.use(mymidware)


await dbconnect();
app.get("/login",(req,res)=>{
    res.status(200).send("This is login page api call");
})

// app.post("/login",(req,res)=>{
//     const data = req.body;
//     console.log("data:",data)
//     res.status(200).json({status:"true",message:"Data is sent from post method"})
// })

// app.post("/register",async(req,res)=>{
//     try{
//         const {name,role,email,password}= req.body;
        
//         const user = await sampleUser.create({name,email,password,role})
//          console.log("user response from mongo", user)
//         res.status(200).json({status:"true", message:"user created successfully.",data:user})
//     }
//     catch(error){
//         console.log("error:",error)
//     }
// })



// since login and register routes are in authRoute.js, we can use both from one end point
app.use("/api/route/auth", authorisedroutes)
// app.post("/login", logincontroller)

app.use("/post", postroutes);

app.delete("/deleteuser", async(req,res)=>{
    const {email} = req.body;
    if(!email){
        return res.status(401).json({status : false, message: "email is missing"})
    }
    const deleteddata = await sampleUser.deleteOne({email})
    console.log("delted value ", deleteddata)

    if(!deleteddata){
        return res.status(401).json({status:false, message: "user is not deleted,  try again"})
    }
    res.status(200).json({status:true, message:"User deleted successfully"})
})

app.get("/getuser",verifyToken,requireadmin,async(req,res)=> {
    const userdata = await sampleUser.find();
    if(!userdata){
        return res.status(401).json({status:false,message:"no user found"});
    }
    res.status(200).json({status: true, message: "user fetched successfully", data:userdata})
    console.log("userdata", userdata);
})

// using the query paramsss getting  the data'
app.get("/findoneuser", verifyToken, requireadmin, async(req,res)=>{
    const {email} = req.query;
    
    if(!email){
        return res.status(401).json({status: false, message: "email is missing"})
    }
    const userdata = await sampleUser.findOne({email});
    if(!userdata){
        return res.status(401).json({status:false,message:"no user found"});
    }
    res.status(200).json({status: true, message: "user fetched successfully", data:userdata})
    console.log("userdata", userdata);
})

/// using the params
app.get("/findoneuser/:email", verifyToken, requireadmin, async(req,res)=>{
    const {email} = req.params;
    

    if(!email){
        return res.status(401).json({status: false, message: "email is missing"})
    }
    const userdata = await sampleUser.findOne({email});
    if(!userdata){
        return res.status(401).json({status:false,message:"no user found"});
    }
    res.status(200).json({status: true, message: "user fetched successfully", data:userdata})
    console.log("userdata", userdata);
})


app.patch("/updateuser",requireadmin,async(req,res)=> {
    const {email,name}= req.body;
    if(!email || !name){
        return res.status(401).json({status:false,message:"email is missing"});
    }
    const updatedvalue = await sampleUser.updateOne({email},{name});
    if(!updatedvalue){
        return res.status(401).json({status:false,message:"user not updated"});
    }
    res.status(200).json({status: true, message: "user updated successfully", data:userdata})
    console.log("Updatad value", updatedvalue);
})

//replace one mehtod
app.put("/updateuserrole", async(req,res)=>{
      const {email,name}= req.body;
    if(!email || !name){
        return res.status(401).json({status:false,message:"email or name is missing"});
    }
    const updatedvalue = await sampleUser.replaceOne({email},{name});
    if(!updatedvalue){
        return res.status(401).json({status:false,message:"user not updated"});
    }
    res.status(200).json({status: true, message: "user updated successfully", data:userdata})
    console.log("Updatad value", updatedvalue);
})

// app.post("/login",async(req,res)=>{
//     const { email,password} = req.body;
//     if(!email || !password){
//         return res.status(400).json({status:"false",message:"Missing required fields"})
//     }
//     const user = await sampleUser.findOne({email})
//     if(!user){
//         return res.status(404).json({status:"false",message:"user not found in database"});
//     }
//     console.log("data:",user)
//     // res.status(200).json({status:"true",message:"Data is sent from post method"})
//     // if(user && user.password){
//     //     res.status(200).json({status:"true",message:"user found", data:user})
//     // }
//     res.status(200).json({status:"true",message:"user found", data:user})
//     console.log("data: ", user);
// })

app.listen(5007, ()=>{  
    console.log("server is running on port 5007")
})



