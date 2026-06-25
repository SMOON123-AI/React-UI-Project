import React from 'react'
import LeftContent from './LeftContent'
import RightContent from './RightContent'

const Page1Content = (props) => {

  return (
    <div className='h-[90vh] px-12 pt-4 pb-10 flex gap-8'>
      <LeftContent />
      <RightContent users={props.users}/>
    </div>
  )
}

export default Page1Content