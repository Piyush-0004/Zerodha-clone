import React from 'react';

function Team() {
  return ( 
    <div className="container py-5">

      {/* Heading */}
      <div className="row border-top pt-4 mb-4">
        <div className="col-12 text-center">
          <h1>People</h1>
        </div>
      </div>

      {/* Content */}
      <div className="row align-items-center text-muted" style={{ lineHeight: "1.8" }}>

        {/* Image + Name */}
        <div className="col-12 col-md-5 text-center p-3">
          <img 
            src="media/images/nithinKamath.jpg" 
            alt="Nithin Kamath"
            className="img-fluid mb-3"
            style={{ borderRadius: "50%", maxWidth: "200px" }}
          />
          <h4>Nithin Kamath</h4>
          <h6>Founder, CEO</h6>
        </div>

        {/* Text */}
        <div className="col-12 col-md-7 p-3">
          <p>
            Nithin bootstrapped and founded Zerodha in 2010 to overcome the 
            hurdles he faced during his decade-long stint as a trader.
          </p>

          <p>
            Today, Zerodha has changed the landscape of the Indian broking industry.
          </p>

          <p>
            He is a member of the SEBI Secondary Market Advisory Committee (SMAC).
          </p>

          <p>Playing basketball is his zen.</p>

          <p>
            Connect on{" "}
            <a href="#" style={{ textDecoration: "none" }}>Homepage</a> /{" "}
            <a href="#" style={{ textDecoration: "none" }}>TradingQnA</a> /{" "}
            <a href="#" style={{ textDecoration: "none" }}>Twitter</a>
          </p>
        </div>

      </div>
    </div>
  );
}

export default Team;