import React from 'react';

function Footer() {
  return ( 
    <footer style={{ backgroundColor: "rgb(240,240,240)" }}>
      
      <div className="container border-top mt-5 py-5">
        <div className="row">

          {/* Logo + Info */}
          <div className="col-12 col-md-6 col-lg-3 mb-4">
            <img 
              src="media/images/logo.svg" 
              alt="Logo"
              className="img-fluid mb-3"
              style={{ maxWidth: "150px" }}
            />
            <p className="text-muted">
              &copy; 2010 - 2025, Zerodha Broking Ltd.<br />
              All rights reserved.
            </p>
          </div>

          {/* Company */}
          <div className="col-6 col-md-3 col-lg-3 mb-4">
            <h2 className="fs-6">Company</h2>
            <ul className="list-unstyled">
              <li><a href="#" className="text-muted text-decoration-none">Philosophy</a></li>
              <li><a href="#" className="text-muted text-decoration-none">Press & media</a></li>
              <li><a href="#" className="text-muted text-decoration-none">Careers</a></li>
              <li><a href="#" className="text-muted text-decoration-none">Zerodha Cares</a></li>
              <li><a href="#" className="text-muted text-decoration-none">Zerodha.tech</a></li>
              <li><a href="#" className="text-muted text-decoration-none">Open source</a></li>
              <li><a href="#" className="text-muted text-decoration-none">About</a></li>
            </ul>
          </div>

          {/* Support */}
          <div className="col-6 col-md-3 col-lg-3 mb-4">
            <h2 className="fs-6">Support</h2>
            <ul className="list-unstyled">
              <li><a href="#" className="text-muted text-decoration-none">Contact us</a></li>
              <li><a href="#" className="text-muted text-decoration-none">Support portal</a></li>
              <li><a href="#" className="text-muted text-decoration-none">How to file a complaint?</a></li>
              <li><a href="#" className="text-muted text-decoration-none">Status of complaints</a></li>
              <li><a href="#" className="text-muted text-decoration-none">Bulletin</a></li>
              <li><a href="#" className="text-muted text-decoration-none">Circular</a></li>
              <li><a href="#" className="text-muted text-decoration-none">Z-Connect blog</a></li>
              <li><a href="#" className="text-muted text-decoration-none">Downloads</a></li>
            </ul>
          </div>

          {/* Account */}
          <div className="col-6 col-md-3 col-lg-3 mb-4">
            <h2 className="fs-6">Account</h2>
            <ul className="list-unstyled">
              <li><a href="#" className="text-muted text-decoration-none">Open demat account</a></li>
              <li><a href="#" className="text-muted text-decoration-none">Minor account</a></li>
              <li><a href="#" className="text-muted text-decoration-none">NRI account</a></li>
              <li><a href="#" className="text-muted text-decoration-none">Commodity</a></li>
              <li><a href="#" className="text-muted text-decoration-none">Dematerialisation</a></li>
              <li><a href="#" className="text-muted text-decoration-none">Fund transfer</a></li>
              <li><a href="#" className="text-muted text-decoration-none">MTF</a></li>
              <li><a href="#" className="text-muted text-decoration-none">Referral program</a></li>
            </ul>
          </div>

        </div>

        {/* Long Text */}
        <div className="mt-4 text-muted" style={{ fontSize: "12px" }}>
          <p>
            Zerodha Broking Ltd.: Member of NSE, BSE & MCX – SEBI Registration no.: INZ000031633...
          </p>
          <p>
            Procedure to file a complaint on SEBI SCORES: Register on SCORES portal...
          </p>
          <p>
            Investments in securities market are subject to market risks...
          </p>
        </div>
      </div>

      {/* Bottom Links */}
      <div className="text-center pb-3 px-3">
        <div className="d-flex flex-wrap justify-content-center gap-3">
          <a href="#" className="text-muted text-decoration-none">NSE</a>
          <a href="#" className="text-muted text-decoration-none">BSE</a>
          <a href="#" className="text-muted text-decoration-none">Terms & conditions</a>
          <a href="#" className="text-muted text-decoration-none">Policies</a>
          <a href="#" className="text-muted text-decoration-none">Privacy policy</a>
          <a href="#" className="text-muted text-decoration-none">Disclosure</a>
        </div>
      </div>

    </footer>
  );
}

export default Footer;