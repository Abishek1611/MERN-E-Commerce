import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { orderApi } from '../api';
import { useCart } from '../context/CartContext';
import { formatINR } from '../components/ProductCard';

const Checkout = () => {
  const { cartItems, totals, clearCart } = useCart();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    fullName: '',
    phone: '',
    street: '',
    city: '',
    state: '',
    postalCode: '',
    country: 'India',
    paymentMethod: 'COD',
  });

  if (cartItems.length === 0) {
    navigate('/cart');
    return null;
  }

  const onChange = (e) =>
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const onSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const { data } = await orderApi.create({
        orderItems: cartItems.map((i) => ({
          product: i.product,
          quantity: i.quantity,
        })),
        shippingAddress: {
          fullName: form.fullName,
          phone: form.phone,
          street: form.street,
          city: form.city,
          state: form.state,
          postalCode: form.postalCode,
          country: form.country,
        },
        paymentMethod: form.paymentMethod,
      });
      clearCart();
      toast.success('Order placed successfully!');
      navigate(`/orders/${data.data._id}`);
    } catch (err) {
      toast.error(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container section">
      <h1>Checkout</h1>
      <div className="checkout-layout">
        <form className="card-form" onSubmit={onSubmit}>
          <h2>Shipping address</h2>
          <div className="form-grid">
            {[
              ['fullName', 'Full name'],
              ['phone', 'Phone'],
              ['street', 'Street address'],
              ['city', 'City'],
              ['state', 'State'],
              ['postalCode', 'Postal code'],
            ].map(([name, label]) => (
              <label key={name}>
                {label}
                <input
                  name={name}
                  required
                  value={form[name]}
                  onChange={onChange}
                />
              </label>
            ))}
          </div>
          <label>
            Payment method
            <select
              name="paymentMethod"
              value={form.paymentMethod}
              onChange={onChange}
            >
              <option value="COD">Cash on Delivery</option>
              <option value="UPI">UPI</option>
              <option value="Card">Card</option>
            </select>
          </label>
          <button className="btn btn-primary" disabled={loading} type="submit">
            {loading ? 'Placing order...' : `Place order · ${formatINR(totals.totalPrice)}`}
          </button>
        </form>
        <aside className="cart-summary">
          <h2>Your items</h2>
          {cartItems.map((i) => (
            <div key={i.product} className="summary-row">
              <span>
                {i.name} × {i.quantity}
              </span>
              <span>{formatINR(i.price * i.quantity)}</span>
            </div>
          ))}
          <div className="summary-row total">
            <span>Total</span>
            <span>{formatINR(totals.totalPrice)}</span>
          </div>
        </aside>
      </div>
    </div>
  );
};

export default Checkout;
