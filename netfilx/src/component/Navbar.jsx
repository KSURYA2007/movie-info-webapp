import React from 'react'
import logo from '../Netflix-Logo.png'
import { Link } from 'react-router'

const Navbar = () => {
  return (
    <div className='flex space-x-8 items-center pl-4 py-3 select-none'>
      <img className='w-[100px] ' src={logo} alt="" />
      <h5 className='text-white'><Link to="/" id='home'>Home</Link></h5>
      <h5 className='text-white'><Link to="/mylist" id='list'>MyList</Link></h5>
    </div>
  )
}

export default Navbar
