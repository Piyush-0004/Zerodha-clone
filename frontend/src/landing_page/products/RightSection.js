import React from 'react';

function RightSection({ imageURL, productName, productDescription, learnMore }) {
  return ( 
    <div className="container py-5">
      <div className="row align-items-center">

        {/* Content */}
        <div className="col-12 col-md-6 p-3 order-2 order-md-1">
          <h1 className="mb-3">{productName}</h1>
          <p>{productDescription}</p>

          {learnMore && (
            <a href={learnMore} style={{ textDecoration: "none" }}>
              Learn More <i className="fa-solid fa-arrow-right"></i>
            </a>
          )}
        </div>

        {/* Image */}
        <div className="col-12 col-md-6 text-center p-3 order-1 order-md-2">
          <img 
            src={imageURL} 
            alt={productName}
            className="img-fluid"
            style={{ maxWidth: "90%" }}
          />
        </div>

      </div>
    </div>    
  );
}

export default RightSection;