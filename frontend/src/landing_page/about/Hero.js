import React from 'react';

function Hero() {
  return ( 
    <div className="container py-5">

      {/* Heading */}
      <div className="row text-center mb-5">
        <div className="col-12">
          <h1 className="fs-3 fs-md-2">
            We pioneered the discount broking model in India.
            <br />
            Now, we are breaking ground with our technology.
          </h1>
        </div>
      </div>

      {/* Content */}
      <div className="row border-top pt-4 text-muted" style={{ lineHeight: "1.8" }}>
        
        {/* Left */}
        <div className="col-12 col-md-6 p-3">
          <p>
            We kick-started operations on the 15th of August, 2010 with the goal 
            of breaking all barriers that traders and investors face in India in 
            terms of cost, support, and technology.
          </p>

          <p>
            Today, our disruptive pricing models and in-house technology have 
            made us the biggest stock broker in India.
          </p>

          <p>
            Over 1.6+ crore clients place billions of orders every year through 
            our ecosystem of investment platforms.
          </p>
        </div>

        {/* Right */}
        <div className="col-12 col-md-6 p-3">
          <p>
            In addition, we run a number of popular open online educational and 
            community initiatives to empower retail traders and investors.
          </p>

          <p>
            <a href="#" style={{ textDecoration: "none" }}>
              Rainmatter
            </a>, our fintech fund and incubator, has invested in several startups.
          </p>

          <p>
            We are always innovating—catch up on updates on our blog or learn more 
            about our business and product philosophies.
          </p>
        </div>

      </div>
    </div>
  );
}

export default Hero;