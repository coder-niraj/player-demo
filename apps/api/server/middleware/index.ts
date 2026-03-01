import {Request,Response,NextFunction} from "express"
import {auth} from "../config/admin"
export async function tokenVerification(req:Request,res:Response,next:NextFunction){
    try{
        const header = req.headers.authorization;
        if(!header){
            return res.status(401).json({
                message: "no token delivered"
            })

        }
        let token = header.split(" ")[1]
        const decoded = await auth.verifyIdToken(token)
        (req as any).user = decoded;
        next();
    }catch(Err){
        return res.status(401).json({
            message: "error occurred"
        })
    }
}