import { MapPin } from 'lucide-react'
import React from 'react'

export default function Card(props) {
    const {img,name,pp="",ss,m,f}=props
  return (
    <>
    <div className={`lg:w-[${f?"30":"24"}%] p-${f?"6":"0"} bg-white mt-8 mb-8 m-1`}>
       <img className={` w-[99.9%] h-[${f?"34":"36"}vh]`} src={img} alt="" />
       <div className={`p-${f?"0":"4"}`}>
       <h1 className={`${f?"text-2xl":""}  mt-4 mb-4`}>{name}</h1>
       <p className='text-gray-400 w-[70%]'>{pp}</p>
       <div className='flex  items-center justify-between bg-gray-100 p- pt-2 pb-2 mt-4 '>
        <div className='flex items-center gap-2'>
        <MapPin color="#009661" size={22} strokeWidth={2} />
        <p className='w-40 text-[14px]'>{m}</p>
        </div>
        <h1 className='font-bold text-xl text-[#009661] '>{ss}</h1>
       </div>
       </div> 
    </div>  
    </>
  )
}
