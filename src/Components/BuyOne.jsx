import Sunglasses from '../assets/buyone.jpg';
import { Link } from 'react-router-dom';
import './BuyOne.css'

const BuyOne = () => {
  return (
    <>
      <div
        className="
          container-fluid 
          position-relative 
          text-white 
          d-flex 
          justify-content-end 
          align-items-start 
          p-5
        "
        style={{
          backgroundImage: `url(${Sunglasses})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          minHeight: "800px",
          marginTop: "60px",
          objectFit: "cover",
        }}
      >
        <div className="text-end">
          <h2 className="offer">Zoom-in on anti-glare</h2>
          <h2 className="offer">blue-light-blocking</h2>
          <h2 className="offer">UV-protected lenses</h2>

          <div className="mt-3">
           <Link to='/eyeglasses'> <button type="button" className="btn btn-primary me-2">
              Shop Now
            </button></Link>
            <Link to='/learnmore'><button type="button" className="btn btn-outline-light">
              Learn More
            </button></Link>
          </div>
        </div>
      </div>
      <div className='book-test'>
        <hr  className='line'/>
       <span className='text'>BOOK EYE TEST AT HOME</span>
       <hr className='line'/>
      </div>
    </>
  )
}

export default BuyOne
