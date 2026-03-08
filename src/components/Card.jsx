import React from 'react'
import { useNavigate } from 'react-router-dom';

function Card({data}) {
  const navigate = useNavigate();

  return (
    <div className='md:w-[25%] p-4'>
        <div className='flex flex-col items-center hover:cursor-pointer' onClick={() => {navigate(`/${data.id}`)}}>
          <div className='w-[150px] h-[150px] rounded-full border overflow-hidden'>
            <img className='w-full h-full bg-[#1f3933]' src={data.img} alt='' />
          </div>
          <h3 className='text-center mt-3 text-[24px]'>{data.name}</h3>
        </div>
    </div>
  )
}

export default Card