import { useState } from 'react'
import './App.css'
import { createBrowserRouter, RouterProvider } from 'react-router'
import { Layout } from './components/Layout'
import { Home } from './pages/Home'
import { Products } from './pages/Products'
import { Cart } from './pages/Cart'

const myRouter = createBrowserRouter([{
  path: "/",
  element: <Layout/>,
  children: [
    {index: true, element: <Home/>},
    {path: "products", element: <Products/>},
    {path: "products/:categId", element: <Products/>},
    {path: "cart", element: <Cart/>}
  ]
}])

function App() {
  
  return (
    <>
      <RouterProvider router={myRouter}/>
    </>
  )
}

export default App
