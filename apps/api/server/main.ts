import express from "express";
import auth from "./modules/auth/index"
import logger from "morgan"
import cors from "cors"


import dotenv from "dotenv"
import { languageMiddleware } from "./middleware";
const app = express();
dotenv.config()
app.use(languageMiddleware)
app.use(express.json());
app.use(express.urlencoded({extended:false}));
app.use(logger('dev'));
app.use(cors());
app.use("/auth",auth.app);

app.listen(3001, () => {
  console.log(`Server running on http://localhost:${process.env.PORT}`);
});