
import jwt from "jsonwebtoken";

export function verifyToken(req,res,next){

       let authHeaders = req.headers['authorization'];
 

       if(!authHeaders || !authHeaders.startsWith("murad ")){
         res.send({err : "token is NOt verifie"})
    }

    try{

    

    let token = authHeaders.split(" ")[1];
      let decode = jwt.verify(token,process.env.TOKEN_KEY)

      if(decode){
        
         req.user = decode
         next()
      }

    }catch(error){
         res.send({err : error.message})
    }

}