import React from 'react'
import {assets} from "../assets/admin_assets/assets.js"
import { NavLink } from 'react-router-dom'

const Sidebar = () => {
  return (
    <div className='flex flex-col items-end gap-6 border-r min-h-screen pt-6 ps-8 text-sm' >
      <NavLink to="/add" className='border p-4 ms-12  w-full flex cursor-pointer items-center  justify-center gap-3'>
        <img className='invert h-8' src={assets.add_icon}></img>
        <p className='hidden md:block'>Add Items</p>
      </NavLink>

        <NavLink to="/list" className='border p-4 flex w-full cursor-pointer items-center justify-center gap-3'>
        <img className='invert' src={assets.order_icon}></img>
        <p className='hidden md:block'>List Items</p>
      </NavLink>

       <NavLink to="/orders" className='border p-4 flex w-full cursor-pointer items-center justify-center gap-3'>
        <img  className='invert  h-8 w-8'src={assets.order_icon}></img>
        <p  className='hidden md:block'>Total Orders</p>
      </NavLink>
    </div>
  )
}

export default Sidebar