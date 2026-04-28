import React from 'react'
import Headers from '../components/Headers/Headers'
import { Outlet } from 'react-router-dom'
import Footers from '../components/Footers/Footers'

export default function Layout() {
  return (
    <>
      <Headers/>
      <main className='bg-gray-200 '>
        <Outlet/>
      </main>
      <Footers/>
    </>
  )
}
