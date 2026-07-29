import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { formatINR } from '../components/ProductCard';
import { FiTrash2 } from 'react-icons/fi';

const Cart = () => {
  const { cartItems, removeFromCart, updateQty, totals } = useCart();
  const navigate = useNavigate();

  if (cartItems.length === 0) {
    return (
      <div className="container section empty-state">
        <h1>Your cart is empty</h1>
        <Link to="/products" className="btn btn-primary">
          Continue shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="container section">
      <h1>Shopping cart</h1>
      <div className="cart-layout">
        <div className="cart-items">
          {cartItems.map((item) => (
            <div key={item.product} className="cart-row">
              <img src={item.image} alt={item.name} />
              <div className="cart-info">
                <h3>{item.name}</h3>
                <p>{formatINR(item.price)}</p>
                <div className="cart-controls">
                  <input
                    type="number"
                    min={1}
                    max={item.stock}
                    value={item.quantity}
                    onChange={(e) =>
                      updateQty(item.product, Number(e.target.value))
                    }
                  />
                  <button
                    className="btn btn-ghost"
                    onClick={() => removeFromCart(item.product)}
                  >
                    <FiTrash2 /> Remove
                  </button>
                </div>
              </div>
              <strong>{formatINR(item.price * item.quantity)}</strong>
            </div>
          ))}
        </div>
        <aside className="cart-summary">
          <h2>Order summary</h2>
          <div className="summary-row">
            <span>Subtotal</span>
            <span>{formatINR(totals.itemsPrice)}</span>
          </div>
          <div className="summary-row">
            <span>Shipping</span>
            <span>
              {totals.shippingPrice === 0
                ? 'Free'
                : formatINR(totals.shippingPrice)}
            </span>
          </div>
          <div className="summary-row">
            <span>Tax (5%)</span>
            <span>{formatINR(totals.taxPrice)}</span>
          </div>
          <div className="summary-row total">
            <span>Total</span>
            <span>{formatINR(totals.totalPrice)}</span>
          </div>
          <button
            className="btn btn-primary btn-block"
            onClick={() => navigate('/checkout')}
          >
            Proceed to checkout
          </button>
        </aside>
      </div>
    </div>
  );
};

export default Cart;
