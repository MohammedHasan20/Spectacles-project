import React from 'react';
import './LearnMore.css';
import { Link } from 'react-router-dom';

const LearnMore = () => {
  return (
    <div className="learn-more-container">
      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-content">
          <h1>Your Vision, <span>Our Expertise</span></h1>
          <p>Discover premium eyewear tailored just for you</p>
          <Link to='/booking'><button className="cta-button">Book a Home Eye Test</button></Link>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="benefits-section">
        <h2 className="section-title">Why Choose Spectacle Haven?</h2>
        <div className="benefits-grid">
          {[
            { icon: '🏠', title: 'Home Eye Tests', desc: 'Professional exams in your living room' },
            { icon: '⏱️', title: '24hr Express', desc: 'Ready-made glasses in 1 day' },
            { icon: '💎', title: '500+ Frames', desc: 'Luxury to budget-friendly options' },
            { icon: '🛡️', title: 'Damage Coverage', desc: '1-year accidental protection' }
          ].map((item, index) => (
            <div key={index} className="benefit-card">
              <div className="benefit-icon">{item.icon}</div>
              <h3>{item.title}</h3>
              <p>{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Services Section - Updated without virtual try-on */}
      <section className="services-section">
        <h2 className="section-title">Our Premium Services</h2>
        <div className="services-tabs">
          <div className="service-card">
            <div className="service-icon">👁️</div>
            <h3>Home Eye Tests</h3>
            <ul>
              <li>60-minute comprehensive exam</li>
              <li>Glaucoma screening included</li>
              <li>Frame consultation</li>
            </ul>
            <button className="service-button">Learn More</button>
          </div>
          
          <div className="service-card highlighted">
            <div className="service-icon">👓</div>
            <h3>Frame Selection</h3>
            <ul>
              <li><strong>In-person fitting</strong> with style experts</li>
              <li>Face shape analysis</li>
              <li>Kids' collection</li>
            </ul>
            <button className="service-button">Browse Frames</button>
          </div>
          
          <div className="service-card">
            <div className="service-icon">🔍</div>
            <h3>Lens Options</h3>
            <ul>
              <li>Blue light filtering</li>
              <li>Transition lenses</li>
              <li>Ultra-thin options</li>
            </ul>
            <button className="service-button">View Lenses</button>
          </div>
        </div>
      </section>

      {/* Features Section - Updated without AR */}
      <section className="features-section">
        <h2 className="section-title">Our Key Features</h2>
        <div className="feature-list">
          <div className="feature-item">
            <div className="feature-badge">POPULAR</div>
            <h3>Frame Insurance</h3>
            <p>$10/month covers accidental damage</p>
          </div>
          <div className="feature-item">
            <div className="feature-badge">EXCLUSIVE</div>
            <h3>Home Trial Kit</h3>
            <p>3 frames shipped to your door to test</p>
          </div>
          <div className="feature-item">
            <div className="feature-badge">NEW</div>
            <h3>Style Consultation</h3>
            <p>Expert advice for your face shape</p>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="faq-section">
        <h2 className="section-title">Frequently Asked Questions</h2>
        <div className="faq-grid">
          {[
            { question: "How do I choose frames without virtual try-on?", 
              answer: "Our experts will bring multiple options to your home appointment and provide personalized recommendations based on your face shape and style." },
            { question: "Do you accept insurance?", answer: "Yes! We work with VisionCare, EyeMed, and Medicare." },
            { question: "What's your return policy?", answer: "30-day no-questions-asked returns on all eyewear." }
          ].map((item, index) => (
            <details key={index} className="faq-item">
              <summary>{item.question}</summary>
              <p>{item.answer}</p>
            </details>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <h2>Ready for Clearer Vision?</h2>
        <p>Book your home eye test today and get 15% off your first pair</p>
        <div className="cta-buttons">
          <Link to='/booking'><button className="primary-cta">Book Now</button></Link>
          <button className="secondary-cta">Chat With Us</button>
        </div>
      </section>
    </div>
  );
};

export default LearnMore;