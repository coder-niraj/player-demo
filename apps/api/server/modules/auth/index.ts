import express from "express"
let app = express.Router()
import { googleLogin,registerEmail } from '@org/firebase';
import { registerValidation } from "../../middleware";
app.post("/login",googleLogin);
app.post("/register",registerValidation,registerEmail);
export default {app}