import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { clearallItems, removeItem } from './redux/slice'
import { toast } from 'react-toastify'
import { useNavigate } from 'react-router-dom'

const CartList = () => {
  const Cartselector = useSelector(state => state.cart.items)

  const[cartItems, setCartItems]=useState(Cartselector)
  const navigate= useNavigate()

  const dispatch= useDispatch()

  useEffect(()=>{
    setCartItems(Cartselector)
  },[Cartselector])
  
  const cartQuantity=(id, q)=>{
    let Quantity= parseInt(q)>1?parseInt(q):1
    const cartTempItems= Cartselector.map((item)=>{
      return item.id===id?{...item,Quantity}:item
    })
    console.log(cartTempItems)
    setCartItems(cartTempItems)
    
  }
  const total = cartItems.reduce((sum, item) =>item.Quantity? sum + item.price*item.Quantity:sum+item.price, 0)


  const handleOrder=()=>{
    localStorage.clear()
    dispatch(clearallItems())
    toast.success("Placed Order!")
    navigate("/")
    
  }

  return (
    <div className='cart-container'>
      <div className='heading'>
        <h1>Cart Items</h1>
        <span className='items-count'>{cartItems.length} items</span>
      </div>

      <div>
        {
          cartItems.length > 0 ? cartItems.map((item) => (
            <div className='cart-item' key={item.id}>
              <div className='item-info'>
                <img src={item.thumbnail} alt="image" />
                <div className='item-details'>
                  <h2>{item.title}</h2>
                  <p>{item.brand}</p>
                </div>
              </div>

              <div className='item-actions'>
              <div style={{display:'flex'}}>
              <input value={item.Quantity?item.Quantity:1} onChange={(e)=>cartQuantity(item.id,e.target.value )} style={{margin:"15px"}} type="number" placeholder='Enter Quantity' />
                <div>
                   <span className='price'>${(item.Quantity?item.price*item.Quantity:item.price).toFixed(2)}</span>
                <button onClick={()=>dispatch(removeItem(item))} className='remove-btn'>Remove Item</button>
                </div>
              </div>
               
               
              </div>
            </div>
          )) : <p>No items in cart.</p>
        }

        <div className='cart-footer'>
          <strong>Total: ${total.toFixed(2)}</strong>
        </div>

        <div onClick={handleOrder} className='btn'>
        Place Order

        </div>
      </div>
    </div>
  )
}

export default CartList
