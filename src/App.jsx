import React from 'react'
import { createBrowserRouter, RouterProvider, Outlet } from 'react-router-dom'
import Register from './pages/Register/Register'
import Login from './pages/Login/Login'

const LayoutWithNav = () =>{
  return(
    <div>
      
    </div>
  )
}

const LayoutWithoutNav = () =>{
  return(
    <div>
      <Outlet/>
    </div>
  )
}

const App = () => {

  const endpoints = createBrowserRouter([
    {
      element: <LayoutWithNav/>,
    },
    {
      element: <LayoutWithoutNav/>,
      children:[
        {
          path: '/register',
          element:<Register/>
        },
        {
          path: '/login',
          element:<Login/>
        },
      ]
    }
  ])

  return (
    <main className='h-screen' >
      <RouterProvider router={endpoints} />
    </main>
  )
}

export default App
