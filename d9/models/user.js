import mongoose from "mongoose";

export const userdata = new mongoose.Schema({
    name:{type:String},
    email:{type:String,unique:true},
    role:{type:String,enum:["student","admin"], default:"student"},
    password:{type:String}
})
export default mongoose.model("sampleUser",userdata);