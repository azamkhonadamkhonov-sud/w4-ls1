import { Button } from '@mui/material'
import { Clock, MapPin, Phone, Plus, Printer, PrinterX } from 'lucide-react'
import React from 'react'
import CarCard from '../components/CardCard/CardCard'
import bgImage from '../assets/image copy 10.png';

export default function Seler() {
  return (
    <>
     <main className='w-[90%] m-auto pt-8 pb-8'>
      <h1 className='text-5xl font-bold mt-6 mb-6'>Продавец OTP Leasing</h1>
      <div className='flex items-center gap-4'>
        <Button sx={{bgcolor:"#009661",color:"white",padding:"15px 10px"}}>написать продавцу</Button>
        <Button sx={{color:"#009661",padding:"15px 10px"}}> Про компанию</Button>
      </div>
      <div className='lg:flex items-start justify-center gap-8'>
        <div className='lg:w-[26%] mt-4 mb-4 bg-white p-3'>
          <div className='flex items-center gap-2 mt-7 border-b border-gray-400  mb-7'>
            <Plus/>
            <h1 className='text-2xl pb-2'>Цена, €</h1>
          </div>
          <div className='flex items-center gap-2 mt-7 border-b border-gray-400  mb-7'>
            <Plus/>
            <h1 className='text-2xl pb-2'>Тип транспорта</h1>
          </div>
          <div className='flex items-center gap-2 mt-7 border-b border-gray-400  mb-7'>
            <Plus/>
            <h1 className='text-2xl pb-2'>Производитель</h1>
          </div>
          <div className='flex items-center gap-2 mt-7 border-b border-gray-400  mb-7'>
            <Plus/>
            <h1 className='text-2xl pb-2'>Страна <br /> местонахождения</h1>
          </div>
          <div className='flex items-center gap-2 mt-7 border-b border-gray-400  mb-7'>
            <Plus/>
            <h1 className='text-2xl pb-2'>Коробка передач / Ход</h1>
          </div>
          <div className='flex items-center gap-2 mt-7 border-b border-gray-400  mb-7'>
            <Plus/>
            <h1 className='text-2xl pb-2'>Тип объявления</h1>
          </div>
          <Button sx={{bgcolor:"#009661",width:"99%",color:"white",padding:"15px 10px"}}>применить</Button>
        </div>
        <div className='lg:w-[60%] mt-4 mb-4 flex items-center justify-between flex-wrap'>
          <CarCard/>
          <CarCard/>
          <CarCard/>
          <CarCard/>
          <CarCard/>
          <CarCard/>
        </div>
      </div>
    </main> 
    <div className='bg-white p-20'>
      <div className='w-[70%]'>
      <h1 className='text-3xl mb-6'>О компании</h1>
      <h1 className='text-xl mb-2'>Кто таки ОТП Лизинг?</h1>
      <p className='text-gray-400 mb-10'>«ОТП Лізинг» – універсальна лізингова компанія, входить до складу європейської фінансової групи OTP Group, яка протягом десятиліть має надійну репутацію в усій Европі. Компанія «ОТП Лізинг» була заснована в червні 2008 року як дочірнє підприємство АТ «ОТП Банк». ОТП Лізинг – єдина лізингова компанія на українському ринку, що належить міжнародній банківській групі, акції якої котируються на Лондонській фондовій біржі. Портфель компанії на вересень 2019 року становить 8,2 млрд. грн</p>
      <h1 className='text-xl mb-2'>Ну и еще пример текста</h1>
      <p className='text-gray-400'>Предварительные выводы неутешительны: перспективное планирование в значительной степени обусловливает важность укрепления моральных ценностей.</p>
      </div>
    </div>
    <div className=' p-20 pb-8' style={{backgroundImage: `url(${bgImage})`}}>
      <div className='lg:w-[20%] p-6 bg-white '>
        <h1 className='text-3xl text-green-400'>Контакты</h1>
        <div className='flex items-center gap-5 mt-4 mb-4'>
          <MapPin size={50} color='#009661'/>
          <h1>Київська обл., с. Петропавлівська Борщагівка,вул. Озерна 5</h1>
        </div>
        <div className='flex items-center gap-5 mt-4 mb-4'>
          <Phone size={22} color='#009661'/>
          <h1>+380 (44) 500 1000</h1>
        </div>
        <div className='flex items-center gap-5 mt-4 mb-4'>
          <PrinterX size={22} color='#009661'/>
          <h1>fax@otpleasing.com.ua</h1>
        </div>
        <div className='flex items-center gap-5 mt-4 mb-4'>
          <Clock size={22} color='#009661'/>
          <h1>пн-пт 9:00 – 18:00</h1>
        </div>
        <div className='flex items-center gap-5 mt-4 mb-4'>
          <Clock size={22} color='#009661'/>
          <h1>сб-нд вихідний</h1>
        </div>
        <Button sx={{bgcolor:"#009661",color:"white",width:"99%"}}>Написать продавцу</Button>
      </div>
    </div>
    </>
  )
}
