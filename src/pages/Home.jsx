import img1 from '../assets/img/coffee1.webp'
import img2 from '../assets/img/coffee2.jpg'
import img3 from '../assets/img/coffee3.jpg'
import img4 from '../assets/img/coffee4.jpg'
import img5 from '../assets/img/coffee5.jpg'

function Home() {
  return (
    <div className='max-w-[1450px] mx-auto font-[Helvetica]'>
      <section className='flex flex-col md:flex-row bg-[#32462f] text-white py-8 justify-center items-center'>
        <p className='mb-3 md:mb-0'>It's a great day for coffee</p>
        <button className='ml-3 border-2 rounded-2xl px-2 py-[3px] hover:cursor-pointer hover:bg-[#006241] ease-linear duration-200'>Start an order</button>
      </section>
      <section className='py-8 text-white'>
        <div className=' bg-[#9e0025] flex flex-col md:flex-row'>
          <img className='md:w-[50%] object-contain' src={img1} alt="coffee"/>
          <div className='flex flex-col justify-center text-center md:w-[40%] mx-auto py-8 md:py-0 px-4'>
            <span className='text-2xl lg:text-5xl mb-2'>Bring on the merry</span>
            <p className='lg:text-[25px] my-3'>Festive flavors of spiced gingerbread, sweet perppermint, rich caramel and buttery sugar cookie are here to make every moment merrier.</p>
            <div>
              <button className='text-[#00754A] bg-white py-1 px-3 rounded-2xl font-bold hover:bg-[#ffffffaf] border border-white hover:cursor-pointer ease-linear duration-200'>Order a seasonal treat</button>
            </div>
          </div>
        </div>
      </section>
      <section className='pb-8 text-white'>
        <div className=' bg-[#aa1d38] flex flex-col md:flex-row'>
          <img className='md:w-[50%] object-contain md:order-2' src={img2} alt="coffee"/>
          <div className='flex flex-col justify-center text-center md:w-[40%] mx-auto py-8 md:py-0 px-4'>
            <span className='text-2xl mb-2'>Bring a little joy along</span>
            <p className='lg:text-[25px] my-3'>Travel day's a treat with yout holiday favorites in hand. Just use the Starbucks<sup>®</sup> app to order ahead at a café near your gate, then pick up and fly.</p>
            <div>
              <button className='py-1 px-3 rounded-2xl font-bold border border-white hover:bg-[#00000038] hover:cursor-pointer ease-linear duration-200'>Find a store</button>
            </div>
          </div>
        </div>
      </section>
      <section className='pb-8 text-white'>
        <div className=' bg-[#006241] flex flex-col md:flex-row'>
          <img className='md:w-[50%] object-contain' src={img3} alt="coffee"/>
          <div className='flex flex-col justify-center text-center md:w-[40%] mx-auto py-8 md:py-0 px-4'>
            <span className='text-2xl lg:text-5xl mb-2'>Best brewed together</span>
            <p className='lg:text-[25px] my-3'>Featuring beans from the world’s most distinctive coffee regions, and with notes of candied pecan and sage, Starbucks<sup>®</sup> Thanksgiving<sup>®</sup> Blend whole bean coffee is perfect to gift, share and savor.</p>
            <div>
              <button className='py-1 px-3 rounded-2xl font-bold border border-white hover:bg-[#00000038] hover:cursor-pointer ease-linear duration-200'>Order now</button>
            </div>
          </div>
        </div>
      </section>
      <section className='pb-8 text-white'>
        <div className=' bg-[#aa1d38] flex flex-col md:flex-row'>
          <img className='md:order-2 md:w-[50%] object-contain' src={img4} alt="coffee"/>
          <div className='flex flex-col justify-center text-center md:w-[40%] mx-auto py-8 md:py-0 px-4'>
            <span className='text-2xl lg:text-5xl mb-2'>Buy $25+. Get $5.</span>
            <p className='lg:text-[25px] my-3'>This Black Friday, 11/28, buy a $25 Starbucks<sup>®</sup> eGift and get a $5 eGift on us.* A great way to spread cheer and receive joy.</p>
            <div>
              <button className='py-1 px-3 rounded-2xl font-bold border border-white  hover:bg-[#00000038] hover:cursor-pointer ease-linear duration-200'>Send an eGift</button>
            </div>
          </div>
        </div>
      </section>
      <section className='pb-8 text-white'>
        <div className=' bg-[#006242] flex flex-col md:flex-row'>
          <img className='md:w-[50%] object-contain' src={img5} alt="coffee"/>
          <div className='flex flex-col justify-center text-center md:w-[40%] mx-auto py-8 md:py-0 px-4'>
            <span className='text-2xl mb-2'>Your free cup of cheer</span>
            <p className='lg:text-[25px] my-3'>Celebrate the season with a free handcrafted drink with purchase. It’s our gift to you during your first week as a Starbucks<sup>®</sup> Rewards member.**</p>
            <div>
              <button className='py-1 px-3 rounded-2xl font-bold border border-white  hover:bg-[#00000038] hover:cursor-pointer ease-linear duration-200'>Join now</button>
            </div>
          </div>
        </div>
      </section>
      <div className='max-w-[650px] mx-auto text-center text-[15px] py-6 leading-5.5'>
        <p>*Limit one per person. While supplies last. Offer valid 11/28/2025 only. Quantities are limited. Maximum of 200,000 eGifts available. Valid on new eGift purchases in the Starbucks app, Starbucks website, or iMessage. You can purchase one (1) $25 Starbucks eGift OR five (5) $5 Starbucks eGifts in a single transaction to qualify. See Terms & Conditions:</p>
        <a className='underline hover:no-underline' href="https://www.starbucks.com/terms/gift-card-offer-terms/">https://www.starbucks.com/terms/gift-card-offer-terms/</a>
      </div>
      <div className='max-w-[650px] mx-auto text-center mt-10 mb-6 text-[15px] leading-5.5'>
        <p>**Valid for new Starbucks Rewards members for 7 days from sign up. Coupon will be available in the offers tab of your Starbucks app following sign up and may take up to 48 hours to arrive. Good at participating U.S. stores for a handcrafted menu-sized beverage ($8 max value) with qualifying purchase. Qualifying purchase excludes alcohol, Starbucks Card and Starbucks Cards reloads. Limit one. Cannot be combined with other offers or discounts. Excludes delivery services. Sign up by 1/5/2026.</p>
      </div>
    </div>
  )
}

export default Home