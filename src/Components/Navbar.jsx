import React from 'react'
import { Link } from 'react-router-dom'

const Navbar = () => {
  return (
    <div className='w-full fixed top-0 left-0 z-[99] flex items-center justify-center bg-zinc-800'>
        <nav className='w-[75%] py-5 flex justify-between'>
            <Link className='text-3xl font-bold' to={'/'} >WorldAtlas</Link>
            <div className="links flex gap-10">
                <Link className='text-xl font-semibold duration-300 ease-linear hover:scale-[1.2]' to={'/'}>Home</Link>
                <Link className='text-xl font-semibold duration-300 ease-linear hover:scale-[1.2]' to={'/about'}>About</Link>
                <Link className='text-xl font-semibold duration-300 ease-linear hover:scale-[1.2]' to={'/country'}>Country</Link>
                <Link className='text-xl font-semibold duration-300 ease-linear hover:scale-[1.2]' to={'/contact'}>Contact</Link>
            </div>
        </nav>
    </div>
  )
}

export default Navbar