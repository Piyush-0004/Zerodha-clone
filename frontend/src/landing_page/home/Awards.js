import React from 'react';

function Awards() {
  return ( 
    <div className="container py-5">
      <div className="row align-items-center">
        
        {/* Left Image */}
        <div className="col-12 col-md-6 text-center p-3">
          <img 
            src="media/images/largestBroker.svg" 
            alt="Largest Broker" 
            className="img-fluid"
          />
        </div>

        {/* Right Content */}
        <div className="col-12 col-md-6 p-3">
          <h1>Largest stock broker in India</h1>

          <p className="mb-4">
            2+ million Zerodha clients contribute to over 15% of all retail 
            order volumes in India daily by trading and investing in:
          </p>

          <div className="row">
            
            {/* Column 1 */}
            <div className="col-12 col-sm-6">
              <ul>
                <li>Futures and options</li>
                <li>Commodity derivatives</li>
                <li>Currency derivatives</li>
              </ul>
            </div>

            {/* Column 2 */}
            <div className="col-12 col-sm-6">
              <ul>
                <li>Stocks & IPOs</li>
                <li>Direct mutual funds</li>
                <li>Bonds and Govt. Securities</li>
              </ul>
            </div>

          </div>

          {/* Logos */}
          <div className="text-center mt-4">
            <img 
              src="/media/images/pressLogos.png" 
              alt="Press Logos" 
              className="img-fluid"
              style={{ maxWidth: "90%" }}
            />
          </div>

        </div>
      </div>
    </div>
  );
}

export default Awards;