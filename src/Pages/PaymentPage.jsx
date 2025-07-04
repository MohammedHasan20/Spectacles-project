import React from 'react';
import { Modal, Form, Button } from 'react-bootstrap'; // Make sure you import Bootstrap components

const PaymentPage = ({
  showPaymentModal,
  setShowPaymentModal,
  handleSubmitOrder,
  address,
  handleAddressChange,
  paymentMethod,
  setPaymentMethod,
  totalPrice // <-- this will be passed from parent
}) => {
  return (
    <div>
      <Modal show={showPaymentModal} onHide={() => setShowPaymentModal(false)} size="lg">
        <Modal.Header closeButton>
          <Modal.Title>Complete Your Order</Modal.Title>
        </Modal.Header>
        <Form onSubmit={handleSubmitOrder}>
          <Modal.Body>
            {/* Delivery address fields... (same as your code) */}

            <hr className="my-4" />

            <h5 className="mb-4">Payment Method</h5>
            <Form.Group className="mb-4">
              <div className="d-flex gap-3">
                <Form.Check
                  type="radio"
                  id="credit"
                  label="Credit Card"
                  name="paymentMethod"
                  checked={paymentMethod === 'credit'}
                  onChange={() => setPaymentMethod('credit')}
                />
                <Form.Check
                  type="radio"
                  id="debit"
                  label="Debit Card"
                  name="paymentMethod"
                  checked={paymentMethod === 'debit'}
                  onChange={() => setPaymentMethod('debit')}
                />
                <Form.Check
                  type="radio"
                  id="upi"
                  label="UPI"
                  name="paymentMethod"
                  checked={paymentMethod === 'upi'}
                  onChange={() => setPaymentMethod('upi')}
                />
                <Form.Check
                  type="radio"
                  id="cod"
                  label="Cash on Delivery"
                  name="paymentMethod"
                  checked={paymentMethod === 'cod'}
                  onChange={() => setPaymentMethod('cod')}
                />
              </div>
            </Form.Group>

            {/* ✅ Total Price Display */}
            <div className="d-flex justify-content-between align-items-center mt-4 p-3 bg-light rounded">
              <div className="fw-bold">Total Amount:</div>
              <div className="h4 text-success">₹{totalPrice.toLocaleString()}</div>
            </div>
          </Modal.Body>
          <Modal.Footer>
            <Button variant="secondary" onClick={() => setShowPaymentModal(false)}>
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

export default PaymentPage;
