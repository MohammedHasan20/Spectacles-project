import { Link, useNavigate } from 'react-router-dom';
import { FaPhone, FaShoppingBag, FaUserPlus, FaSearch } from "react-icons/fa";
import "../Components/Navigation.css";
import Logo from '../assets/logo.png';
import { useState } from 'react';

const Navigation = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/eyeglasses?search=${encodeURIComponent(searchQuery)}`);
    }
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-light bg-light px-3">
      <div className="container-fluid">
        <Link to="/" className="navbar-brand d-flex align-items-center gap-2">
          <img src={Logo} alt="logo" className="logo-img" style={{height:"50px", width:'50px'}} />
          <span className="h5 mb-0" style={{color:'rgb(255, 135, 116)'}}>BUDDI</span>
        </Link>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarContent"
          aria-controls="navbarContent"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbarContent">
          <div className="d-lg-flex justify-content-between align-items-center w-100">
            <div className="d-none d-lg-flex align-items-center me-4">
              <FaPhone />
              <strong className="ms-2">9080119234</strong>
            </div>

            <form onSubmit={handleSearch} className="mx-lg-4 my-2 my-lg-0 flex-grow-1 position-relative">
              <input
                type="text"
                className="form-control ps-5"
                placeholder="What are you looking for?"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
              <FaSearch className="position-absolute top-50 start-0 translate-middle-y ms-3" />
            </form>

            <div className="d-flex align-items-center gap-3 mt-2 mt-lg-0">
              <Link to="/login" className="nav-link d-flex align-items-center gap-1">
                <FaUserPlus size={20} />
                <span>Login & SignUP</span>
              </Link>
              <Link to="/cart" className="nav-link d-flex align-items-center gap-1">
                <FaShoppingBag size={18} />
                <span>Cart</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navigation;