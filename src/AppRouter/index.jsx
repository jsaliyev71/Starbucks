import React from 'react'
import { Navigate, Route, Routes } from 'react-router-dom'
import Layout from '../Layout'
import Home from '../pages/Home'
import Menu from '../pages/Menu'
import Basket from '../pages/Basket'
import { useSelector } from 'react-redux'
import DetailPage from '../components/DetailPage'
import Loading from '../pages/Loading'


function AppRouter() {

  return (
    <Routes>
        <Route path='/' element={<Layout />}>
            <Route index element={<Home />} />
            <Route path='menu' element={<Menu />}>
                <Route path=':category' element={<Menu />} />
            </Route>
            <Route path=':id' element={<DetailPage />} />
            <Route path='basket' element={<Basket />} />
            {/* <Route path='loading' element={<Loading />} /> */}
        </Route>
    </Routes>
  )
}

export default AppRouter