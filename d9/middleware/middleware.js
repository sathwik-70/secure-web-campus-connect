
export const mymidware = (req,res,next)=>{
    const data = req.body;
    console.log("data in middleware: ",data);
    next();
}