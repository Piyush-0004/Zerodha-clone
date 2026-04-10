import React from 'react';
import { Link } from 'react-router-dom';

function Navbar() {
  return ( 
    <nav className="navbar navbar-expand-lg border-bottom bg-white">
      <div className="container">

        {/* Logo */}
        <Link className="navbar-brand" to="/">
          <img 
            src="media/images/logo.svg" 
            alt="Logo" 
            style={{ width: "120px" }}
            className="img-fluid"
          />
        </Link>

        {/* Hamburger */}
        <button 
          className="navbar-toggler" 
          type="button" 
          data-bs-toggle="collapse" 
          data-bs-target="#navbarNav"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* Links */}
        <div className="collapse navbar-collapse" id="navbarNav">
          
          <ul className="navbar-nav ms-auto text-center">

            <li className="nav-item">
              <Link className="nav-link" to="/signup">Signup</Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link" to="/about">About</Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link" to="/product">Product</Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link" to="/pricing">Pricing</Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link" to="/support">Support</Link>
            </li>

          </ul>

        </div>
      </div>
    </nav>
  );
}

export default Navbar;