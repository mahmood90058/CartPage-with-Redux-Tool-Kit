import React from 'react';
import Cart from './Cart';
import { Link } from 'react-router-dom';



const Header = () => {
  return (
    <header className="header">
      <div className="logo">ShopNow</div>

      <nav className="nav-menu">
        <ul>
          <li ><Link to="/">Home</Link></li>
         
        </ul>
      </nav>

      <Cart/>

     
    </header>
  );
};

export default Header;

