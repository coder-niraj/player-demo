import {Request,Response,NextFunction} from "express"
import {auth} from "../config/admin"
import { backendI18n } from "@org/i18n"
export async function registerValidation(req:Request,res:Response,next:NextFunction){
    req.body.email = (req.body.email+"").toLowerCase()
    const {firstName,lastName,email,password}=req.body
    if(firstName&&lastName&&email&&password){
        req.user=req.body;
        next()
    }
    else if(!firstName){
    res.status(401).json({
        success:false,
        message: req.t("auth:enterFirstName"),
    })        
    }
    else if(!lastName){
        res.status(401).json({
        success:false,
        message: req.t("auth:enterLastName"),
    })   
    }
    else if(!email){
        res.status(401).json({
        success:false,
        message: req.t("auth:enterEmail"),
    })   
    }
    else if(!password){
        res.status(401).json({
        success:false,
        message: req.t("auth:enterPassword"),
    })   
    }
    else{
        res.status(401).json({
        success:false,
        message: req.t("auth:enterRequiredDetails"),
    })   

    }
}

export function requireRole(role: string) {
  return (req, res, next) => {
    const user = (req as any).user;

    if (!user || user.role !== role) {
      return res.status(403).json({ message: "Forbidden" });
    }

    next();
  };
}

export const languageMiddleware = (req:Request,res:Response,next:NextFunction) =>{
     const langHeader = req.headers["accept-language"]

  const lang =
    typeof langHeader === "string"
      ? langHeader.split(",")[0]
      : "en"

  // Create request-specific translator
  req.t = backendI18n.getFixedT(lang)

  next()
}