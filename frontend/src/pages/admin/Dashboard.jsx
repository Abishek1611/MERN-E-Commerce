import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import { orderApi } from '../../api';
import Loader from '../../components/Loader';
import { formatINR } from '../../components/ProductCard';
import { FiBox, FiShoppingBag, FiUsers, FiDollarSign } from 'react-icons/fi';

const AdminDashboard = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    orderApi
      .stats()
      .then((res) => setStats(res.data.data))
      .catch((err) => toast.error(err.message))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <Loader full />;

  const cards = [
    { label: 'Revenue', value: formatINR(stats.revenue), icon: FiDollarSign },
    { label: 'Orders', value: stats.ordersCount, icon: FiShoppingBag },
    { label: 'Products', value: stats.productsCount, icon: FiBox },
    { label: 'Customers', value: stats.usersCount, icon: FiUsers },
  ];

  return (
    <div className="container section">
      <div className="section-head">
        <h1>Admin dashboard</h1>
        <div className="admin-nav">
          <Link to="/admin/products" className="btn btn-outline">
            Products
          </Link>
          <Link to="/admin/orders" className="btn btn-outline">
            Orders
          </Link>
        </div>
      </div>
      <div className="stats-grid">
        {cards.map(({ label, value, icon: Icon }) => (
          <div key={label} className="stat-card">
            <Icon />
            <div>
              <p className="muted">{label}</p>
              <strong>{value}</strong>
            </div>
          </div>
        ))}
      </div>
      <h2>Recent orders</h2>
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Customer</th>
              <th>Total</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {stats.recentOrders.map((o) => (
              <tr key={o._id}>
                <td>#{o._id.slice(-8)}</td>
                <td>{o.user?.name}</td>
                <td>{formatINR(o.totalPrice)}</td>
                <td>{o.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AdminDashboard;
