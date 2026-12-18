// TEXT, IMAGE, author, 
import mongoose from 'mongoose'

const postschema = new mongoose.Schema({
    description:{
        type:String,
        required : true,
        trim: true,
        maxlength:[500, "post text must be 500 chars or fewer"]
    },
    image:{type:String,default: ""},
    imagetype: {type:String}, // eg. "image/png"
    imagebufferdata:{type:Buffer},

    author:{type:mongoose.Schema.Types.ObjectId, ref:"user", required:true},
  //  Likes:[{type:mongoose.Schema.Types.ObjectId, ref:"user"}]
},
{timestamps:true}
);
// postschema.index({author:1,createdAT:-1})

export default mongoose.model("post",postschema);