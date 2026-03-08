import React, { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux';
import { fetchData } from '../redux/slice/dataSlice';
import Loading from './Loading';
import { Link, useParams } from 'react-router-dom';
import Categories from './Categories';
import Products from '../components/Products';

function Menu() {
  const { category } = useParams();
  const dispatch = useDispatch();
  const { data, loading, error, categories } = useSelector((state) => state.data);

  useEffect(() => {
    dispatch(fetchData());
  }, []);

  return (
    loading ? <Loading /> :
    <div className='flex p-4 max-w-[1200px] mx-auto'>
      <div className='w-[140px] pr-8 hidden md:block'>
        <h2 className='font-bold text-[30px] mb-3'>Drinks</h2>
        <ul className='text-[22px]'>
          {categories ? categories.map(itm => {
            return <li className='mb-2' key={itm}><Link to={itm}>{itm}</Link></li>
          }) : false}
        </ul>
      </div>
      {category ? <Products data={data} /> : <Categories data={data} />}
    </div>
  )
}

export default Menu