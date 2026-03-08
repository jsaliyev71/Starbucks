import React from 'react'
import { Link, useParams } from 'react-router-dom';
import Card from './Card';

function Products({data}) {
  const { category } = useParams();

  return (
    <div className='w-full flex flex-col'>
      <div className='mx-8'>
        <p className='my-6 text-[26px] text-gray-500'>
          <Link to='/menu'>Menu</Link>
          /{category}
        </p>
        <h2 className='text-2xl font-bold'>{category}</h2>
        <hr className='bg-gray-500 border-0 p-[.4px] my-6' />
      </div>
      <div className='flex flex-wrap justify-around'>
        {data ? data
        .filter(itm => category ? itm.subcategory == category : itm)
        .map(itm => {
          return (<Card key={itm.id} data={itm} />)
        }) : false}
      </div>
    </div>
  )
}

export default Products