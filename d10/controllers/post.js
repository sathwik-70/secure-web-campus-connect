
import post from "../models/post.js";

// controller to post a post
export const createPostcontroller= async(req,res)=> {
    try{
        const {description }= req.body;
        const userId = req.user.id;
        if(!description){
            return res.status(400).json({status: false, message: "description is missing."})
        }
        if(!userId){
            return res.status(400).json({status: false, message: "userId is missing."})
        }

        const imagebufferdata = req.file ? req.file.buffer: null;
        const imagetype= req.file ? req.file.mimetype:null; // no data found

        // const postdata =await post.create(description,imagebufferdata, imagetype, userId)
        const postdata = await post.create({description:description, imagebufferdata, imagetype, author:userId})


        return res.status(200).json({status:true, message:" post created successfully.", data:postdata})
    }
    catch(error){
        return res.status(400).json({status: false,message: error.message})
    }
}