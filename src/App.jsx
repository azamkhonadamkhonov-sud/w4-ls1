import React from 'react'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Seler from './pages/seler'
import Search from './pages/search'
import Home from './pages/home'
import Layout from './pages/Layout'


export default function App() {
  let route=createBrowserRouter([
    {
      path:"/",
      element:<Layout/>,
      children:[
        {
          path:"/seler",
          element:<Seler/>
        },
        {
          path:"/search",
          element:<Search/>
        },
        {
          index:true,
          element:<Home/>
        }
      ]
    }
  ])
  return <RouterProvider router={route}/>
}