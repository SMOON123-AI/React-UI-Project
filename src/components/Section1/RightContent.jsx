import React from 'react'
import RightCard from './RightCard'

const RightContent = (props) => {
  
  
  return (
    <div id='right' className='bg-stone-100 p-6 h-full w-3/4 flex flex-nowrap overflow-x-auto gap-5'>
      {props.users.map((elem,index)=>{
        return <RightCard img={elem.img} key={index} users={elem} id={index}/>
      })}
    </div>
  )
}

export default RightContent