import express from "express"
import dotenv from "dotenv"
import userRoute from "./Routes/userRoute.js"
import { dbConnect } from "./Utils/db.js"
import productRoute from "./Routes/productRoute.js"
import cors from "cors"

const app = express()
app.use(express.json())
dotenv.config()
dbConnect()
app.use(cors())

app.use("/user",userRoute)
app.use("/product",productRoute)








app.listen(process.env.PORT,()=>{
    console.log("server runing")
})
