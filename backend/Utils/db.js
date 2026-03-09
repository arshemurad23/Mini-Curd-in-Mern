import mongoose from "mongoose"; 


export async function dbConnect(){

    try{

        let con = await mongoose.connect(process.env.DB_URL)
        console.log("dbConnected")

    }catch(error){
        console.log(error.message)
    }


}