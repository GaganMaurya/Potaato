import React from 'react'
import {assets} from "../assets/admin_assets/assets.js"

const Navbar = () => {
  return (
    <div className='flex justify-between px-12 items-center py-4' >
     <img className='invert h-12  md:h-16' src={assets.logo}></img>
     <img className="hidden md:block w-12 h-12" src={assets.profile_image}></img>
    </div>
  )
}

export default Navbar