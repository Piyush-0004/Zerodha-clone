import React from 'react';

function CreateTicket() {
  return ( 
    <div className="container py-5">

      <div className="row mb-4">
        <div className="col-12">
          <h3 className="fs-5 text-muted">
            To create a ticket, select a relevant topic
          </h3>
        </div>
      </div>

      <div className="row">

        {/* Card */}
        <div className="col-12 col-sm-6 col-md-4 mb-4">
          <h5 className="text-muted mb-3">
            <i className="fa-solid fa-circle-plus"></i> Account Opening
          </h5>
          <div className="d-flex flex-column gap-2">
            <a href="#">Resident individual</a>
            <a href="#">Minor</a>
            <a href="#">Non Resident Indian (NRI)</a>
            <a href="#">Company, Partnership, HUF and LLP</a>
            <a href="#">Glossary</a>
          </div>
        </div>

        {/* Card */}
        <div className="col-12 col-sm-6 col-md-4 mb-4">
          <h5 className="text-muted mb-3">
            <i className="fa-regular fa-user"></i> Your Zerodha Account
          </h5>
          <div className="d-flex flex-column gap-2">
            <a href="#">Your Profile</a>
            <a href="#">Account modification</a>
            <a href="#">Client Master Report (CMR)</a>
            <a href="#">Nomination</a>
            <a href="#">Transfer of securities</a>
          </div>
        </div>

        {/* Card */}
        <div className="col-12 col-sm-6 col-md-4 mb-4">
          <h5 className="text-muted mb-3">
            <i className="fa-solid fa-chart-simple"></i> Kite
          </h5>
          <div className="d-flex flex-column gap-2">
            <a href="#">IPO</a>
            <a href="#">Trading FAQs</a>
            <a href="#">Margins</a>
            <a href="#">Charts and orders</a>
            <a href="#">Alerts</a>
          </div>
        </div>

        {/* Card */}
        <div className="col-12 col-sm-6 col-md-4 mb-4">
          <h5 className="text-muted mb-3">
            <i className="fa-solid fa-wallet"></i> Funds
          </h5>
          <div className="d-flex flex-column gap-2">
            <a href="#">Add money</a>
            <a href="#">Withdraw money</a>
            <a href="#">Bank accounts</a>
            <a href="#">eMandates</a>
          </div>
        </div>

        {/* Card */}
        <div className="col-12 col-sm-6 col-md-4 mb-4">
          <h5 className="text-muted mb-3">
            <i className="fa-regular fa-circle-user"></i> Console
          </h5>
          <div className="d-flex flex-column gap-2">
            <a href="#">Portfolio</a>
            <a href="#">Corporate actions</a>
            <a href="#">Funds statement</a>
            <a href="#">Reports</a>
            <a href="#">Profile</a>
          </div>
        </div>

        {/* Card */}
        <div className="col-12 col-sm-6 col-md-4 mb-4">
          <h5 className="text-muted mb-3">
            <i className="fa-solid fa-coins"></i> Coin
          </h5>
          <div className="d-flex flex-column gap-2">
            <a href="#">Mutual funds</a>
            <a href="#">NPS</a>
            <a href="#">Features</a>
            <a href="#">Payments</a>
            <a href="#">General</a>
          </div>
        </div>

      </div>

    </div> 
  );
}

export default CreateTicket;