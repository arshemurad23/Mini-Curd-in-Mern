import React from 'react'
import { Navigate, useNavigate } from 'react-router-dom'

const ProtectedRoute = ({children}) => {
  
    const navigate = useNavigate()

    let token = localStorage.getItem("jwtoken")
    if(!token){

     
        return <Navigate to={"/login"} replace />

    }
  
    return children

}

export default ProtectedRoute
