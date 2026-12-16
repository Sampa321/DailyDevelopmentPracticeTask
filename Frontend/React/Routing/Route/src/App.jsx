import React, { lazy,Suspense } from 'react'
import { Route, Routes } from 'react-router-dom'
import Home from './Pages/Home'
import About from './Pages/About'
import Contact from './Pages/Contact'
import Header from './Components/Header' 
import ErrorPage from './Pages/ErrorPage'
import Search from './Pages/Search'

 export default function App() {
  const Product = lazy(() => import("./Pages/Product"))
   return (
     <div>
      <Header/>
      <Suspense fallback="Loading...">
         <Routes>
        <Route path='/' element={<Home/>}/>
        <Route path='/about' element={<About/>}/> 
        <Route path='/contact' element={<Contact/>}/> 
        <Route path='/product' element={<Product/>}/> 
        <Route path='/search' element={<Search/>}/> 
        <Route path='*' element={<ErrorPage/>}/>
       </Routes >
      </Suspense>
     </div>
   )
 }
 