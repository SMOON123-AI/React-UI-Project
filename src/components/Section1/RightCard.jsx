import React from 'react'

import RightCardContent from './RightCardContent'

const RightCard = (props) => {

  return (
    <div className='h-full flex-1 min-w-70 overflow-x-auto rounded-4xl overflow-hidden relative'>
      <img src={props.img} alt="Pfp" className='h-full w-full object-cover'/>
      <RightCardContent color={props.users.color} users={props.users} id={props.id}/>
    </div>
  )
}

export default RightCard
