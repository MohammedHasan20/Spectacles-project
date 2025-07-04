import React, { useEffect, useState } from 'react';
import './Sunglasses.css';
import { Link } from 'react-router-dom';

const Sunglasses = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [filters, setFilters] = useState({
    frameType: [],
    frameShape: [],
    priceRange: [0, 10000],
    brands: []
  });
  const [currentPage, setCurrentPage] = useState(1);
  const productsPerPage = 12;

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await fetch('/Product1.json');
        const data = await response.json();

        if (!Array.isArray(data)) {
          throw new Error('Expected an array of products');
        };

        setProducts(data);
        setLoading(false);
      } catch (err) {
        setError(err.message || 'Failed to load products');
        setLoading(false);
        setProducts([]);
      }
    };
    fetchProducts();
  }, []);

  const frameTypes = [...new Set(products.map(p => p?.frameType).filter(Boolean))];
  const frameShapes = [...new Set(products.map(p => p?.frameShape).filter(Boolean))];
  const brands = [...new Set(products.map(p => p?.brand).filter(Boolean))];

  const handleFilterChange = (filterType, value) => {
    setFilters(prev => {
      const current = [...prev[filterType]];
      const index = current.indexOf(value);
      if (index === -1) current.push(value);
      else current.splice(index, 1);
      return { ...prev, [filterType]: current };
    });
    setCurrentPage(1);
  };

  const handlePriceChange = (min, max) => {
    setFilters(prev => ({ ...prev, priceRange: [min, max] }));
    setCurrentPage(1);
  };

  const filteredProducts = products.filter(product => {
    if (filters.frameType.length > 0 && !filters.frameType.includes(product.frameType)) return false;
    if (filters.frameShape.length > 0 && !filters.frameShape.includes(product.frameShape)) return false;
    if (product.price < filters.priceRange[0] || product.price > filters.priceRange[1]) return false;
    if (filters.brands.length > 0 && !filters.brands.includes(product.brand)) return false;
    return true;
  });

  const indexOfLastProduct = currentPage * productsPerPage;
  const indexOfFirstProduct = indexOfLastProduct - productsPerPage;
  const currentProducts = filteredProducts.slice(indexOfFirstProduct, indexOfLastProduct);
  const totalPages = Math.ceil(filteredProducts.length / productsPerPage);

  const paginate = (pageNumber) => setCurrentPage(pageNumber);

  if (loading) return <div className='loading'>Loading products...</div>;
  if (error) return <div className='error'>Error: {error}</div>;
  if (!products.length) return <div className='error'>No products found</div>;

  return (
    <div className="sunglasses-container">
      <div className="sidebar">
        <div className="filter-section">
          <h3>FRAME TYPE</h3>
          {frameTypes.map(type => (
            <div key={type} className="filter-option">
              <input
                type="checkbox"
                id={`frameType-${type}`}
                checked={filters.frameType.includes(type)}
                onChange={() => handleFilterChange('frameType', type)}
              />
              <label htmlFor={`frameType-${type}`}>{type}</label>
            </div>
          ))}
        </div>

        <div className="filter-section">
          <h3>FRAME SHAPE</h3>
          {frameShapes.map(shape => (
            <div key={shape} className="filter-option">
              <input
                type="checkbox"
                id={`frameShape-${shape}`}
                checked={filters.frameShape.includes(shape)}
                onChange={() => handleFilterChange('frameShape', shape)}
              />
              <label htmlFor={`frameShape-${shape}`}>{shape}</label>
            </div>
          ))}
        </div>

        <div className="filter-section">
          <h3>PRICE RANGE</h3>
          <div className="price-range-container">
            <div className="price-inputs">
              <span>₹{filters.priceRange[0]}</span>
              <span>to</span>
              <span>₹{filters.priceRange[1]}</span>
            </div>
            <input
              type="range"
              min={0}
              max={10000}
              step={500}
              value={filters.priceRange[0]}
              onChange={(e) => handlePriceChange(Number(e.target.value), filters.priceRange[1])}
              className="price-slider"
            />
            <input
              type="range"
              min={0}
              max={10000}
              step={500}
              value={filters.priceRange[1]}
              onChange={(e) => handlePriceChange(filters.priceRange[0], Number(e.target.value))}
              className="price-slider"
            />
          </div>
        </div>

        <div className="filter-section">
          <h3>BRANDS</h3>
          {brands.map(brand => (
            <div key={brand} className="filter-option">
              <input
                type="checkbox"
                id={`brand-${brand}`}
                checked={filters.brands.includes(brand)}
                onChange={() => handleFilterChange('brands', brand)}
              />
              <label htmlFor={`brand-${brand}`}>{brand}</label>
            </div>
          ))}
        </div>
      </div>

      <div className="main-content">
        <h2>SUNGLASSES</h2>
        <div className="results-count">Showing {filteredProducts.length} of {products.length} Results</div>

        <div className="products-grid">
          {currentProducts.map(product => {
            const discount = product.discount || 
              (product.originalPrice 
                ? Math.round((1 - product.price / product.originalPrice) * 100)
                : 0);

            return (
              <div key={product.id} className="product-card">
                <div className="product-image-container">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="product-image"
                    onError={(e) => { e.target.src = '/images/placeholder.jpg'; }}
                  />
                  <div className="product-overlay">
                    <Link to={`/product1/${product.id}`} key={product.id}>
                      <button className="quick-view-btn">QUICK VIEW</button>
                    </Link>
                  </div>
                </div>
                <h3 className="product-name">{product.name}</h3>
                <p className="product-description">{product.description}</p>
                <div className="product-pricing">
                  <span className="current-price">₹{product.price}</span>
                  {product.originalPrice && (
                    <>
                      <span className="original-price">₹{product.originalPrice}</span>
                      <span className="discount">({discount}% OFF)</span>
                    </>
                  )}
                </div>
                <div className="product-rating">
                  <span className="stars">{'★'.repeat(Math.floor(product.rating))}{'☆'.repeat(5 - Math.floor(product.rating))}</span>
                  <span className="review-count">({product.reviewCount} reviews)</span>
                </div>
              </div>
            );
          })}
        </div>

        {filteredProducts.length > productsPerPage && (
          <div className="pagination">
            <button
              onClick={() => paginate(currentPage - 1)}
              disabled={currentPage === 1}
              className="page-button"
            >
              &laquo; Prev
            </button>

            {Array.from({ length: totalPages }, (_, i) => i + 1).map(number => (
              <button
                key={number}
                onClick={() => paginate(number)}
                className={`page-button ${currentPage === number ? 'active' : ''}`}
              >
                {number}
              </button>
            ))}

            <button
              onClick={() => paginate(currentPage + 1)}
              disabled={currentPage === totalPages}
              className="page-button"
            >
              Next &raquo;
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Sunglasses;