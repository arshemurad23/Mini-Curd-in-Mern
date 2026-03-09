import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'

const Home = () => {

  const navigate = useNavigate()
  const location = useLocation()
  const userinfo = location.state?.userinfo


  const [product, setProduct] = useState([])

  const getProduct = async () => {

    try {
      const token = localStorage.getItem("jwtoken")
      if (!token) {
        navigate('/login')
      }

      let res = await axios.get("http://localhost:7000/product/home", {
        headers: {
          Authorization: `murad ${token}`
        }
      })

      if (res.data.err) {
        alert(res.data.err)
        localStorage.removeItem("jwtoken")
        navigate("/login")
      }
      setProduct(res.data.product)
    } catch (error) {
      console.log(error.message)
    }
  }
  useEffect(() => {
    getProduct()
  }, [product])


  // ================================================

  const deleteProduct = async (id) => {


    try {
      const res = await axios.delete(`http://localhost:7000/product/delete/${id}`)
      if (res.data.masg) {
        console.log(res.data.masg);
      } else {
        console.log(res.data.err);
      }
    } catch (error) {
      console.log(error.message);
    }


  }

  const logout = () => {
    let token = localStorage.removeItem("jwtoken")
    navigate("/login")
  }

  return (
    <>

      <div className="container ">
        <h2> Username is : {userinfo?.username || "Guest"}</h2>

      </div>


      <div className="container mt-5">
        <h2 className="mb-4 text-center">Products List</h2>

        <div>
          <p> <button className='btn btn-info' onClick={logout}>Logout</button></p>
          <p className='text-right dislay-3'><Link to={'/addproduct'}>Add Product</Link></p>
        </div>

        <table className="table table-bordered table-striped mt-3">
          <thead className="table-dark">
            <tr>
              <th>#</th>
              <th>Name</th>
              <th>Description</th>
              <th>Qty</th>
              <th>Price</th>
              <th>Edit</th>
              <th>Drop</th>

            </tr>
          </thead>

          <tbody>
            {product.map((item, index) => (
              <tr key={item._id}>
                <td>{index + 1}</td>
                <td>{item.name}</td>
                <td>{item.description}</td>
                <td>{item.qty}</td>
                <td>{item.price}</td>

                <td>
                  <button className="btn btn-warning" onClick={() => navigate(`/editproduct/${item._id}`)} >Edit</button>
                </td>

                <td>
                  <button className="btn btn-danger" onClick={() => deleteProduct(item._id)}>Delete</button>
                </td>


              </tr>
            ))}
          </tbody>
        </table>
      </div>

    </>
  )
}

export default Home
