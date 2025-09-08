import React from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import App from './App'
import Login from './pages/Login'
import Signup from './pages/Signup'
import Listing from './pages/Listing'
import Cart from './pages/Cart'
import 'bootstrap/dist/css/bootstrap.min.css'
import './index.css'; 


createRoot(document.getElementById('root')).render(
  <BrowserRouter>
    <Routes>
      <Route path='/' element={<App/>}>
        <Route index element={<Listing/>} />
        <Route path='login' element={<Login/>} />
        <Route path='signup' element={<Signup/>} />
        <Route path='cart' element={<Cart/>} />
      </Route>
    </Routes>
  </BrowserRouter>
)
