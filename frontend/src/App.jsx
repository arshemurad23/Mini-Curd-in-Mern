import { Route, Routes } from "react-router-dom"
import Home from "./Components/Home"
import Login from "./Components/Login"
import Signup from "./Components/Signup"
import ProtectedRoute from "./Components/ProtectedRoute"
import EditProduct from "./Components/EditProduct"
import AddProduct from "./Components/AddProduct"

function App() {
  return (
    <>


<Routes>
  
  <Route path="/" element={
    <ProtectedRoute> 
      <Home />
    </ProtectedRoute>}/>

  <Route path="/login" element={<Login />}/>
  <Route path="/signup" element={<Signup />}/>
  <Route path="/addproduct" element={
     <ProtectedRoute> 
     <AddProduct />
    </ProtectedRoute>}/> 
   
  <Route path="/editproduct/:id" element={<EditProduct />}/>

</Routes>
    </>
  )
}

export default App
