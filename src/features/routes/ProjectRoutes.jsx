import React from 'react'
import { Routes ,Route} from 'react-router'
import Home from '../home/pages/Home'
import Form from '../form/pages/Form'
import Product from './../product/pages/Product.jsx';
function ProjectRoutes() {
  return (
   <Routes>
    <Route path='/' element={<Home></Home>}></Route>    
    <Route path='/home' element={<Home></Home>}></Route>
    <Route path='/form' element={<Form></Form>}></Route>
    <Route path='/product/:name' element={<Product></Product>}></Route>
   </Routes>
  )
}

export default ProjectRoutes