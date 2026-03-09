import axios from 'axios'
import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'

const Login = () => {

       const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const navigate = useNavigate()

    const loginUser = async (e) => {
        e.preventDefault()
        try {            
            const res = await axios.post("http://localhost:7000/user/login",
                {
                   
                    email : email,
                    password : password 
                },{
                     headers : {
                "Content-Type" : "application/json"
            }
                });

                  if (res.data.masg) {
                alert(res.data.masg);
                localStorage.setItem("jwtoken" , res.data.jwtoken ) 
                navigate("/",{
                  state : { userinfo : res.data.userinfo }
                })
            } else {
                if (res.data.error) {
                     localStorage.removeItem("jwtoken");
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

          <h2 className="text-center mb-4">Login</h2>

          <form onSubmit={loginUser} >

          

            <div className="mb-3">
              <label className="form-label">Email</label>
              <input type="email" className="form-control"  onChange={(e) => {setEmail(e.target.value)} } placeholder="Enter email" />
              
            </div>

            <div className="mb-3">
              <label className="form-label">Password</label>
              
              <input type="password" className="form-control"  onChange={(e) => {setPassword(e.target.value)} } placeholder="Enter password" />
            </div>

            <button type="submit" className="btn btn-primary w-100">
              Login
            </button>

          </form>
<div className="text-center mb-4 mt-3">
    <Link  to={'/signup'}>signup</Link>
</div>


        </div>

      </div>
    </div>

   </>
  )
}

export default Login
