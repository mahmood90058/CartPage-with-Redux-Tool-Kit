import React, { useState } from 'react';
import Header from './Header';
import Product from './Product';
import  "./App.css"
import { useDispatch } from 'react-redux';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Products from './Product';
import CartList from './CartList';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const App = () => {


  
  

 

  return (
    <>
    <ToastContainer/>
    <BrowserRouter>


      <Header />
      <Routes>

      <Route path="/" element={<Products/>}/>
      <Route path="/cart" element={<CartList/>}/>

    
      </Routes>
    </BrowserRouter>
    </>
  );
};

export default App;
