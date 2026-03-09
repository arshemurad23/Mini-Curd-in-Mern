import productModel from "../Models/productModel.js"


export async function add(req, res) {
    const { name, description, qty, price } = req.body
    try {
        if (!name || !description || !qty, !price) {
            res.send({ masg: "any filed empty" })
        }
        let addProduct = await new productModel({ name: name, description: description, qty: qty, price: price })
        await addProduct.save()
        res.send({masg : "product inserted "})
    } catch (error) {
        res.send({ error: error.message })
    }
}

export async function home(req, res) {
    let allProduct = await productModel.find()
    res.send({ product: allProduct })
}

export async function ProductDelete(req, res) {

    try {

        let id = req.params.id

        const deleteProduct = await productModel.findByIdAndDelete(id)

        if (deleteProduct) {
            res.send({ masg: "Product Deleted" })
        }

    } catch (error) {
         res.send({ err: error.message })

    }


}

export async function editProduct(req, res) {

    let id = req.params.id

    try {
        const editProduct = await productModel.findById(id)

        if (editProduct) {
            res.send({ product: editProduct })
        }

    } catch (error) {
        res.send({ err: error.message })



    }
}


export async function updateProduct(req, res) {

    let id = req.params.id

    try {
        const updatedProduct = await productModel.findByIdAndUpdate(
            id,
            req.body    // updated product return kare
        );

        if (updateProduct) {
            res.send({ masg: "product update" })
        }

    } catch (error) {
        res.send({ err: error.message })



    }
}
