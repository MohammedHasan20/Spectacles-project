import React from 'react';
import { Link } from 'react-router-dom';
import './SubNavigation.css';

const SubNavigation = () => {
  return (
    <div className="sub-nav container-fluid py-2 px-3">
      <div className="row align-items-center">
        {/* Navigation Links */}
        <div className="col-12 col-lg-9 mb-2 mb-lg-0">
          <div className="sub-links d-flex flex-wrap gap-3">
            <Link to="/eyeglasses" className="sub-nav-link">EYEGLASSES</Link>
            <Link to="/sun-glasses" className="sub-nav-link">SUNGLASSES</Link>
            <Link to="/about-page" className="sub-nav-link">ABOUT PAGE</Link>
            <Link to="/home-eye-test" className="sub-nav-link">HOME EYE-TEST</Link>
            <Link to="/store-locator" className="sub-nav-link">STORE LOCATOR</Link>
          </div>
        </div>

        {/* Buttons */}
       
      </div>
    </div>
  );
};

export default SubNavigation;
