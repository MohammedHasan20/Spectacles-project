import React, { useState } from 'react';
import { Link } from 'react-router-dom'
import round from '../assets/Round.webp';
import catEye from '../assets/cateye.webp';
import clubmaster from '../assets/clubmaster.webp';
import transparent from '../assets/trans.webp';
import blend from '../assets/blend.webp';
import airclipon from '../assets/airclipon.webp';
import airflex from '../assets/airflex.webp';
import Retro from '../assets/Aviator.webp';
import './TrendCarousel.css'
import AdImage from '../assets/second image.jpg'

const TrendCarousel = () => {
  const products = [
    { name: 'Round', image: round },
    { name: 'Cat-Eye', image: catEye },
    { name: 'Clubmaster', image: clubmaster },
    { name: 'Transparent', image: transparent },
    { name: 'blend', image: blend },
    { name: 'AirFlex on', image: airclipon },
    { name: 'airflex', image: airflex },
    { name: 'Retro Aviator', image: Retro }
  ];

  const [startIndex, setStartIndex] = useState(0);
  const itemsPerPage = 4;

  const handlePrev = () => {
    setStartIndex((prev) => Math.max(prev - itemsPerPage, 0));
  };

  const handleNext = () => {
    setStartIndex((prev) =>
      Math.min(prev + itemsPerPage, products.length - itemsPerPage)
    );
  };

  const visibleProducts = products.slice(startIndex, startIndex + itemsPerPage);

  return (
    <>
      <div className='container py-5'>
        <div className='row align-items-center'>
          {/* Left Text */}
          <div className='col-md-3 text-center text-md-start mb-3 mb-md-0'>
            <h2 className='fw-light'>WEAR</h2>
            <h2 className='fw-light'>THE</h2>
            <h1 style={{ fontWeight: "bold" }}>TREND</h1>
            <p className='text-muted'>Our hottest collections</p>
            <div className='d-flex gap-2 mt-3'>
              <button className='btn btn-outline-primary' onClick={handlePrev} disabled={startIndex === 0}>
                &#8592; Prev
              </button>
              <button className='btn btn-outline-primary' onClick={handleNext} disabled={startIndex + itemsPerPage >= products.length}>
                Next &#8594;
              </button>
            </div>
          </div>

          {/* Carousel Section */}
          <div className='col-md-9'>
            <div className='d-flex justify-content-between flex-wrap gap-4'>
              {visibleProducts.map((product, index) => (
                <div key={index} className='text-center'>
                  <img
                    src={product.image}
                    alt={product.name}
                    style={{ width: '120px', height: 'auto' }}
                  />
                  <h6 className='mt-2'>{product.name}</h6>
                  <Link to='/eyeglasses'><button className='btn btn-info text-white mt-2 px-4'>Explore</button></Link>
                </div>
              ))}
            </div>
          </div>
          {/* Description  */}
          <div className='lens-replacment-container'>
            <hr className='line' />
            <span className='text'>FREE LENS REPLACMENT AT STORE</span>
            <hr className='line' />
          </div>
        </div>
      </div>
      <div className='container-fluid position-relative text-center text-white  d-flex align-item-end p-5'
        style={{
          backgroundImage: `URL(${AdImage})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          minHeight: "800px",
          padding: 0,
          margin: 0,
          marginTop: 0
        }}>
        <div className="position-relative z-1 ">
          <h2 className="fw-bold caption">We Make Great Lenses.</h2>
          <h3 className="fw-bolder">Try It To Believe It.</h3>

          <div className="d-flex justify-content-center gap-3">
            <Link to='/learnmore'><button className="btn btn-outline-light px-4">Learn More</button></Link>
            <Link to='/eyeglasses'><button className="btn btn-primary px-4">Shop Now</button></Link>
          </div>
        </div>
      </div>
      <div className='buy-one-container'>
        <hr className='line'/>
        <span className='text'>BUY ONE GET ONE FREE</span>
        <hr className='line'/>
      </div>
    </>
  );
};

export default TrendCarousel;
