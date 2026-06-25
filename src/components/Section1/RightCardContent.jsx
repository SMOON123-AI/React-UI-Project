import React from 'react'
import { MoveRight } from 'lucide-react'

const RightCardContent = (props) => {

  return (
    <div className='absolute top-0 right-0  h-full w-full p-6 flex flex-col justify-between items-start'>
        <h1 className='bg-white font-medium text-xl w-9 h-9 rounded-full flex items-center justify-center leading-none'>{props.id + 1}</h1>
        <div className='flex flex-col'>
          <p className='text-white text-lg leading-relaxed mb-10 text-shadow-lg'>{props.users.intro}</p>
          <div style={{backgroundColor: props.color}} className='flex items-center justify-between mt-3 p-1 rounded-full text-white cursor-pointer'>
            <button className='ml-2 cursor-pointer'>{props.users.tag}</button>

            <button className='mr-3 cursor-pointer'><MoveRight /></button>
          </div>
        </div>
      </div>
  )
}

export default RightCardContent