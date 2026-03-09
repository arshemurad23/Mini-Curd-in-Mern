import mongoose from "mongoose";


let productModel = mongoose.Schema({
    name : {
        type : String,
        required : true
    },
    description : {
        type : String,
        required : true
    },
    qty : {
        type : String,
        required : true
    },
    price : {
        type : String,
        required : true
    },
})

export default mongoose.model("product",productModel)