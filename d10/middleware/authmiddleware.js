import jwt from "jsonwebtoken";
export const verifyToken =(req,res, next)=>{
    const token = req.headers.authorization?.split(" ")[1];

    if(!token){
        return res.status(401).json({status:false, message: "token not found"})
    }
    const decoded = jwt.verify(token, process.env.JWTSECRET)

    if(!decoded){
        return res.status(401).json({status:false, message:" invalid token"})
    }
    req.user = decoded;
    next();
}
