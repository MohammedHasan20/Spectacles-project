import './HomeEyeTest.css'
import BookTest from '../assets/booktest.jpg';
import Testingvideo from '../assets/Testingvideo.mp4';
import { Link } from 'react-router-dom';
import Logo from '../assets/logo.png'


const HomeEyeTest = () => {
  return (
    <>
      <div className="eye-test-container">
        <div className="eye-test-text">
          <div className="logo">
            <img src={Logo} alt="Logo" className="logo-img" />
            <span className="logo-text"> <span className="at-home">at home</span></span>
          </div>
          <h1>Book a home eye test</h1>
          <p>Get 6 Sigma Eye Test & 150+ trendy frames to choose from</p>
          <Link to='/booking'><button className="book-button">Booking </button></Link>
        </div>
        <div className="eye-test-image">
          <img src={BookTest} alt="Home Eye Test" />
        </div>
      </div>

      {/* Bottom section with video and info */}
      <div className="container my-5">
        <div className="row g-4 align-items-center">
          {/* Left - Video */}
          <div className="col-md-6">
            <div className="booking-video rounded overflow-hidden shadow">
              <video className="  w-100" style={{height:"100vh", width:'100%'}} autoPlay muted loop playsInline>
                <source src={Testingvideo} />
              </video>
            </div>
          </div>

          {/* Right - Info Card */}
          <div className="col-md-6">
            <div className="info-card bg-white rounded-3 shadow p-4">
              <h4><strong>Lenskart at Home</strong></h4>
              <p className="text-muted mb-2">Eye Test & Frame Trial Service</p>

              <div className="d-flex align-items-center mb-3">
                <span className="text-success me-2">&#9733;&#9733;&#9733;&#9733;&#9733;</span>
                <span className="text-muted">4.9 (17k)</span>
              </div>

              <h6><strong>Eye test eligibility</strong></h6>
              <ul className="list-unstyled mb-3">
                <li><span className="text-success me-2">&#10003;</span> A well-lit room with 10 ft space is required</li>
                <li><span className="text-success me-2">&#10003;</span> Required age for eye test is 14 - 75 years</li>
                <li><span className="text-danger me-2">&#10007;</span> Not for Diabetics or those with High BP</li>
              </ul>

              <hr />

              <h6><strong>What to expect?</strong></h6>
              <ul className="list-unstyled mb-4">
                <li>👁️ 12 Step Eye Checkup by certified professionals</li>
                <li>💡 Latest Eye Test Equipments</li>
                <li>👓 Try 150+ frames at home</li>
              </ul>

              <p>
                <span className="text-decoration-line-through text-muted">₹120</span>
                <span className="text-primary fw-bold ms-2">₹99</span>
              </p>

             <Link to='/booking'><button className="btn btn-primary w-100 rounded-pill fw-bold">BOOK APPOINTMENT</button></Link>
            </div>
          </div>
          <div className='col-md-6'>
            <h3 className='faq-question text-primary mb-4'>FAQs About Home Eye Tests</h3>
             <div className="accordion" id="faqAccordion">
        
        {/* FAQ 1 */}
        <div className="accordion-item">
          <h2 className="accordion-header" id="headingOne">
            <button className="accordion-button" type="button" data-bs-toggle="collapse" data-bs-target="#collapseOne">
              What is Lenskart Home Eye Test?
            </button>
          </h2>
          <div id="collapseOne" className="accordion-collapse collapse" data-bs-parent="#faqAccordion">
            <div className="accordion-body">
              It’s an eye test service at your home by certified professionals using modern tools and a range of frames.
            </div>
          </div>
        </div>

        {/* FAQ 2 */}
        <div className="accordion-item">
          <h2 className="accordion-header" id="headingTwo">
            <button className="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#collapseTwo">
              Why Should I Opt for the Lenskart Home Eye Test?
            </button>
          </h2>
          <div id="collapseTwo" className="accordion-collapse collapse" data-bs-parent="#faqAccordion">
            <div className="accordion-body">
              It’s convenient, safe, and you can try frames at home with a professional’s help.
            </div>
          </div>
        </div>

        {/* FAQ 3 */}
        <div className="accordion-item">
          <h2 className="accordion-header" id="headingThree">
            <button className="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#collapseThree">
              What Cities Is this Service Available In?
            </button>
          </h2>
          <div id="collapseThree" className="accordion-collapse collapse" data-bs-parent="#faqAccordion">
            <div className="accordion-body">
              This service is available in all major metropolitan and tier-1 cities across India.
            </div>
          </div>
        </div>
      </div>

          </div>
        </div>
      </div>
    </>
  )
}

export default HomeEyeTest
