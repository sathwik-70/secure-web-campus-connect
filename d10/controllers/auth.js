import "dotenv/config"
import jwt from "jsonwebtoken";
import router from "../routes/authRoutes.js";
import sampleUser from "../models/user.js";
import bcrypt from "bcrypt";

export const regcontroller = async(req,res)=>{
    try{
            const {name,role,email,password}= req.body;
            
            if(!email ){
                return res.status(400).json({status:"false",message:"Missing required fields----- email"})
            }if(!password){
                return res.status(400).json({status:"false",message:"Missing required fields------ password"})
            }
            if(!name){
                return res.status(400).json({status:"false",message:"Missing required fields-----name"})
            }
            if(!role){
                return res.status(400).json({status:"false",message:"Missing required fields----------role"})
            }


            if(typeof email !== "string" || typeof password !== "string"){
                return res.status(400).json({status:"false",message:"invalid input---------type not match"})
            }
            if(password.length < 7){
                res.status(400).json({status:"false",message:"invalid input---------pass length not match"})
            }
            
            const alreadyuser = await sampleUser.findOne({email})
            if(alreadyuser){
                return res.status(404).json({status:"false",message:"user already registered"});
            }

            const hashedpass = await bcrypt.hash(password,10);

            const user = await sampleUser.create({name,email,password:hashedpass,role})
             console.log("user response from mongo", user)
            res.status(200).json({status:"true", message:"user created successfully.",data:user})

        }
        catch(error){
            console.log("error:",error)
        }
}


export const logincontroller= async(req,res)=>{
    try{
        console.log("req.body",req.body);
        const { email,password} = req.body;
            if(!email || !password){
                return res.status(400).json({status:"false",message:"Missing required fields"})
            }
            if(typeof email !== "string" || typeof password !== "string"){
                return res.status(400).json({status:"false",message:"invalid input---------type not match"})
            }
            const user = await sampleUser.findOne({email})

            // If user not found in dtabase, 401 user does not exist
            if(!user){
                return res.status(404).json({status:"false",message:"user not found in database"});
            }
            // validation password hash 
            const isvalidpassword = await bcrypt.compare(password,user.password);
            if (!isvalidpassword){
                res.status(401).json({status:"false", message:"--------------password is not valid.---------"})
            }

            const payload = {name: user.name, 
                id:user._id,
                role: user.role
            }
            
            const secret = process.env.JWTSECRET;

            const token = jwt.sign(payload, secret , { expiresIn: "15m" });

            res.status(200).json({status:"true",message:"user found", token:token})

            // res.status(200).json({status:"true",message:"user found", data:user})
            console.log("data: ", user);
    }
    catch(error){
        console.log("error occured in login", error.message);
    }
}


