import React from 'react'
import Google from '../assets/googlepaly.svg';
import AppStore from '../assets/appstore2.png'
import './Footer.css'


const Footer = () => {
  return (
    <>
      <footer className="bg-dark text-white pt-5 pb-3 mt-5">
        <div className="container">
          <div className="row">

            {/* Services */}
            <div className="col-md-3 mb-4">
              <h5>Services</h5>
              <ul className="list-unstyled">
                <li><a href="#" className="text-white text-decoration-none">Store Locator</a></li>
                <li><a href="#" className="text-white text-decoration-none">Buying Guide</a></li>
                <li><a href="#" className="text-white text-decoration-none">Frame Size</a></li>
              </ul>
            </div>

            {/* About Us */}
            <div className="col-md-3 mb-4">
              <h5>About Us</h5>
              <ul className="list-unstyled">
                <li><a href="#" className="text-white text-decoration-none">We Are Hiring</a></li>
                <li><a href="#" className="text-white text-decoration-none">Refer And Earn</a></li>
                <li><a href="#" className="text-white text-decoration-none">About Us</a></li>
                <li><a href="#" className="text-white text-decoration-none">Lenskart Coupons</a></li>
              </ul>
            </div>

            {/* Help */}
            <div className="col-md-3 mb-4">
              <h5>Help</h5>
              <ul className="list-unstyled">
                <li><a href="#" className="text-white text-decoration-none">FAQ's</a></li>
                <li><a href="#" className="text-white text-decoration-none">Grievance Redressal</a></li>
                <li><a href="#" className="text-white text-decoration-none">Cardemi</a></li>
              </ul>
            </div>

            {/* App and Info */}
            <div className="col-md-3 text-center text-md-start mb-4">
              <div className="mb-3">
                <img src={Google} alt="Google Play" className="me-2" width="120" />
                <img src={AppStore} alt="App Store" width="120"  style={{backgroundColor:"black"}}/>
              </div>
              <p className="small">Download Lenskart App to buy<br />Eyeglasses, Sunglasses and Contact Lenses</p>
            </div>
          </div>

          {/* Bottom Strip */}
          <hr className="border-light" />
          <div className="d-flex flex-column flex-md-row justify-content-between align-items-center">
            <div className="text-center text-md-start mb-2 mb-md-0">
              <a href="#" className="text-white text-decoration-none me-3">T & C</a>
              <a href="#" className="text-white text-decoration-none me-3">Privacy</a>
              <a href="#" className="text-white text-decoration-none">Disclaimer</a>
            </div>
            <div className="text-center">
              <span>Follow Us: </span>
              <a href="#" className="text-white ms-2"><i className="fab fa-facebook-f"></i></a>
              <a href="#" className="text-white ms-2"><i className="fab fa-instagram"></i></a>
              <a href="#" className="text-white ms-2"><i className="fab fa-twitter"></i></a>
            </div>
          </div>
        </div>
      </footer>




    </>
  )
}

export default Footer
