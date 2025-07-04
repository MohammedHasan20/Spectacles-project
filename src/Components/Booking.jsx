import React from 'react'
import './Booking.css'
import { useState } from 'react';

const Booking = () => {
    const [formData, setFormData] = useState({
    name: '',
    phone: '',
    address: '',
    date: '',
    time: '',
    email: ''
  });

  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Here you would typically send the data to your backend
    console.log('Form submitted:', formData);
    setIsSubmitted(true);
  };

  if (isSubmitted) {
    return (
      <div className="confirmation-container">
        <div className="confirmation-card">
          <div className="confirmation-header">
            <h2>🎉 Appointment Confirmed!</h2>
            <div className="confirmation-icon">✓</div>
          </div>
          <div className="confirmation-details">
            <h3>Your Home Eye Test Details</h3>
            <p><strong>Name:</strong> {formData.name}</p>
            <p><strong>Phone:</strong> {formData.phone}</p>
            <p><strong>Address:</strong> {formData.address}</p>
            <p><strong>Date:</strong> {formData.date}</p>
            <p><strong>Time:</strong> {formData.time}</p>
            <p className="confirmation-number">Confirmation #: SPH-{Math.floor(100000 + Math.random() * 900000)}</p>
          </div>
          <div className="confirmation-actions">
            <button className="btn calendar-btn">Add to Calendar</button>
            <button className="btn contact-btn">Contact Us</button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="booking-container">
      <div className="booking-header">
        <h1>Book Your Home Eye Test</h1>
        <p>Professional eye care in the comfort of your home</p>
      </div>
      
      <div className="booking-card">
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="name">Full Name</label>
            <input 
              type="text" 
              id="name" 
              name="name" 
              value={formData.name}
              onChange={handleChange}
              required 
            />
          </div>
          
          <div className="form-group">
            <label htmlFor="phone">Phone Number</label>
            <input 
              type="tel" 
              id="phone" 
              name="phone" 
              value={formData.phone}
              onChange={handleChange}
              required 
            />
          </div>
          
          <div className="form-group">
            <label htmlFor="email">Email</label>
            <input 
              type="email" 
              id="email" 
              name="email" 
              value={formData.email}
              onChange={handleChange}
              required 
            />
          </div>
          
          <div className="form-group">
            <label htmlFor="address">Full Address</label>
            <textarea 
              id="address" 
              name="address" 
              value={formData.address}
              onChange={handleChange}
              required 
            />
          </div>
          
          <div className="form-row">
            <div className="form-group">
              <label htmlFor="date">Preferred Date</label>
              <input 
                type="date" 
                id="date" 
                name="date" 
                value={formData.date}
                onChange={handleChange}
                required 
              />
            </div>
            
            <div className="form-group">
              <label htmlFor="time">Preferred Time</label>
              <input 
                type="time" 
                id="time" 
                name="time" 
                value={formData.time}
                onChange={handleChange}
                required 
              />
            </div>
          </div>
          
          <button type="submit" className="submit-btn">Book Appointment</button>
        </form>
      </div>
      
      <div className="benefits-section">
        <h2>Why Choose Our Home Eye Test Service?</h2>
        <div className="benefits-grid">
          <div className="benefit-card">
            <div className="benefit-icon">👓</div>
            <h3>Convenience</h3>
            <p>No travel needed - we come to you at your preferred time.</p>
          </div>
          <div className="benefit-card">
            <div className="benefit-icon">⏱️</div>
            <h3>Time-Saving</h3>
            <p>60-minute comprehensive tests without waiting rooms.</p>
          </div>
          <div className="benefit-card">
            <div className="benefit-icon">🏠</div>
            <h3>Comfortable</h3>
            <p>Get tested in familiar surroundings for more accurate results.</p>
          </div>
        </div>
      </div>
    </div>
  );
};
 

export default Booking
