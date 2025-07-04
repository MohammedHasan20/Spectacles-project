import React from 'react';
import './SotreLocation.css';
import StoreImage from '../assets/Store.jpg';  // ✅ renamed image import

const StoreLocation = () => {
  return (
    <div className="container my-5">
      <h2 className="text-center mb-4">Our Store Location</h2>
      
      <div className="row">
        {/* Store Image */}
        <div className="col-md-6 mb-4">
          <img src={StoreImage} alt="Store" className="img-fluid rounded shadow" />
        </div>

        {/* Store Address and Map */}
        <div className="col-md-6">
          <h5>Store Address:</h5>
          <p>
            <strong>Vision Eye Wear</strong><br />
            Saravanampatti, Coimbatore,<br />
            Tamil Nadu - 641035<br />
            📞 Phone: +91 98765 43210
          </p>

          <div className="map-responsive">
            <iframe
              title="Store Location"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3919.554470563635!2d76.9957665745609!3d11.05972178911661!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ba857c595a1f917%3A0x1833dc7f30f510d!2sSaravanampatti%2C%20Coimbatore%2C%20Tamil%20Nadu%20641035!5e0!3m2!1sen!2sin!4v1717550084074!5m2!1sen!2sin"
              width="100%"
              height="250"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StoreLocation;
