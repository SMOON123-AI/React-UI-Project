import React from 'react'

const HeroText = () => {
  return (
    <div className='flex flex-col p-6 flex-1'>
      <h1 className='flex flex-col items-start font-bold text-2xl sm:text-2xl md:text-3xl lg:text-4xl leading-[1.1] flex-1 text-shadow-sm'>
        <span>Prospective</span>
        <span className='bg-gray-200 rounded-full pt-0.5 pb-1 px-1.5'>customer</span>
          <span>segmentation</span>
        </h1>
        <p className='text-gray-600
        mt-5 py-5 text-xl font-light flex-1 text-shadow-xs'>Depending on customer satisfaction and access to banking products, potential target audience can be divided into five customer segments</p>
    </div>
  )
}

export default HeroText
