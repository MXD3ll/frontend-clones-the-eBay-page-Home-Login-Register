import React from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'


import Home from './page/Home';
import Login from "./page/Login"
import Register from "./page/Register"
import RegisterBusiness from './page/RegisterBusiness';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path="/Login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/registerBusiness" element={<RegisterBusiness />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App