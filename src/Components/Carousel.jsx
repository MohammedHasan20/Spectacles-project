import React from 'react';
import Carousel1 from '../assets/video1.mp4';
import Carousel2 from '../assets/video2.mp4';
import Carousel3 from '../assets/video3.mp4';
import './Carousel.css';

const Carousel = () => {
  return (
    <div id="carouselVideo" className="carousel slide" data-bs-ride="carousel">
      <div className="carousel-inner">
        {/* Slide 1 */}
        <div className="carousel-item active">
          <video className="d-block w-100" autoPlay muted loop playsInline>
            <source src={Carousel1} />
          </video>
          <div className="carousel-caption d-none d-md-block">
            <h5 style={{ fontSize: '2.2rem', color: 'lightcyan' }}>
              UPGRADE YOUR VISION WITH OUR PREMIMUM COLLECTION OF SPECTALCLES!
            </h5>
          </div>
        </div>

        {/* Slide 2 */}
        <div className="carousel-item">
          <video className="d-block w-100" autoPlay muted loop playsInline>
            <source src={Carousel2} />
          </video>
          <div className="carousel-caption d-none d-md-block">
            <h5 style={{ fontSize: '2.3rem', color: 'lightcyan' }}>
              ADVANCED LENSES FOR CLARITY, EYE COMFORT, AND PROTECTION!
            </h5>
          </div>
        </div>  

        {/* Slide 3 */}
        <div className="carousel-item">
          <video className="d-block w-100" autoPlay muted loop playsInline>
            <source src={Carousel3} />
          </video>
        </div>
      </div>

      {/* control*/}
      <button
        className="carousel-control-prev"
        type="button"
        data-bs-target="#carouselVideo"
        data-bs-slide="prev"
      >
        <span className="carousel-control-prev-icon"></span>
        <span className="visually-hidden">Previous</span>
      </button>
      <button
        className="carousel-control-next"
        type="button"
        data-bs-target="#carouselVideo"
        data-bs-slide="next"
      >
        <span className="carousel-control-next-icon"></span>
        <span className="visually-hidden">Next</span>
      </button>
    </div>
  );
};

export default Carousel;
