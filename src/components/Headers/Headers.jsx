import { Button } from '@mui/material'
import React from 'react'
import { Link } from 'react-router-dom'
import { Search, User, ChevronDown } from 'lucide-react' // Иконкаҳоро илова кардем

export default function Headers() {
  return (
    <>
      <header className='w-[90%] m-auto mt-8 mb-8 flex items-center justify-between'>
        <div className='flex items-center gap-4 md:gap-6'>
          <Link className='font-bold lg:text-4xl text-2xl text-[#009661]'>NOVO</Link>
          <div className='flex items-center gap-2 md:gap-4'>
            <div className='relative flex items-center'>
              <select className='appearance-none bg-transparent pr-4 font-medium text-sm md:text-base outline-none cursor-pointer uppercase'>
                <option value="ru">RU</option>
              </select>
              <ChevronDown size={14} className='absolute right-0 pointer-events-none' />
            </div>
            <div className='relative flex items-center'>
              <select className='appearance-none bg-transparent pr-4 font-medium text-sm md:text-base outline-none cursor-pointer'>
                <option value="eur">€</option>
              </select>
              <ChevronDown size={14} className='absolute right-0 pointer-events-none' />
            </div>
          </div>
          <Link to="/search" className='hidden md:block'>Поиск</Link>
        </div>
        <div className='flex items-center gap-4'>
          <div className='flex md:hidden items-center gap-4'>
             <Link to="/search">
                <Search size={24} strokeWidth={1.5} color="black" />
             </Link>
             <Link to="/seler">
                <User size={24} strokeWidth={1.5} color="black" />
             </Link>
          </div>

          <div className='hidden md:flex items-center gap-4'>
            <Link to="/seler" className='text-xl text-[#009661]'>Мой профиль</Link>
            <Button sx={{color:"#009661", bgcolor:"lightgray"}}>Стать продавцем</Button>
          </div>
        </div>
      </header>
    </>
  )
}