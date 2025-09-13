import React from 'react'
import Navbar from "./Component/Navbar.jsx"
import Sidebar from './Component/Sidebar'

import {Routes , Route} from "react-router-dom"
import Add from './pages/Add.jsx'
import List from './pages/List.jsx'
import Orders from './pages/Orders.jsx'
import { ToastContainer } from 'react-toastify'

const App = () => {
  return (
    <div>
      <ToastContainer position='bottom-right'></ToastContainer>
      
      <Navbar></Navbar>
      <hr/>
      <div className='flex' >
        <Sidebar/>
        <Routes>
             <Route path="/add" element={<Add></Add>} ></Route>   
             <Route path="/list" element={<List></List>} ></Route>   
             <Route path="/orders" element={<Orders></Orders>} ></Route>   
        </Routes>
      </div>
    </div>
  )
}

export default App