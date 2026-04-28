import React from 'react'
import img from "../../assets/image copy 9.png";

export default function Footers() {
  return (
    <>
    <footer className='bg-[#212026] text-white lg:p-20 p-4'>
      <div className='lg:w-[80%] m-auto lg:flex items-center justify-between'>
        <div className='mt-4 mb-4'>
          <h1 className='text-4xl font-bold'>NOVO</h1>
          <p className='text-[14px] text-gray-400 mt-4 mb-4'>Маркетплейс коммерчиского <br /> транспортаи тяжелой техники</p>  
        </div>
        <div className='flex  lg:gap-50'>
        <div>
          <p className='text-[14px] text-gray-400 mt-4 mb-4'>Покупателю</p> 
          <h1>Служба поддержки <span className='ml-8'>Стать правцем</span></h1> 
        </div>
        <div>
          <p className='text-[14px] text-gray-400 mt-4 mb-4'>Следите за нами</p> 
          <img src={img} alt="" />
        </div>
        </div>
      </div>  
      <p className='lg:w-[80%] m-auto mt-4 mb-4 border border-gray-400 text-gray-400 text-center p-4'>© 2019–2020 Группа компаний «NOVO»</p>
    </footer> 
    </>
  )
}
