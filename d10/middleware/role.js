

export function requiredrole(role){
    return function (req, res, next){

        if(req.user.role !== "admin"){
            res.status(400).json({status: false, message:" need to be an admin "})
        }
        next();
    }
}