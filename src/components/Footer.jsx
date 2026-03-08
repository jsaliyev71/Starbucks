import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { IoIosArrowUp } from "react-icons/io";
import { FaFacebook, FaInstagramSquare, FaPinterest, FaSpotify, FaYoutube } from "react-icons/fa";
import { FaSquareXTwitter } from "react-icons/fa6";



function Footer() {
  const [openSec, setOpenSec] = useState({
    about: false,
    career: false,
    social: false,
    business: false,
    order: false,
  });

  const toggleSection = (sec) => {
    setOpenSec(prev => ({
      ...prev,
      [sec]: !prev[sec],
    }));
  };

  return (
    <footer className='border-t border-gray-300'>
      <div className=' max-w-[1250px] mx-auto px-8'>
        <div className=' flex flex-col lg:flex-row font-[Helvetica] py-8 gap-5 flex-wrap tracking-wider'>
          <div className='lg:flex-1'>
            <div className='mb-3 flex items-center justify-between'>
              <h2 className='font-bold'>About Us</h2>
              <button onClick={() => toggleSection('about')} className='lg:hidden'>
                <IoIosArrowUp className={`${openSec.about ? '' : 'rotate-180'} transition-transform duration-300 text-2xl hover:cursor-pointer`} />
              </button>
            </div>
            <ul className='text-gray-600 hidden lg:block'>
              <li className='py-1 mb-1'><Link>Our Coffee</Link></li>
              <li className='py-1 mb-1'><Link>Our Company</Link></li>
              <li className='py-1 mb-1'><Link>About Starbucks</Link></li>
              <li className='py-1 mb-1'><Link>Starbucks Archive</Link></li>
              <li className='py-1 mb-1'><Link>Investor Relations</Link></li>
              <li className='py-1 mb-1'><Link>Customer Service</Link></li>
              <li className='py-1 mb-1'><Link>Contact Us</Link></li>
            </ul>
            <ul className={`text-gray-600 lg:hidden overflow-hidden duration-400
                ${openSec.about ? 'max-h-96' : 'max-h-0'}`}>
              <li className='py-1 mb-1'><Link>Our Coffee</Link></li>
              <li className='py-1 mb-1'><Link>Our Company</Link></li>
              <li className='py-1 mb-1'><Link>About Starbucks</Link></li>
              <li className='py-1 mb-1'><Link>Starbucks Archive</Link></li>
              <li className='py-1 mb-1'><Link>Investor Relations</Link></li>
              <li className='py-1 mb-1'><Link>Customer Service</Link></li>
              <li className='py-1 mb-1'><Link>Contact Us</Link></li>
            </ul>
          </div>
          <div className='lg:flex-1'>
            <div className='mb-3 flex items-center justify-between'>
              <h2 className='font-bold'>Careers</h2>
              <button onClick={() => toggleSection('career')} className='lg:hidden'>
                <IoIosArrowUp className={`${openSec.career ? '' : 'rotate-180'} transition-transform duration-300 text-2xl hover:cursor-pointer`} />
              </button>
            </div>
            <ul className='text-gray-600 hidden lg:block'>
              <li className='py-1 mb-1'><Link>Culture and Values</Link></li>
              <li className='py-1 mb-1'><Link>Belonging at Starbucks</Link></li>
              <li className='py-1 mb-1'><Link>College Achievement Plan</Link></li>
              <li className='py-1 mb-1'><Link>Alumni Community</Link></li>
              <li className='py-1 mb-1'><Link>U.S. Careers</Link></li>
              <li className='py-1 mb-1'><Link>International Careers</Link></li>
            </ul>
            <ul className={`text-gray-600 lg:hidden overflow-hidden duration-400
                ${openSec.career ? 'max-h-96' : 'max-h-0'}`}>
              <li className='py-1 mb-1'><Link>Culture and Values</Link></li>
              <li className='py-1 mb-1'><Link>Belonging at Starbucks</Link></li>
              <li className='py-1 mb-1'><Link>College Achievement Plan</Link></li>
              <li className='py-1 mb-1'><Link>Alumni Community</Link></li>
              <li className='py-1 mb-1'><Link>U.S. Careers</Link></li>
              <li className='py-1 mb-1'><Link>International Careers</Link></li>
            </ul>
          </div>
          <div className='lg:flex-1'>
            <div className='mb-3 flex items-center justify-between'>
              <h2 className='font-bold'>Social Impact</h2>
              <button onClick={() => toggleSection('social')} className='lg:hidden'>
                <IoIosArrowUp className={`${openSec.social ? '' : 'rotate-180'} transition-transform duration-300 text-2xl hover:cursor-pointer`} />
              </button>
            </div>
            <ul className='text-gray-600 hidden lg:block'>
              <li className='py-1 mb-1'><Link>Communities</Link></li>
              <li className='py-1 mb-1'><Link>Starbucks Foundation</Link></li>
              <li className='py-1 mb-1'><Link>Sustainability</Link></li>
              <li className='py-1 mb-1'><Link>Environment and Social Impact Reporting</Link></li>
            </ul>
            <ul className={`text-gray-600 lg:hidden overflow-hidden duration-400
                ${openSec.social ? 'max-h-96' : 'max-h-0'}`}>
              <li className='py-1 mb-1'><Link>Communities</Link></li>
              <li className='py-1 mb-1'><Link>Starbucks Foundation</Link></li>
              <li className='py-1 mb-1'><Link>Sustainability</Link></li>
              <li className='py-1 mb-1'><Link>Environment and Social Impact Reporting</Link></li>
            </ul>
          </div>
          <div className='lg:flex-1'>
            <div className='mb-3 flex items-center justify-between'>
              <h2 className='font-bold'>For Business Partners</h2>
              <button onClick={() => toggleSection('business')} className='lg:hidden'>
                <IoIosArrowUp className={`${openSec.business ? '' : 'rotate-180'} transition-transform duration-300 text-2xl hover:cursor-pointer`} />
              </button>
            </div>
            <ul className='text-gray-600 hidden lg:block'>
              <li className='py-1 mb-1'><Link>Landlord Support Center</Link></li>
              <li className='py-1 mb-1'><Link>Suppliers</Link></li>
              <li className='py-1 mb-1'><Link>Corporate Gift Card Sales</Link></li>
              <li className='py-1 mb-1'><Link>Office and Foodservice Coffee</Link></li>
            </ul>
            <ul className={`text-gray-600 lg:hidden overflow-hidden duration-400
                ${openSec.business ? 'max-h-96' : 'max-h-0'}`}>
              <li className='py-1 mb-1'><Link>Landlord Support Center</Link></li>
              <li className='py-1 mb-1'><Link>Suppliers</Link></li>
              <li className='py-1 mb-1'><Link>Corporate Gift Card Sales</Link></li>
              <li className='py-1 mb-1'><Link>Office and Foodservice Coffee</Link></li>
            </ul>
          </div>
          <div className='lg:flex-1'>
            <div className='mb-3 flex items-center justify-between'>
              <h2 className='font-bold'>Order and Pick Up</h2>
              <button onClick={() => toggleSection('order')} className='lg:hidden'>
                <IoIosArrowUp className={`${openSec.order ? '' : 'rotate-180'} transition-transform duration-300 text-2xl hover:cursor-pointer`} />
              </button>
            </div>
            <ul className='text-gray-600 hidden lg:block'>
              <li className='py-1 mb-1'><Link>Order on the App</Link></li>
              <li className='py-1 mb-1'><Link>Order on the Web</Link></li>
              <li className='py-1 mb-1'><Link>Delivery</Link></li>
              <li className='py-1 mb-1'><Link>Order and Pick Up Options</Link></li>
              <li className='py-1 mb-1'><Link>Explore and Find Coffee for Home</Link></li>
            </ul>
            <ul className={`text-gray-600 lg:hidden overflow-hidden duration-400
                ${openSec.order ? 'max-h-96' : 'max-h-0'}`}>
              <li className='py-1 mb-1'><Link>Order on the App</Link></li>
              <li className='py-1 mb-1'><Link>Order on the Web</Link></li>
              <li className='py-1 mb-1'><Link>Delivery</Link></li>
              <li className='py-1 mb-1'><Link>Order and Pick Up Options</Link></li>
              <li className='py-1 mb-1'><Link>Explore and Find Coffee for Home</Link></li>
            </ul>
          </div>
        </div>
        <hr className='bg-gray-400 p-[.5px] border-0' />
        <div className='my-3'>
          <ul className='flex gap-3 my-5'>
            <li className='text-[30px]'>
              <Link>
                <FaSpotify />
              </Link>
            </li>
            <li className='text-[30px]'>
              <Link>
                <FaFacebook />
              </Link>
            </li>
            <li className='text-[30px]'>
              <Link>
                <FaPinterest />
              </Link>
            </li>
            <li className='text-[30px]'>
              <Link>
                <FaInstagramSquare />
              </Link>
            </li>
            <li className='text-[30px]'>
              <Link>
                <FaYoutube />
              </Link>
            </li>
            <li className='text-[30px]'>
              <Link>
                <FaSquareXTwitter />
              </Link>
            </li>
          </ul>
          <ul>
            <li className='py-1 mb-1'><Link>Privacy Notice</Link></li>
            <li className='py-1 mb-1'><Link>Consumer Health Privacy Notice</Link></li>
            <li className='py-1 mb-1'><Link>Terms of Use</Link></li>
            <li className='py-1 mb-1'><Link>Do Not Sell or Share My Personal Information</Link></li>
            <li className='py-1 mb-1'><Link>CA Supply Chain Act</Link></li>
            <li className='py-1 mb-1'><Link>Accessiblity</Link></li>
            <li className='py-1 mb-1'><Link>Cookie Preferences</Link></li>
          </ul>
          <p className='text-gray-500 text-[18px]'>&copy; 2025 Starbucks Coffee Company. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer