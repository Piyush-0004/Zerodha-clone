import React from 'react';

function Stats() {
  return ( 
    <div className="container py-5">
      <div className="row align-items-center">
        
        {/* Left Content */}
        <div className="col-12 col-md-6 p-3">
          <h1 className="fs-2 mb-4">Trust with confidence</h1>

          <h2 className="fs-5">Customer-first always</h2>
          <p className="text-muted">
            That's why 1.6+ crore customers trust Zerodha with ~ ₹6 lakh crores 
            of equity investments and contribute to 15% of daily retail exchange volumes in India.
          </p>

          <h2 className="fs-5">No spam or gimmicks</h2>
          <p className="text-muted">
            No gimmicks, spam, "gamification", or annoying push notifications. 
            High quality apps that you use at your pace.
          </p>

          <h2 className="fs-5">The Zerodha universe</h2>
          <p className="text-muted">
            Not just an app, but a whole ecosystem with 30+ fintech startups.
          </p>

          <h2 className="fs-5">Do better with money</h2>
          <p className="text-muted">
            With initiatives like Nudge and Kill Switch, we help you do better with your money.
          </p>
        </div>

        {/* Right Image + Links */}
        <div className="col-12 col-md-6 text-center p-3">
          <img 
            src="media/images/ecosystem.png"
            alt="Ecosystem"
            className="img-fluid mb-4"
          />

          <div className="d-flex flex-column flex-sm-row justify-content-center gap-3">
            <a href="#" style={{ textDecoration: "none" }}>
              Explore our products <i className="fa-solid fa-arrow-right"></i>
            </a>
            <a href="#" style={{ textDecoration: "none" }}>
              Try Kite demo <i className="fa-solid fa-arrow-right"></i>
            </a>
          </div>
        </div>

      </div>
    </div>
  );
}

export default Stats;