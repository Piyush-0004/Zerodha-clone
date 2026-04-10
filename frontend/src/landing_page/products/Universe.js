import React from 'react';

function Universe() {
  return ( 
    <div className="container py-5">

      {/* Heading */}
      <div className="text-center mb-5">
        <h1>The Zerodha Universe</h1>
        <p className="text-muted">
          Extend your trading and investment experience even further with our partner platforms
        </p>
      </div>

      {/* Grid */}
      <div className="row text-center">

        {/* Item */}
        <div className="col-12 col-sm-6 col-md-4 mb-4">
          <img src="media/images/smallcaseLogo.png" alt="Smallcase" className="img-fluid mb-2" style={{ maxWidth: "140px" }} />
          <p className="text-muted">Thematic investing platform</p>
        </div>

        <div className="col-12 col-sm-6 col-md-4 mb-4">
          <img src="media/images/streakLogo.png" alt="Streak" className="img-fluid mb-2" style={{ maxWidth: "120px" }} />
          <p className="text-muted">Algo & strategy platform</p>
        </div>

        <div className="col-12 col-sm-6 col-md-4 mb-4">
          <img src="media/images/sensibullLogo.svg" alt="Sensibull" className="img-fluid mb-2" style={{ maxWidth: "140px" }} />
          <p className="text-muted">Options trading platform</p>
        </div>

        <div className="col-12 col-sm-6 col-md-4 mb-4">
          <img src="media/images/zerodhaFundhouse.png" alt="Fundhouse" className="img-fluid mb-2" style={{ maxWidth: "140px" }} />
          <p className="text-muted">Asset management</p>
        </div>

        <div className="col-12 col-sm-6 col-md-4 mb-4">
          <img src="media/images/goldenpiLogo.png" alt="GoldenPi" className="img-fluid mb-2" style={{ maxWidth: "140px" }} />
          <p className="text-muted">Bonds trading platform</p>
        </div>

        <div className="col-12 col-sm-6 col-md-4 mb-4">
          <img src="media/images/dittoLogo.png" alt="Ditto" className="img-fluid mb-2" style={{ maxWidth: "120px" }} />
          <p className="text-muted">Insurance</p>
        </div>

      </div>

      {/* Button */}
      <div className="text-center mt-4">
        <button className="btn btn-primary px-4 py-2 fs-5">
          Signup Now
        </button>
      </div>

    </div>   
  );
}

export default Universe;