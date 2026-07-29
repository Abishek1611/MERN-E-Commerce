import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { productApi } from '../api';
import ProductCard from '../components/ProductCard';
import Loader from '../components/Loader';
import { FiArrowRight, FiShield, FiTruck, FiRefreshCw } from 'react-icons/fi';

const Home = () => {
  const [featured, setFeatured] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    productApi
      .getAll({ featured: true, limit: 8 })
      .then((res) => setFeatured(res.data.data))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  return (
    <>
      <section className="hero">
        <div className="hero-bg" aria-hidden="true" />
        <div className="container hero-content">
          <p className="eyebrow">MERN E-Commerce</p>
          <h1 className="hero-title">ShopNest</h1>
          <p className="hero-sub">
            Curated products, secure checkout, and a complete shopping
            experience built with MongoDB, Express, React & Node.js.
          </p>
          <div className="hero-actions">
            <Link to="/products" className="btn btn-primary btn-lg">
              Browse collection <FiArrowRight />
            </Link>
            <Link to="/register" className="btn btn-outline btn-lg">
              Create account
            </Link>
          </div>
        </div>
      </section>

      <section className="container features">
        <div className="feature">
          <FiTruck />
          <div>
            <h3>Free shipping</h3>
            <p>On orders above ₹999</p>
          </div>
        </div>
        <div className="feature">
          <FiShield />
          <div>
            <h3>Secure payments</h3>
            <p>JWT-protected checkout</p>
          </div>
        </div>
        <div className="feature">
          <FiRefreshCw />
          <div>
            <h3>Easy returns</h3>
            <p>7-day return policy</p>
          </div>
        </div>
      </section>

      <section className="container section">
        <div className="section-head">
          <h2>Featured picks</h2>
          <Link to="/products" className="text-link">
            View all <FiArrowRight />
          </Link>
        </div>
        {loading ? (
          <Loader />
        ) : (
          <div className="product-grid">
            {featured.map((p) => (
              <ProductCard key={p._id} product={p} />
            ))}
          </div>
        )}
      </section>
    </>
  );
};

export default Home;
