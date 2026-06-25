import React from 'react'
import { CornerDownRight } from 'lucide-react';

const Navbar = () => {
  return (
    <div className='flex items-center justify-between px-12 py-6'>
      <h4 className='bg-black text-white rounded-full px-3 py-2 text-center tracking-widest text-[14px] font-normal cursor-pointer'>TARGET AUDIENCE</h4>
      <p className='bg-gray-50 px-5 py-0.5 uppercase rounded-full tracking-wider text-sm flex justify-between items-center cursor-pointer'><span className='mr-2'><CornerDownRight size={20}/></span>Digital Banking Platform</p>
    </div>
  )
}

export default Navbar