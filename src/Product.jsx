import React, { useEffect } from 'react';
import {useDispatch, useSelector} from "react-redux"
import {addItem, removeItem} from "./redux/slice"
import { fetchProducts } from './redux/productSlice';





const Products = () => {
  const dispatch= useDispatch()

  useEffect(()=>{
    dispatch(fetchProducts())

  },[])

  const Productselector= useSelector((state)=>state.products.items)
  console.log(Productselector)
   const Cartselector= useSelector((state)=>state.cart.items)
  return (

    <div className='grid'>
    {
      Productselector.length>0 && Productselector.map((item)=>(
        <div className='card' key={item.id}>
        <img src={item.thumbnail} />

        <div className='content'>
        <div className='title'>{item.title}</div>
        <div className='brand'>{item.brand}</div>
        <div className='price'>${item.price}</div>
        <div className='rating'>{item.rating}</div>

        </div>
        {
          Cartselector.find(cartItem=> cartItem.id===item.id)?
        <button onClick={()=>dispatch(removeItem(item))} className='btn   remove-btn'>Remove Cart</button>

      
        :
         <button onClick={()=>dispatch(addItem(item))} className='btn'>Add TO Cart</button>



      

        }


        </div>
      ))
    }

    </div>
      
  );
};

export default Products;
