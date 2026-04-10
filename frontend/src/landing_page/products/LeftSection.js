import React from 'react';

function LeftSection({ 
  imageURL, 
  productName, 
  productDescription, 
  tryDemo, 
  learnMore, 
  googlePlay, 
  appStore 
}) {
  return ( 
    <div className="container py-5">
      <div className="row align-items-center">

        {/* Image */}
        <div className="col-12 col-md-6 text-center p-3">
          <img 
            src={imageURL} 
            alt={productName}
            className="img-fluid"
            style={{ maxWidth: "90%" }}
          />
        </div>

        {/* Content */}
        <div className="col-12 col-md-6 p-3">
          <h1 className="mb-3">{productName}</h1>
          <p>{productDescription}</p>

          {/* Links */}
          <div className="d-flex flex-wrap gap-4 mt-3">

            {tryDemo && (
              <a href={tryDemo} style={{ textDecoration: "none" }}>
                Try Demo <i className="fa-solid fa-arrow-right"></i>
              </a>
            )}

            {learnMore && (
              <a href={learnMore} style={{ textDecoration: "none" }}>
                Learn More <i className="fa-solid fa-arrow-right"></i>
              </a>
            )}

          </div>

          {/* App Links */}
          <div className="d-flex flex-wrap gap-3 mt-3">

            {googlePlay && (
              <a href={googlePlay}>
                <img 
                  src="media/images/googlePlayBadge.svg" 
                  alt="Google Play"
                  className="img-fluid"
                  style={{ maxWidth: "140px" }}
                />
              </a>
            )}

            {appStore && (
              <a href={appStore}>
                <img 
                  src="media/images/appStoreBadge.svg" 
                  alt="App Store"
                  className="img-fluid"
                  style={{ maxWidth: "140px" }}
                />
              </a>
            )}

          </div>
        </div>

      </div>
    </div>
  );
}

export default LeftSection;