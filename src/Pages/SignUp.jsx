import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FaEnvelope, FaLock, FaUser, FaEye, FaEyeSlash, FaHome } from 'react-icons/fa';
import './Signup.css';

const Signup = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: ''
  });
  const [errors, setErrors] = useState({});
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [signupSuccess, setSignupSuccess] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });
    if (errors[name]) {
      setErrors({
        ...errors,
        [name]: null
      });
    }
  };

  const validateForm = () => {
    const newErrors = {};
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const passwordRegex = /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d@$!%*#?&]{8,}$/;

    if (!formData.name.trim()) {
      newErrors.name = 'Full name is required';
    } else if (formData.name.trim().length < 3) {
      newErrors.name = 'Name must be at least 3 characters';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!emailRegex.test(formData.email)) {
      newErrors.email = 'Please enter a valid email';
    }

    if (!formData.password) {
      newErrors.password = 'Password is required';
    } else if (!passwordRegex.test(formData.password)) {
      newErrors.password = 'Password must be at least 8 characters with at least one letter and one number';
    }

    if (!formData.confirmPassword) {
      newErrors.confirmPassword = 'Please confirm your password';
    } else if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    setIsLoading(true);

    try {
      await new Promise(resolve => setTimeout(resolve, 1500));
      console.log('Signup data:', formData);
      setSignupSuccess(true);
      setTimeout(() => navigate('/'), 2000);
    } catch (error) {
      console.error('Signup error:', error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="signup-page-container">
      <div className="signup-form-container">
        {signupSuccess ? (
          <div className="signup-success-message">
            <h2 className="signup-success-heading">Account Created Successfully!</h2>
            <p className="signup-success-text">Redirecting to home page...</p>
            <div className="signup-home-redirect">
              <FaHome className="signup-home-icon" /> 
              <Link to="/" className="signup-home-link">Go to Home Now</Link>
            </div>
          </div>
        ) : (
          <>
            <h2 className="signup-title">Create Account</h2>
            <p className="signup-subtitle">Join us today to get started</p>

            <form onSubmit={handleSubmit} className="signup-form">
              <div className={`signup-input-group ${errors.name ? 'signup-input-error' : ''}`}>
                <FaUser className="signup-input-icon" />
                <input
                  type="text"
                  name="name"
                  placeholder="Full name"
                  value={formData.name}
                  onChange={handleChange}
                  className="signup-input-field"
                />
                {errors.name && <span className="signup-error-message">{errors.name}</span>}
              </div>

              <div className={`signup-input-group ${errors.email ? 'signup-input-error' : ''}`}>
                <FaEnvelope className="signup-input-icon" />
                <input
                  type="email"
                  name="email"
                  placeholder="Email address"
                  value={formData.email}
                  onChange={handleChange}
                  className="signup-input-field"
                />
                {errors.email && <span className="signup-error-message">{errors.email}</span>}
              </div>

              <div className={`signup-input-group ${errors.password ? 'signup-input-error' : ''}`}>
                <FaLock className="signup-input-icon" />
                <input
                  type={showPassword ? "text" : "password"}
                  name="password"
                  placeholder="Password (min 8 chars)"
                  value={formData.password}
                  onChange={handleChange}
                  className="signup-input-field"
                />
                <button
                  type="button"
                  className="signup-password-toggle"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? <FaEyeSlash /> : <FaEye />}
                </button>
                {errors.password && <span className="signup-error-message">{errors.password}</span>}
              </div>

              <div className={`signup-input-group ${errors.confirmPassword ? 'signup-input-error' : ''}`}>
                <FaLock className="signup-input-icon" />
                <input
                  type={showConfirmPassword ? "text" : "password"}
                  name="confirmPassword"
                  placeholder="Confirm password"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  className="signup-input-field"
                />
                <button
                  type="button"
                  className="signup-password-toggle"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                >
                  {showConfirmPassword ? <FaEyeSlash /> : <FaEye />}
                </button>
                {errors.confirmPassword && <span className="signup-error-message">{errors.confirmPassword}</span>}
              </div>

              <button 
                type="submit" 
                className="signup-submit-button"
                disabled={isLoading}
              >
                {isLoading ? (
                  <>
                    <span className="signup-spinner"></span>
                    Creating Account...
                  </>
                ) : 'Sign Up'}
              </button>

              <p className="signup-login-link">
                Already have an account? <Link to="/login" className="signup-login-link-text">Login here</Link>
              </p>
            </form>
          </>
        )}
      </div>
    </div>
  );
};

export default Signup;