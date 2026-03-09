import axios from 'axios';
import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom';


const AddProduct = () => {

  

    const navigate = useNavigate()
    const [product , setProduct] = useState({

        name : "",
        des : "",
        qty : "",
        price : "",

    });

    const handleChange = (e)=>{
        setProduct({
            ...product,
            [e.target.name] : e.target.value
        })
    }

    const AddProduct = async (e)=>{

        e.preventDefault()
        try {
            
              let token = localStorage.getItem("jwtoken") 

     if (!token) {
        navigate('/login')
      }

            const res = await axios.post("http://localhost:7000/product/add",{
                  name: product.name,
                description: product.des,
                qty: product.qty,
                price: product.price,
            },{
                headers :{
                    Authorization : `murad ${token}`
                }
            })

            if(res.data.masg){
                 alert(res.data.masg)
                navigate('/')
            }else{
                alert(res.data.err)
            }

        } catch (error) {
            console.log(error.message)
        }
    }



  return (
   
   
    <>
            <div className="container mt-5">
                <h2>Product Form</h2>
                <form  onSubmit={AddProduct}>
                    <div className="mb-3">
                        <label className="form-label">Name </label>
                        <input                      
                            type="text"
                            className="form-control"
                            placeholder="Enter name"
                            name='name'
                            onChange={handleChange}
                        />
                    </div>

                    <div className="mb-3">
                        <label className="form-label">Description </label>
                        <input
                            type="text"
                            className="form-control"
                            placeholder="Enter Description"
                            name='des'
                           onChange={handleChange}
                        />
                    </div>

                    <div className="mb-3">
                        <label className="form-label">Quantity </label>
                        <input
                            type="number"
                            className="form-control"
                            placeholder="Enter quantity"
                            name='qty'
                            onChange={handleChange}
                        />
                    </div>

                    <div className="mb-3">
                        <label className="form-label">Price </label>
                        <input
                            type="number"
                            className="form-control"
                            placeholder="Enter price"
                            name='price'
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

export default AddProduct
