import React from 'react';

function Hero() {
  return ( 
    <section className="container-fluid py-5" id="supportHero">

      {/* Top Bar */}
      <div className="d-flex flex-column flex-md-row justify-content-between align-items-start align-items-md-center px-3 mb-4">
        <h5 className="fs-4 mb-2 mb-md-0">Support Portal</h5>
        <a href="#" className="fs-6">Track tickets</a>
      </div>

      {/* Main Content */}
      <div className="row px-3">

        {/* Left Section */}
        <div className="col-12 col-md-6 mb-4">
          <h3 className="fs-5 mb-3">
            Search for an answer or browse help topics to create a ticket
          </h3>

          {/* Input */}
          <input 
            type="text"
            placeholder="Eg: how do I activate F&O, why is my order getting rejected..."
            className="form-control mb-3"
          />

          {/* Links */}
          <div className="d-flex flex-wrap gap-3">
            <a href="#">Track account opening</a>
            <a href="#">Track segment activation</a>
            <a href="#">Intraday margins</a>
            <a href="#">Kite user manual</a>
          </div>
        </div>

        {/* Right Section */}
        <div className="col-12 col-md-6">
          <h3 className="fs-5 mb-3">Featured</h3>

          <ol className="ps-3">
            <li className="mb-2">
              <a href="#">Latest Intraday leverages and Square-off timings</a>
            </li>
            <li>
              <a href="#">Rights Entitlements listing in June 2025</a>
            </li>
          </ol>
        </div>

      </div>

    </section>
  );
}

export default Hero;