import React from 'react';
import HeroText from './HeroText';
import ArrowText from './ArrowText';


const LeftContent = () => {
  return (
    <div className='bg-stone-50 h-full w-1/4 flex flex-col justify-between py-2 px-2 min-w-70'>
      <HeroText />
      <ArrowText />
    </div>
  )
}

export default LeftContent