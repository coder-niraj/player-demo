
import {authAdmin,db} from "./admin"
import {Request,Response} from "express"
// import {doc,setDoc,getDoc} from "firebase-admin/firestore"
 export type RegisterData = {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
};

export type LoginData = {
  email: string;
  password: string;
};

export const registerEmail=async (req:Request,res:Response)=>{
    try{
        const data = req.body;
        const user = await authAdmin.createUser({
            email: data.email,
            password:data.password,
        }) 
       
        await db.collection("users").doc(user.uid).set({
            firstName:data.firstName,
            lastName:data.lastName,
            email:data.email,
            role:"user",
            createdAt:new Date()
        })
        res.status(200).json({
          success:true,
          data:user,
          message:"user Registered Successful"
        }) 
          
    }catch(Err){
      console.log(Err)
        res.status(401).json({
          success:false,
          message:"error occured"
        }) 
    }
}


export async function googleLogin(req: Request, res: Response) {
  try {
    const {idToken} = req.body;

    if (!idToken) {
      return res.status(401).json({success:false, message: "No token" });
    }
    const decoded = await authAdmin.verifyIdToken(idToken);
    const userRef = db.collection("users").doc(decoded.uid)
    const userSnap = await userRef.get()
    if(!userSnap.exists){
        await userRef.set({
        email: decoded["email"],
        name: decoded["name"]||"",
        // picture: decoded["picture"]||"",
        role: "viewer",
        createdAt: new Date(),
        },
      {merge:true})
    }
    return res.json({
        success:true,
        data: {
             uid: decoded["uid"],
             email: decoded["email"],
             name:decoded["name"],
            },
            message:"google login successful"
        });
  } catch (error) {
    return res.status(401).json({success:false, message: "Invalid token" });
  }
}