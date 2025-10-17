// import React from 'react'
// import { FaShoppingCart } from 'react-icons/fa';
// import { useSelector } from 'react-redux';

// const Cart = () => {
//     const selector= useSelector((state)=>state.cart.value)
//     return (
//         <>
//             <div className="cart">
//                 <FaShoppingCart className="cart-icon" />
//                 <span className="cart-count">{selector}</span>
//             </div>

//         </>
//     )
// }

// export default Cart


// for api se

import React from 'react'
import { FaShoppingCart } from 'react-icons/fa';
import { useSelector } from 'react-redux';
import { Link } from 'react-router-dom';

const Cart = () => {
    const Cartselector= useSelector((state)=>state.cart.items)
    console.log(Cartselector)
    return (
        <>
            <div className="cart">
            <Link to="/cart">

                <FaShoppingCart className="cart-icon" />
                <span className="cart-count">{Cartselector.length? Cartselector.length :0}</span>
            </Link>
            </div>

        </>
    )
}

export default Cart
