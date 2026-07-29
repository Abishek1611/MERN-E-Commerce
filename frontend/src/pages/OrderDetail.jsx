import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import toast from 'react-hot-toast';
import { orderApi } from '../api';
import Loader from '../components/Loader';
import { formatINR } from '../components/ProductCard';

const OrderDetail = () => {
  const { id } = useParams();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    orderApi
      .getById(id)
      .then((res) => setOrder(res.data.data))
      .catch((err) => toast.error(err.message))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <Loader full />;
  if (!order) return <p className="container empty-state">Order not found</p>;

  return (
    <div className="container section">
      <h1>Order #{order._id.slice(-8)}</h1>
      <p>
        Status:{' '}
        <span className={`status status-${order.status.toLowerCase()}`}>
          {order.status}
        </span>
      </p>
      <div className="checkout-layout">
        <div className="card-form">
          <h2>Items</h2>
          {order.orderItems.map((item) => (
            <div key={item._id} className="summary-row">
              <span>
                {item.name} × {item.quantity}
              </span>
              <span>{formatINR(item.price * item.quantity)}</span>
            </div>
          ))}
          <div className="summary-row total">
            <span>Total</span>
            <span>{formatINR(order.totalPrice)}</span>
          </div>
        </div>
        <div className="card-form">
          <h2>Shipping</h2>
          <p>{order.shippingAddress.fullName}</p>
          <p>{order.shippingAddress.phone}</p>
          <p>
            {order.shippingAddress.street}, {order.shippingAddress.city},{' '}
            {order.shippingAddress.state} {order.shippingAddress.postalCode}
          </p>
          <p>Payment: {order.paymentMethod}</p>
          <p>Paid: {order.isPaid ? 'Yes' : 'No'}</p>
        </div>
      </div>
    </div>
  );
};

export default OrderDetail;
