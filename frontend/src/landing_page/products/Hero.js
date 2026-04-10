import React from 'react';

function Hero() {
  return ( 
    <div className="container border-bottom mb-5 py-5">

      <div className="text-center px-3">
        <h1 className="mb-3">Zerodha Products</h1>

        <h3 className="text-muted fs-5 fs-md-4 mb-3">
          Sleek, modern, and intuitive trading platforms
        </h3>

        <p>
          Check out our{" "}
          <a href="#" style={{ textDecoration: "none" }}>
            investment offerings{" "}
            <i className="fa-solid fa-arrow-right"></i>
          </a>
        </p>
      </div>

    </div>
  );
}

export default Hero;