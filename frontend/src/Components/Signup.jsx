import axios from 'axios'
import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'

const Signup = () => {

    const [name, setName] = useState("")
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const navigate = useNavigate()

    const addUser = async (e) => {
        e.preventDefault()
        try {            
            const res = await axios.post("http://localhost:7000/user/signup",
                {
                    username : name,
                    email : email,
                    password : password 
                },{
                     headers : {
                "Content-Type" : "application/json"
            }
                });

                  if (res.data.masg) {
                alert(res.data.masg);
                 navigate("/login")
            } else {
                if (res.data.error) {
                    alert(res.data.error);
                }
            }

        } catch (error) {
            alert(error.message)
        }
        

    }


     
    return (
       <>
       
        <div className="container mt-5">
      <div className="row justify-content-center">
        <div className="col-md-4">

          <h2 className="text-center mb-4">Signup</h2>

          <form onSubmit={addUser}>

            <div className="mb-3">
              <label className="form-label">Name</label>
              <input type="text" className="form-control" onChange={(e) => {setName(e.target.value)} } placeholder="Enter name" />
              {name}
            </div>

            <div className="mb-3">
              <label className="form-label">Email</label>
              <input type="email" className="form-control"  onChange={(e) => {setEmail(e.target.value)} } placeholder="Enter email" />
              
            </div>

            <div className="mb-3">
              <label className="form-label">Password</label>
              
              <input type="password" className="form-control"  onChange={(e) => {setPassword(e.target.value)} } placeholder="Enter password" />
            </div>

            <button type="submit" className="btn btn-primary w-100">
              Signup
            </button>

          </form>

          <div className="text-center mb-4 mt-3">
    <Link  to={'/login'}>Login</Link>
</div>

        </div>
      </div>
    </div>

       </>
    )
}

export default Signup
