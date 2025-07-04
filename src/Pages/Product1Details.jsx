import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useCart } from './CartContext';
import Modal from 'react-bootstrap/Modal';
import Button from 'react-bootstrap/Button';
import Form from 'react-bootstrap/Form';

const Product1Details = () => {
  const { id } = useParams();
  const { addToCart } = useCart();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState('credit');

  const [address, setAddress] = useState({
    fullName: '',
    mobile: '',
    pincode: '',
    addressLine1: '',
    addressLine2: '',
    city: '',
    state: '',
    landmark: ''
  });

  const navigate = useNavigate();

  useEffect(() => {
    const fetchProduct = async () => {
      if (!id) {
        setError('No product ID provided');
        setLoading(false);
        return;
      }

      try {
        const response = await fetch('/Product1.json');
        if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);

        const data = await response.json();
        if (!Array.isArray(data)) throw new Error('Expected an array of products');

        const selected = data.find(p => p.id.toString() === id.toString());
        if (!selected) throw new Error(`Sunglasses with ID ${id} not found`);

        const getImagePath = (imgPath) => {
          if (!imgPath) return '/images/sunglasses-placeholder.jpg';
          if (imgPath.startsWith('http')) return imgPath;
          return imgPath.startsWith('/') ? imgPath : `/images/${imgPath}`;
        };

        setProduct({
          ...selected,
          image: getImagePath(selected.image)
        });
      } catch (err) {
        console.error('Error fetching sunglasses:', err);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  const handleAddToCart = () => {
    addToCart(product);
    navigate('/cart');
  };

  const handleBuyNow = () => {
    setShowPaymentModal(true);
  };

  const handleSubmitOrder = (e) => {
    e.preventDefault();
    console.log('Order submitted:', { product, address, paymentMethod });
    setShowPaymentModal(false);
    alert('Your sunglasses order has been placed successfully!');
  };

  if (loading) return <div className="text-center py-5">Loading sunglasses details...</div>;
  if (error) return <div className="alert alert-danger text-center">Error: {error}</div>;
  if (!product) return <div className="alert alert-warning text-center">Sunglasses not found</div>;

  const discount = product.discount ||
    (product.originalPrice
      ? Math.round((1 - product.price / product.originalPrice) * 100)
      : 0);

  return (
    <div className="container product-details-container mt-4">
      <div className="row align-items-start">
        <div className="col-md-6 text-center">
          <img
            src={product.image}
            alt={product.name}
            className="img-fluid rounded shadow-sm mb-3"
            onError={(e) => {
              e.target.src = '/images/sunglasses-placeholder.jpg';
              e.target.alt = 'Sunglasses image not available';
            }}
          />
        </div>

        <div className="col-md-6">
          <h2>{product.name}</h2>
          <p className="text-muted">Brand: {product.brand}</p>

          <div className="mb-3">
            <span className="text-success h4">₹{product.price.toLocaleString()}</span>
            {product.originalPrice && (
              <>
                <span className="text-muted text-decoration-line-through ms-2">
                  ₹{product.originalPrice.toLocaleString()}
                </span>
                <span className="badge bg-danger ms-2">{discount}% OFF</span>
              </>
            )}
          </div>

          <div className="mb-3">
            <strong>Rating:</strong>
            <span className="text-warning ms-2" style={{ fontSize: '1.2rem' }}>
              {'★'.repeat(Math.floor(product.rating))}
              {'☆'.repeat(5 - Math.floor(product.rating))}
            </span>
            <span className="text-muted ms-1">({product.reviewCount} reviews)</span>
          </div>

          {product.frameType && <p><strong>Frame Type:</strong> {product.frameType}</p>}
          {product.frameShape && <p><strong>Frame Shape:</strong> {product.frameShape}</p>}
          {product.lensType && <p><strong>Lens Type:</strong> {product.lensType}</p>}

          <p>{product.description}</p>

          <div className="d-flex gap-3 mt-4">
            <button className="btn btn-primary" onClick={handleAddToCart}>Add to Cart</button>
            <button className="btn btn-success" onClick={handleBuyNow}>Buy Now</button>
          </div>
        </div>
      </div>

      {/* Payment Modal */}
      <Modal show={showPaymentModal} onHide={() => setShowPaymentModal(false)} size="lg">
        <Modal.Header closeButton>
          <Modal.Title>Complete Your Order</Modal.Title>
        </Modal.Header>
        <Form onSubmit={handleSubmitOrder}>
          <Modal.Body>
            <h5>Delivery Address</h5>
            <div className="row">
              <Form.Group className="mb-3 col-md-6">
                <Form.Label>Full Name</Form.Label>
                <Form.Control 
                  type="text" 
                  name="fullName" 
                  value={address.fullName} 
                  onChange={(e) => setAddress({...address, fullName: e.target.value})} 
                  required 
                />
              </Form.Group>
              <Form.Group className="mb-3 col-md-6">
                <Form.Label>Mobile</Form.Label>
                <Form.Control 
                  type="tel" 
                  name="mobile" 
                  value={address.mobile} 
                  onChange={(e) => setAddress({...address, mobile: e.target.value})} 
                  required 
                />
              </Form.Group>
            </div>
            <div className="row">
              <Form.Group className="mb-3 col-md-6">
                <Form.Label>Pincode</Form.Label>
                <Form.Control 
                  type="text" 
                  name="pincode" 
                  value={address.pincode} 
                  onChange={(e) => setAddress({...address, pincode: e.target.value})} 
                  required 
                />
              </Form.Group>
              <Form.Group className="mb-3 col-md-6">
                <Form.Label>City</Form.Label>
                <Form.Control 
                  type="text" 
                  name="city" 
                  value={address.city} 
                  onChange={(e) => setAddress({...address, city: e.target.value})} 
                  required 
                />
              </Form.Group>
            </div>
            <Form.Group className="mb-3">
              <Form.Label>Address Line 1</Form.Label>
              <Form.Control 
                type="text" 
                name="addressLine1" 
                value={address.addressLine1} 
                onChange={(e) => setAddress({...address, addressLine1: e.target.value})} 
                required 
              />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Address Line 2</Form.Label>
              <Form.Control 
                type="text" 
                name="addressLine2" 
                value={address.addressLine2} 
                onChange={(e) => setAddress({...address, addressLine2: e.target.value})} 
              />
            </Form.Group>
            <div className="row">
              <Form.Group className="mb-3 col-md-6">
                <Form.Label>State</Form.Label>
                <Form.Control 
                  type="text" 
                  name="state" 
                  value={address.state} 
                  onChange={(e) => setAddress({...address, state: e.target.value})} 
                  required 
                />
              </Form.Group>
              <Form.Group className="mb-3 col-md-6">
                <Form.Label>Landmark</Form.Label>
                <Form.Control 
                  type="text" 
                  name="landmark" 
                  value={address.landmark} 
                  onChange={(e) => setAddress({...address, landmark: e.target.value})} 
                />
              </Form.Group>
            </div>

            <h5 className="mt-4">Payment Method</h5>
            <div className="d-flex gap-3">
              {['credit', 'debit', 'upi', 'cod'].map(method => (
                <Form.Check
                  key={method}
                  type="radio"
                  name="paymentMethod"
                  id={method}
                  label={method.toUpperCase()}
                  checked={paymentMethod === method}
                  onChange={() => setPaymentMethod(method)}
                />
              ))}
            </div>

            <div className="d-flex justify-content-between align-items-center mt-4 p-3 bg-light rounded">
              <strong>Total Amount:</strong>
              <span className="h5 text-success">₹{product.price.toLocaleString()}</span>
            </div>
          </Modal.Body>
          <Modal.Footer>
            <Button variant="secondary" onClick={() => setShowPaymentModal(false)}>Cancel</Button>
            <Button variant="success" type="submit">Place Order</Button>
          </Modal.Footer>
        </Form>
      </Modal>
    </div>
  );
};

export default Product1Details;