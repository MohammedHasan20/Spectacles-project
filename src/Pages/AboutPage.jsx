import React from 'react';
import './About.css';
import { FaGlasses, FaEye, FaAward, FaHeart } from 'react-icons/fa';
import About1 from '../assets/About1.webp';
import About2 from '../assets/About2.jpeg'

const About = () => {
  return (
    <div className="about-page">
      {/* Hero Section */}
      <section className="about-hero">
        <div className="hero-overlay"></div>
        <div className="hero-content">
          <h1>See the World Clearly</h1>
          <p>Premium eyewear crafted with precision and passion</p>
        </div>
      </section>

      {/* Our Story */}
      <section className="our-story">
        <div className="container">
          <div className="story-grid">
            <div className="story-content">
              <h2>Our Vision</h2>
              <p>
                Founded in 2010, Spectacle Haven began with a simple mission: to help people see the world in style. 
                What started as a small boutique in Milan has grown into an international brand known for innovative 
                designs and unparalleled craftsmanship.
              </p>
              <p>
                Each pair of glasses is meticulously crafted using only the finest materials, combining cutting-edge 
                technology with old-world artistry to create eyewear that stands the test of time.
              </p>
            </div>
            <div className="story-image">
              <img src={About1} alt="Craftsman hand-making spectacles" />
              <div className="image-border"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="our-values">
        <div className="container">
          <h2>What We Stand For</h2>
          <div className="values-grid">
            <div className="value-card">
              <div className="value-icon">
                <FaGlasses />
              </div>
              <h3>Innovative Design</h3>
              <p>Pushing boundaries with bold, contemporary styles that never compromise on comfort.</p>
            </div>
            <div className="value-card">
              <div className="value-icon">
                <FaEye />
              </div>
              <h3>Visual Wellness</h3>
              <p>Advanced lens technology that protects and enhances your vision in all conditions.</p>
            </div>
            <div className="value-card">
              <div className="value-icon">
                <FaAward />
              </div>
              <h3>Quality Craftsmanship</h3>
              <p>Hand-assembled frames with precision engineering for lasting durability.</p>
            </div>
            <div className="value-card">
              <div className="value-icon">
                <FaHeart />
              </div>
              <h3>Sustainable Future</h3>
              <p>Eco-friendly materials and ethical production practices.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="our-team">
        <div className="container">
          <h2>Meet The Visionaries</h2>
          <div className="team-content">
            <img src={About2}alt="Spectacle Haven team" className="team-photo" />
            <div className="team-description">
              <p>
                Our diverse team of opticians, designers, and engineers share a common passion for 
                perfect vision and impeccable style. With experts from 12 countries, we bring global 
                perspectives to every frame we create.
              </p>
              <p>
                We're not just selling glasses - we're helping people express their personality and 
                see the world at its best. That's why every Spectacle Haven purchase includes a 
                complimentary vision consultation.
              </p>
              <button className="btn-cta">Visit Our Showroom</button>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="testimonials">
        <div className="container">
          <h2>What Our Customers Say</h2>
          <div className="testimonial-grid">
            <div className="testimonial-card">
              <div className="quote">"The most comfortable glasses I've ever worn. Worth every penny!"</div>
              <div className="author">- Marco L., Milan</div>
            </div>
            <div className="testimonial-card">
              <div className="quote">"I get compliments everywhere I go. These glasses are art."</div>
              <div className="author">- Sophie T., Paris</div>
            </div>
            <div className="testimonial-card">
              <div className="quote">"Perfect vision and style that lasts. My go-to eyewear brand."</div>
              <div className="author">- James K., New York</div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;