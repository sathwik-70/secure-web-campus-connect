export const requireadmin = (req, res, next)=>{
    if(req.user.role !== "admin"){
        return res.status(403).json({staus:false, message: " Access denied, Admins only"})
    }
    next();
}