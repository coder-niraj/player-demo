import {createUserWithEmailAndPassword,signInWithEmailAndPassword} from "firebase/auth"
import {auth,db} from "./firebase"
import {doc,setDoc} from "firebase/firestore"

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

export const registerEmail=async (data: RegisterData)=>{
    try{

        const userCredential = await createUserWithEmailAndPassword(
            auth,
            data.email,
            data.password,
        )
        const user = userCredential.user
        await setDoc(doc(db,"users",user.uid),{
            firstName:data.firstName,
            lastName:data.lastName,
            email:data.email,
            createdAt:new Date()
        })
        return user;
    }catch(Err){
        console.log('error occurred')
    }
}
export const loginEmail = async (data:LoginData) => {
    try{
        const userCredential= await signInWithEmailAndPassword(
            auth,
            data.email,
            data.password
        )
        return userCredential.user;
    }catch(err){
        console.log(err)
    }
}