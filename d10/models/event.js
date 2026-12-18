// title, description , data , venue, createdby, timestamp
import mongoose, { mongo } from "mongoose";

const eventschema = new mongoose.Schema({
    title: {type:String, required: [true, "Event title is required"], trim: true},
    description: {type:String, default: ""},
    date: {type: Date, required:[true,"Event date is required"]},
    venue: {type: String, default:""},
    createdby:{type: mongoose.Schema.Types.ObjectId, ref:"user"},
    },
    {timestamps:true}
);
export default eventschema;