import React, { use } from 'react'
import { useNavigate } from 'react-router-dom';

function Categories({data}) {
    const navigate = useNavigate();
    const newData = [];

    data.filter(itm => {
        let isThere = false;
        newData.forEach(nitm => {
            if(nitm.subcategory == itm.subcategory) {
                isThere = true;
            }
        })
        if(!isThere) {
            newData.push(itm);
        }
    })

  return (
    <div className='w-full md:max-w-[800px] md:mx-auto'>
        <h1 className='text-[35px] font-bold mb-16'>Menu</h1>
        <h2 className='text-[30px] font-bold'>Drinks</h2>
        <hr className='bg-gray-400 border-0 h-[.8px] my-5' />
        <div className='flex flex-wrap flex-col md:flex-row'>
            {newData.map(itm => {
            return (
                <div key={itm.subcategory} className='flex items-center w-[50%] py-2 hover:cursor-pointer' onClick={() => navigate(`${itm.subcategory}`) }>
                    <img className='w-[120px] h-[120px] bg-[#1f3933] object-cover rounded-full border' src={itm.img} alt='' />
                    <p className='ml-3 text-[22px]'>{itm.subcategory}</p>
                </div>
            )
            })}
        </div>
    </div>
  )
}

export default Categories