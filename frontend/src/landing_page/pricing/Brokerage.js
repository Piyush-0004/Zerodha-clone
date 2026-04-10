import React from 'react';

function Brokerage() {
  return ( 
    <div className="container py-5">

      <div className="row border-top pt-4">

        {/* Full Width Content */}
        <div className="col-12 p-3">

          <a href="#" style={{ textDecoration: "none" }}>
            <h3 className="fs-5 mb-3">Brokerage calculator</h3>
          </a>

          <ul 
            className="text-muted ps-3"
            style={{ lineHeight: "1.9" }}
          >
            <li><b>Call & trade:</b> Additional charges of ₹50 per order.</li>
            <li>Digital contract notes will be sent by e-mail.</li>
            <li><b>Physical CMR request:</b> First request is free, then charges apply.</li>
            <li><b>NRI brokerage (non-PIS):</b> 0.5% or ₹100 per order.</li>
            <li><b>NRI brokerage (PIS):</b> 0.5% or ₹200 per order.</li>
            <li><b>Debit balance:</b> ₹40 per order if account is in debit.</li>
            <li><b>GST:</b> 18% on brokerage + charges.</li>
          </ul>

        </div>

      </div> 

    </div>       
  );
}

export default Brokerage;