// TEXT, IMAGE, author, 
import mongoose from 'mongoose'

const postschema = new mongoose.Schema({
    text:{
        type:String,
        required : true,
        trim: true,
        maxlength:500
    },
    image:{
        type:String,
        default: "",
        image
    },
    author:{}
})
export default mongoose