import React from 'react'
import { HiOutlineArrowLongRight } from "react-icons/hi2";

const Hero = () => {
  return (
    <div className='w-full mt-30 flex justify-between'>
      <div className="left w-[50%] flex flex-col justify-center">
        <h1 className='text-5xl font-bold mb-5'>Explore the World, One Country at a Time.</h1>
        <h3 className='text-xl mb-5'>Discover the history, culture, and beauty of every nation. Sort, search, and filter through countries to find the details you need.</h3>
        <div className="btn">
          <button className='flex items-center gap-4 px-7 py-2 text-lg rounded-full border border-zinc-700 cursor-pointer'>Start Exploring <HiOutlineArrowLongRight/> </button>
        </div>
      </div>
      <div className="right">
        <img src="/World.png" alt="World" />
      </div>
    </div>
  )
}

export default Hero