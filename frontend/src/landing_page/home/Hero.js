import React from 'react';

function Hero() {
  return (
    <div className="container py-5">
      <div className="row text-center align-items-center">
        
        {/* Image */}
        <div className="col-12">
          <img 
            src="media/images/homeHero.png" 
            alt="Hero" 
            className="img-fluid mb-4"
          />
        </div>

        {/* Text */}
        <div className="col-12">
          <h1 className="mt-3">Invest in everything</h1>
          <p className="px-md-5">
            Online platform to invest in stocks, derivatives, mutual funds, ETFs, bonds, and more.
          </p>

          {/* Button */}
          <button className="btn btn-primary px-4 py-2 fs-5">
            Signup Now
          </button>
        </div>

      </div>
    </div>
  );
}

export default Hero;