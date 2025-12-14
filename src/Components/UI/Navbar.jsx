import React from 'react'
import { NavLink } from 'react-router-dom'

const Navbar = () => {
  return (
    <div className='flex justify-center items-center gap-6 bg-[#1c2430] py-2.5'>
      <NavLink className={(e) => { return e.isActive ? "list" : "list-none text-white text-[18px] font-medium" }} to={"/"}>
        <li className='list-none' >Home</li>
      </NavLink>

      <NavLink className={(e) => { return e.isActive ? "list" : "list-none text-white text-[18px] font-medium" }} to={"/allpastes"}>
        <li className='list-none'>Pastes</li>
      </NavLink>
    </div>
  )
}

export default Navbar