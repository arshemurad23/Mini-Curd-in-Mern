import axios from 'axios';
import React, { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'

const EditProduct = () => {
    const navigate = useNavigate()
    const { id } = useParams();
    const [product, setProduct] = useState({
        name: "",
        description: "",
        qty: "",
        price: ""
    });

    const handleChange = (e) => {
        setProduct({
            ...product,
            [e.target.name]: e.target.value
        })
    }

    const ProductInfo = async () => {
        try {
            const res = await axios.get(`http://localhost:7000/product/edit/${id}`)
            if (res.data.product) {
                setProduct(res.data.product)

            }
        } catch (error) {
            console.log(error.message);
        }
    }
    useEffect(() => {
        ProductInfo()
    }, [])
    // ==========================================================================


    const updateProduct = async (e) => {

        e.preventDefault()
        try {

            const res = await axios.put(`http://localhost:7000/product/update/${id}`, {
                name: product.name,
                description: product.description,
                qty: product.qty,
                price: product.price,
            })

            if (res.data.masg) {
                alert(res.data.masg)
                navigate("/")
            } else {
                alert(res.data.error)
            }

        } catch (error) {
            alert(error.message)
        }


    }




    return (

        <>
            <div className="container mt-5">
                <h2>Edit Product Form</h2>
                <form onSubmit={updateProduct} >
                    <div className="mb-3">
                        <label className="form-label">Name {product.name} </label>
                        <input
                            name="name"
                            value={product.name}
                            type="text"
                            className="form-control"
                            placeholder="Enter name"
                            onChange={handleChange}
                        />
                    </div>

                    <div className="mb-3">
                        <label className="form-label">Description </label>
                        <input
                            name="description"
                            value={product.description}
                            type="text"
                            className="form-control"
                            placeholder="Enter Description"
                            onChange={handleChange}
                        />
                    </div>

                    <div className="mb-3">
                        <label className="form-label">Quantity </label>
                        <input
                            name="qty"
                            value={product.qty}
                            type="number"
                            className="form-control"
                            placeholder="Enter quantity"
                            onChange={handleChange}
                        />
                    </div>

                    <div className="mb-3">
                        <label className="form-label">Price </label>
                        <input
                            name="price"
                            value={product.price}
                            type="number"
                            className="form-control"
                            placeholder="Enter price"
                            onChange={handleChange}
                        />
                    </div>

                    <button type="submit" className="btn btn-primary">
                        Submit
                    </button>
                </form>
            </div>
        </>

    )
}

export default EditProduct

