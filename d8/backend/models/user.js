import mongoose from "mongoose";
//  const mongoose = require("mongoose");


export const usermodel = new mongoose.Schema({
  name:{type:String , required: true, minlength: 3},
  email: {type:String,required: true,unique:true},
  role: {type: String, enum:["student","admin"],default:"student"},
  password:{type:String,required: true}
})

// const  User = mongoose.model("User", usermodel);
export default mongoose.model("User", usermodel);