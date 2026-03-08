import React from 'react'
import { removeFromBasket, incrementQuantity, decrementQuantity, clearBasket } from "../redux/slice/basketSlice";
import { useDispatch, useSelector } from 'react-redux';

function Basket() {
  const basket = useSelector((state) => state.basket.basket)
  const dispatch = useDispatch();

  
  return (
    <div className='max-w-[800px] mx-auto'>
      <div className='w-full flex justify-around my-3'>
        <p>{basket.length} items.</p>
        <button className='px-2 py-1 bg-green-800 text-white rounded hover:cursor-pointer' onClick={() => dispatch(clearBasket())}>Clear Basket</button>
      </div>
      <hr className='bg-gray-400 border-0 py-[.4px]' />
      <div className='flex flex-wrap'>
        {basket.length > 0 ? basket.map((itm) => {
          return <div key={itm.id} className='w-full p-2'>
            <div className='flex-col sm:flex-row flex justify-between border-[#1f3933] border-2 rounded p-1'>
              <div className='flex'>
                <img className='w-30 h-30 mr-3 bg-[#1f3933]' src={itm.img} alt="" />
                <div>
                  <h2 className='font-bold mb-2'>{itm.name}</h2>
                  <div className='flex items-center'>
                    <div>
                      <img className='w-8 mr-2' src={itm.selectedSize.surl} alt="" />
                    </div>
                    <div className='text-[17px]'>
                      <p>{itm.selectedSize.size}</p>
                      <p>{itm.selectedSize.capacity}</p>
                      <p>{itm.selectedSize.calories}</p>
                    </div>
                  </div>
                </div>
              </div>
              <div className='flex flex-col items-end justify-between p-3 text-[16px]'>
                <div className='flex items-center mb-4'>
                  <button onClick={() => dispatch(incrementQuantity({id: itm.id, size: itm.selectedSize.size}))} className='py-1 px-2 bg-green-800 text-white rounded hover:cursor-pointer'>Add</button>
                  <p className='px-3'>{itm.quantity}</p>
                  <button onClick={() => dispatch(decrementQuantity({id: itm.id, size: itm.selectedSize.size}))} className='py-1 px-2 bg-green-800 text-white rounded hover:cursor-pointer'>Remove</button>
                </div>
                <button onClick={() => dispatch(removeFromBasket({id: itm.id, size: itm.selectedSize.size}))} className='py-1 px-2 bg-gray-500 text-white rounded hover:cursor-pointer'>Delete Product</button>
              </div>
            </div>
          </div>
        }) : <div className='flex justify-center items-center w-full h-[60vh] my-3 text-2xl'>Basket Is Empty.</div>}
      </div>
    </div>
  )
}

export default Basket