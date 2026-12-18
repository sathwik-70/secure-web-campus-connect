// import {Router} from "express";
import User from "../models/user.js";

export const registerusercontroller=async(req,res)=>{
     try{
            // res.status(200).json({message:"register route"});
        const {name, email,password,role}= req.body;
        // const userdata ={
        //     name:name,
        //     email:email,
        //     password:password,
        //     role: role
        // }
    

        // This is a required fields validation
        // if (!name || !email || !password || !role){
        //     return res.status(400).json({status: "false", message: "----Invalid data/ missing fields-----"})
        // }
        if (!name){
            return res.status(400).json({status: "false", message: "----Invalid data/ missing fields-----name"})
        }
        if ( !email ) {
            return res.status(400).json({status: "false", message: "----Invalid data/ missing fields----email"})
        }
        if ( !password ){
            return res.status(400).json({status: "false", message: "----Invalid data/ missing fields-----password"})
        }
        if ( !role){
            return res.status(400).json({status: "false", message: "----Invalid data/ missing fields-----role"})
        }
        
        const user = await User.create({name,email, password,role});
            console.log("user response from mongo", user)
            res.status(200).json({status:"true", message:"user created successfully.",data:user})
    
        }catch(error){
            console.log("error occured in register api", error.message);
                res.status(500).json({status:"false", message:"user not created",error:error.message})
        }
}
