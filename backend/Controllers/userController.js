import bcrypt from "bcrypt"
import jwt from "jsonwebtoken"
import dotenv from "dotenv"
import userModel from "../Models/userModel.js"
dotenv.config()


export async function signup(req, res) {
    const { username, email, password } = req.body
    try {
        if (!username || !email || !password) {
          return   res.send({ error: "any filed empty" })
        }
        let make_hash_Passwrod = await bcrypt.hash(password, 10)
        let addUser = await new userModel({ username: username, email: email, password: make_hash_Passwrod })
        await addUser.save()
        res.send({ masg : "user inserted "})
    } catch (error) {
        res.send({ error: error.message })
    }
}


export async function login(req, res) {
    const { email, password } = req.body
    try {
        if (!email || !password) {
        return    res.send({ error: "any filed empty" })
        }
        let User = await userModel.findOne({ email })
        if (User) {
            let make_plan_password = await bcrypt.compare(password, User.password)
            if (make_plan_password) {
                
                let token = await jwt.sign({username : User.username , email : User.email} , process.env.TOKEN_KEY ,  {expiresIn: "1d"} )
                res.send({ masg: "ok" , userinfo : User ,  jwtoken : token })

            } else {
                res.send({ error: "email or password is worng" })
            }
        } else {
            res.send({ error: "email or password are worng" })
        }
    } catch (error) {
        res.send({ error: error.message })
    }
}


