// Middle ware types: --- application level app.use(logger),
//  routerlevel -- router.use(auth), 
// builtin -- express.json(). express.state(),
//  thirdparty -- cors, multer
//  error handling -- (err,req,res,next)


export  const mymiddleware =(req,res,next) =>{
    const data = req.body;
    if(data.username != "ravi"){

        console.log();
        console.log("user not matched at middleware");

        return res.status(401).json({
            status: false,
            message: "unauthorized access"
        });
    }
    console.log("Iam middleware and this is the data",data);
    next();

}
export const middleman =(req,res,next) =>{
    const data = req.body;
    console.log("Iam middleman and this is the data",data);
    next();
}