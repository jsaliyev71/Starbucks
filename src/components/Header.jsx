import React, { useEffect, useState } from 'react'
import logo from '../assets/img/logo.png'
import { FaShoppingBasket } from "react-icons/fa";
import { MdOutlineMenu } from "react-icons/md";
import { Link } from 'react-router-dom';
import { IoMdClose } from 'react-icons/io';

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if(menuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
  })

  return (
    <header className=''>
      <div className='border-b border-gray-300 shadow'>
        <div className='py-5 px-5 flex justify-between items-center max-w-[1600px]'>
          <div className='flex flex-col sm:flex-row items-center gap-6'>
            <Link to={'/'}>
              <img className='w-[50px]' src={logo} alt="" />
            </Link>
            <ul className='hidden md:flex gap-6 font-bold text-[18px] tracking-wide'>
              <li className='hover:text-[#006242]'><Link to={'/menu'}>MENU</Link></li>
              <li className='hover:text-[#006242]'><Link>REWARDS</Link></li>
              <li className='hover:text-[#006242]'><Link>GIFT CARDS</Link></li>
            </ul>
          </div>
          <button className='md:hidden text-2xl hover:cursor-pointer' onClick={() => setMenuOpen((prev) => !prev)}>
            <MdOutlineMenu />
          </button>
          <div className='hidden md:block text-[25px] text-gray-500 hover:text-gray-600'>
            <Link to={'/basket'}>
              <FaShoppingBasket />
            </Link>
          </div>
        </div>
      </div>
     
      <div className={`fixed bg-[#0000000b] top-0 h-full w-full right-0 md:hidden z-50 shadow-lg flex justify-end gap-6 transform transition-transform duration-300 
      ${menuOpen ? 'translate-x-0' : 'translate-x-full'}`}>
        <div className='bg-white p-4 h-full w-64'>
          <button onClick={() => setMenuOpen(false)} className='text-2xl hover:cursor-pointer'><IoMdClose /></button>
          <div className='text-[25px] text-gray-500 hover:text-gray-600 my-4'>
            <Link onClick={() => setMenuOpen(false)} to={'/basket'}>
              <FaShoppingBasket />
            </Link>
          </div>
          <ul className='font-bold text-[18px] tracking-wide flex flex-col gap-2'>
            <li className='hover:text-[#006242]'><Link onClick={() => setMenuOpen(false)} to={'/menu'}>MENU</Link></li>
            <li className='hover:text-[#006242]'><Link>REWARDS</Link></li>
            <li className='hover:text-[#006242]'><Link>GIFT CARDS</Link></li>
          </ul>
        </div>
      </div>

    </header>
  )
}

export default Header