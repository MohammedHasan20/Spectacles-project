import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { FaUser, FaLock, FaEye, FaEyeSlash } from 'react-icons/fa';
import './Login.css';

const Login = () => {
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });
  const [errors, setErrors] = useState({});
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [authError, setAuthError] = useState('');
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
    if (authError) setAuthError('');
  };

  const validateForm = () => {
    const newErrors = {};
    if (!formData.email) {
      newErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email';
    }
    if (!formData.password) {
      newErrors.password = 'Password is required';
    } else if (formData.password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    setIsLoading(true);
    setAuthError('');

    try {
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      if (formData.email === 'user@example.com' && formData.password === 'password123') {
        localStorage.setItem('isAuthenticated', 'true');
        navigate('/');
      } else {
        setAuthError('Invalid email or password');
      }
    } catch (error) {
      setAuthError('An error occurred. Please try again.');
      console.error('Login error:', error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="login-page-container">
      <div className="login-form-container">
        <div className="login-header-section">
          <h2 className="login-title">Login</h2>
          <p className="login-subtitle">Welcome back! Please enter your credentials</p>
        </div>

        {authError && <div className="login-error-message">{authError}</div>}

        <form onSubmit={handleSubmit} className="login-form">
          <div className={`login-input-group ${errors.email ? 'login-input-error' : ''}`}>
            <label htmlFor="email" className="login-input-label">Email</label>
            <div className="login-input-wrapper">
              <span className="login-input-icon">
                <FaUser />
              </span>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Enter your email"
                className="login-input-field"
              />
            </div>
            {errors.email && <span className="login-error-text">{errors.email}</span>}
          </div>

          <div className={`login-input-group ${errors.password ? 'login-input-error' : ''}`}>
            <label htmlFor="password" className="login-input-label">Password</label>
            <div className="login-input-wrapper">
              <span className="login-input-icon">
                <FaLock />
              </span>
              <input
                type={showPassword ? "text" : "password"}
                id="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                placeholder="Enter your password"
                className="login-input-field"
              />
              <button
                type="button"
                className="login-password-toggle"
                onClick={() => setShowPassword(!showPassword)}
                aria-label={showPassword ? "Hide password" : "Show password"}
              >
                {showPassword ? <FaEyeSlash /> : <FaEye />}
              </button>
            </div>
            {errors.password && <span className="login-error-text">{errors.password}</span>}
          </div>

          <div className="login-options">
            <div className="login-remember">
              <input type="checkbox" id="remember" className="login-remember-checkbox" />
              <label htmlFor="remember" className="login-remember-label">Remember me</label>
            </div>
            <Link to="/forgot-password" className="login-forgot-password">
              Forgot password?
            </Link>
          </div>

          <button type="submit" className="login-submit-button" disabled={isLoading}>
            {isLoading ? (
              <>
                <span className="login-spinner"></span>
                Logging in...
              </>
            ) : 'Login'}
          </button>

          <div className="login-footer">
            <p className="login-signup-text">
              Don't have an account? <Link to="/signup" className="login-signup-link">Sign up</Link>
            </p>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Login;