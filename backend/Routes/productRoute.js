import express from "express"
import { add, editProduct, home, ProductDelete, updateProduct } from "../Controllers/productController.js"
import { verifyToken } from "../Middleware/userAuth.js"

const productRoute = express.Router()


productRoute.post("/add",verifyToken,add)
productRoute.get("/home",verifyToken,home)
productRoute.get("/edit/:id",editProduct)
productRoute.put("/update/:id",updateProduct)
productRoute.delete("/delete/:id",ProductDelete)

export default productRoute