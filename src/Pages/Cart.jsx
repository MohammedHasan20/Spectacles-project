import React, { useState } from 'react';
import { useCart } from './CartContext';
import Modal from 'react-bootstrap/Modal';
import Button from 'react-bootstrap/Button';
import Form from 'react-bootstrap/Form';

const Cart = () => {
  const { cart, increaseQuantity, decreaseQuantity, removeCartItem, clearCart } = useCart();
  const [showCheckoutModal, setShowCheckoutModal] = useState(false);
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

  const getTotalPrice = () => {
    return cart.reduce((total, item) => total + item.price * item.quantity, 0);
  };

  const handleCheckout = () => {
    setShowCheckoutModal(true);
  };

  const handleAddressChange = (e) => {
    const { name, value } = e.target;
    setAddress(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmitOrder = (e) => {
    e.preventDefault();
    console.log('Order submitted:', { 
      items: cart,
      address,
      paymentMethod,
      total: getTotalPrice()
    });
    
    // Clear cart after successful order
    clearCart();
    setShowCheckoutModal(false);
    alert('Your order has been placed successfully!');
  };

  if (cart.length === 0) {
    return <div className="text-center py-5">Your cart is empty.</div>;
  }

  return (
    <div className="container mt-5">
      <h2 className="mb-4">Shopping Cart</h2>
      <div className="list-group">
        {cart.map((item) => (
          <div key={item.id} className="list-group-item d-flex justify-content-between align-items-center">
            <div className="d-flex align-items-center">
              <img 
                src={item.image} 
                alt={item.name} 
                width="80" 
                className="me-3 rounded"
                onError={(e) => {
                  e.target.src = '/images/placeholder.jpg';
                  e.target.alt = 'Product image not available';
                }}
              />
              <div>
                <h5 className="mb-1">{item.name}</h5>
                <p className="mb-1">Price: ₹{item.price.toLocaleString()}</p>
                <div className="d-flex align-items-center gap-2">
                  <button 
                    onClick={() => decreaseQuantity(item.id)} 
                    className="btn btn-sm btn-outline-secondary"
                    disabled={item.quantity <= 1}
                  >
                    −
                  </button>
                  <span>{item.quantity}</span>
                  <button 
                    onClick={() => increaseQuantity(item.id)} 
                    className="btn btn-sm btn-outline-secondary"
                  >
                    +
                  </button>
                </div>
              </div>
            </div>
            <div>
              <strong>₹{(item.price * item.quantity).toLocaleString()}</strong>
              <button 
                onClick={() => removeCartItem(item.id)} 
                className="btn btn-sm btn-danger ms-3"
              >
                Remove
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-4 text-end">
        <h4>Total: ₹{getTotalPrice().toLocaleString()}</h4>
        <button 
          className="btn btn-success mt-2"
          onClick={handleCheckout}
        >
          Proceed to Checkout
        </button>
      </div>

      {/* Checkout Modal */}
      <Modal show={showCheckoutModal} onHide={() => setShowCheckoutModal(false)} size="lg">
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
                  onChange={handleAddressChange} 
                  required 
                />
              </Form.Group>
              <Form.Group className="mb-3 col-md-6">
                <Form.Label>Mobile</Form.Label>
                <Form.Control 
                  type="tel" 
                  name="mobile" 
                  value={address.mobile} 
                  onChange={handleAddressChange} 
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
                  onChange={handleAddressChange} 
                  required 
                />
              </Form.Group>
              <Form.Group className="mb-3 col-md-6">
                <Form.Label>City</Form.Label>
                <Form.Control 
                  type="text" 
                  name="city" 
                  value={address.city} 
                  onChange={handleAddressChange} 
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
                onChange={handleAddressChange} 
                required 
              />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Address Line 2</Form.Label>
              <Form.Control 
                type="text" 
                name="addressLine2" 
                value={address.addressLine2} 
                onChange={handleAddressChange} 
              />
            </Form.Group>
            <div className="row">
              <Form.Group className="mb-3 col-md-6">
                <Form.Label>State</Form.Label>
                <Form.Control 
                  type="text" 
                  name="state" 
                  value={address.state} 
                  onChange={handleAddressChange} 
                  required 
                />
              </Form.Group>
              <Form.Group className="mb-3 col-md-6">
                <Form.Label>Landmark</Form.Label>
                <Form.Control 
                  type="text" 
                  name="landmark" 
                  value={address.landmark} 
                  onChange={handleAddressChange} 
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
              <span className="h5 text-success">₹{getTotalPrice().toLocaleString()}</span>
            </div>
          </Modal.Body>
          <Modal.Footer>
            <Button variant="secondary" onClick={() => setShowCheckoutModal(false)}>
              Cancel
            </Button>
            <Button variant="success" type="submit">
              Place Order
            </Button>
          </Modal.Footer>
        </Form>
      </Modal>
    </div>
  );
};

export default Cart;