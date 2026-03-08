import React from 'react'
import img1 from '../assets/img/dancingCoffee.gif'

function Loading() {
  return (
    <div className='flex justify-center h-[80vh] w-full'>
        <img className='w-[200px] object-contain' src={img1} alt="Dancing Coffee" />
    </div>
  )
}

export default Loading