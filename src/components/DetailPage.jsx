import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux';
import { Link, useParams } from 'react-router-dom';
import { fetchData } from '../redux/slice/dataSlice';
import { IoLocationOutline } from "react-icons/io5";
import { IoMdClose } from "react-icons/io";
import { addToBasket } from "../redux/slice/basketSlice";
import Loading from '../pages/Loading'

function DetailPage() {
  const [modal, setModal] = useState(false);
  const [quantity, setQuantity] = useState(1);
  const [cupIndex, setCupIndex] = useState(0);

  const { id } = useParams();
  const dispatch = useDispatch();
  const { data } = useSelector((state) => state.data);

  useEffect(() => {
    dispatch(fetchData());
  }, []);

  useEffect(() => {
    if(modal) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
  })

  const itm = data ? data.find((it) => it.id == id) : null;

  if(!data || !itm) {return <Loading />}
  const cupSize = itm.sizes[cupIndex];

  return (
    <div className=''>
      <button onClick={() => setModal(true)} className='fixed z-20 bottom-8 right-8 bg-green-800 px-6 py-2 rounded-full text-[26px] text-white shadow-sm shadow-[#00000041] hover:cursor-pointer'>Add To Basket</button>
        <div key={itm.id}>
          {modal ? <div className='fixed top-0 z-30 flex w-full h-full bg-[#00000010] justify-center items-center'>
            <div>
              <div className='border-[#1f3933] bg-white border-2 rounded shadow-2xl'>
                <div className='bg-[#1f3933] flex items-center p-4 pr-8 relative'>
                  <div className='absolute top-0 right-0 p-2 text-white hover:cursor-pointer' onClick={() => setModal(false)}><IoMdClose /></div>
                  <img className='w-20 h-20 mr-2  ' src={itm.img} alt='' />
                  <p className='text-white'>{itm.name}</p>
                </div>
                <div className='p-4 flex justify-around'>
                  <div className='flex flex-col items-center'>
                    <img className='w-7 h-11' src={cupSize.surl} alt="" />
                    <p className='font-bold'>{cupSize.size}</p>
                    <p>{cupSize.capacity}</p>
                  </div>
                  <div className='flex flex-col items-center py-3'>
                    <input className='w-[70px] outline py-1 rounded mb-3' type="number" min={1} value={quantity} onChange={(e) => setQuantity(Number(e.target.value))} />
                    <button onClick={() => {
                      dispatch(addToBasket({...itm, selectedSize: cupSize, quantity: quantity}));setModal(false);
                    }} className='bg-[#1f3933] text-white px-3 py-1 rounded hover:cursor-pointer'>Add</button>
                  </div>
                </div>
              </div>
            </div>
          </div> : false}

          <div className='sticky top-0 bg-white z-10 shadow border-b border-gray-300'>
            <div className='max-w-[1100px] mx-auto py-4 px-2 md:px-0'>
              <Link to='/menu'>Menu/</Link>
              <Link to={`/menu/${itm.subcategory}`}>{itm.subcategory}</Link>/
              {itm.name}
            </div>
          </div>
          <section className='bg-[#1f3933] mb-5 py-6'>
            <div className='flex-col md:flex-row flex max-w-[800px] mx-auto items-center text-center md:text-left'>
              <img className='w-[300px] h-[300px] object-contain mb-3 mr-3' src={itm.img} alt='' />
              <div className='max-w-[500px]'>
                <h2 className='text-white text-4xl font-bold'>{itm.name}</h2>
                <p className='text-[35px] mt-3 text-[#b5b5b5]'>{cupSize.calories}</p>
              </div>
            </div>
          </section>
          <section className='flex-col items-center md:items-start md:flex-row flex justify-around my-5 w-full'>
            <div className='md:w-80 mb-8'>
              <h2 className='p-1 text-2xl font-bold'>Size options</h2>
              <hr className='my-4 h-[3px] w-full bg-[#d4e9e2] rounded-2xl border-0' />
              <div className='flex relative justify-around'>
                <div style={{left: `${(100 / itm.sizes.length) * (cupIndex + 0.5)}%`,}} className={`transition-left duration-300 top-2 w-[60px] h-[60px] absolute bg-[#d4e9e2] border-2 border-[#006241] rounded-full -translate-x-1/2`}></div>
                {itm.sizes.map((size, index) => {
                  return (
                    <div key={size.size} className='p-3 text-center relative hover:cursor-pointer' onClick={() => {setCupIndex(index);}}>
                      <img className='w-[30px] h-[50px] mx-auto' src={size.surl} alt="" />
                      <p className='font-bold text-[18px]'>{size.size}</p>
                      <p>{size.capacity}</p>
                    </div>
                  )
                })}
              </div>
              <p className='mt-3 flex items-center text-gray-500'><IoLocationOutline /><span className='ml-2'>Select a store to view availability</span></p>
            </div>
            <div className='md:w-90'>
              <h2 className='p-1 font-bold text-2xl'>What's Included</h2>
              <hr className='my-4 h-[3px] w-full bg-[#d4e9e2] rounded-2xl border-0' />
              <fieldset className='border border-gray-300 p-2 pt-0 rounded'>
                <legend className='px-2 text-gray-700'>Flavors</legend>
                <p>No Vanilla Syrup</p>
              </fieldset>
              <fieldset className='border border-gray-300 p-2 pt-0 rounded'>
                <legend className='px-2 text-gray-700'>Espresso & Shot Options</legend>
                <p>Shots</p>
              </fieldset>
              <fieldset className='border border-gray-300 p-2 pt-0 rounded'>
                <legend className='px-2 text-gray-700'>Espresso & Shot Options</legend>
                <select className='w-full' name="" id="">
                  <option value="">Blonde Espresso</option>
                  <option value="">Signature Espresso</option>
                  <option value="">1/2 Decaf</option>
                  <option value="">Decaf Espresso Roast</option>
                  <option value="">1/3 Decaf</option>
                  <option value="">2/3 Decaf</option>
                </select>
              </fieldset>
              <fieldset className='border border-gray-300 p-2 pt-0 rounded'>
                <legend className='px-2 text-gray-700'>Add-ins</legend>
                <select className='w-full' name="" id="">
                  <option value="">Extra Ice</option>
                  <option value="">Light Ice</option>
                  <option value="">No Ice</option>
                  <option value="">Ice</option>
                </select>
              </fieldset>
            </div>
          </section>
        </div>
    </div>
  )
}

export default DetailPage