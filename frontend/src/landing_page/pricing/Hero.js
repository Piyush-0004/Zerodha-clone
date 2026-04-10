import React from 'react';

function Hero() {
  return ( 
    <div className="container py-5">

      {/* Heading */}
      <div className="row text-center border-bottom pb-4 mb-5">
        <div className="col-12">
          <h1>Charges</h1>
          <p className="text-muted fs-5 mt-2">
            List of all charges and taxes
          </p>
        </div>
      </div>

      {/* Cards */}
      <div className="row text-center">

        {/* Card 1 */}
        <div className="col-12 col-md-4 mb-4 p-3">
          <img 
            src="media/images/pricingEquity.svg" 
            alt="Equity"
            className="img-fluid mb-3"
            style={{ maxWidth: "120px" }}
          />
          <h3>Free equity delivery</h3>
          <p className="text-muted mt-3">
            All equity delivery investments (NSE, BSE) are absolutely free — ₹0 brokerage.
          </p>
        </div>

        {/* Card 2 */}
        <div className="col-12 col-md-4 mb-4 p-3">
          <img 
            src="media/images/intradayTrades.svg" 
            alt="Intraday"
            className="img-fluid mb-3"
            style={{ maxWidth: "120px" }}
          />
          <h3>Intraday and F&O trades</h3>
          <p className="text-muted mt-3">
            Flat ₹20 or 0.03% (whichever is lower) per executed order.
          </p>
        </div>

        {/* Card 3 */}
        <div className="col-12 col-md-4 mb-4 p-3">
          <img 
            src="media/images/pricingEquity.svg" 
            alt="Mutual Funds"
            className="img-fluid mb-3"
            style={{ maxWidth: "120px" }}
          />
          <h3>Free direct MF</h3>
          <p className="text-muted mt-3">
            All direct mutual fund investments are absolutely free — ₹0 commissions.
          </p>
        </div>

      </div>

    </div>
  );
}

export default Hero;