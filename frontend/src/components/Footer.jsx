import { Link } from 'react-router-dom';
import { FiGithub, FiLinkedin } from 'react-icons/fi';

const Footer = () => (
  <footer className="footer">
    <div className="container footer-grid">
      <div>
        <div className="brand footer-brand">
          <span className="brand-mark">S</span>
          <span className="brand-text">ShopNest</span>
        </div>
        <p className="muted">
          Full-stack MERN e-commerce platform with secure auth, cart checkout,
          and admin operations.
        </p>
      </div>
      <div>
        <h4>Shop</h4>
        <Link to="/products">All products</Link>
        <Link to="/products?category=Electronics">Electronics</Link>
        <Link to="/products?category=Fashion">Fashion</Link>
      </div>
      <div>
        <h4>Account</h4>
        <Link to="/orders">My orders</Link>
        <Link to="/wishlist">Wishlist</Link>
        <Link to="/profile">Profile</Link>
      </div>
      <div>
        <h4>Connect</h4>
        <a href="https://github.com" target="_blank" rel="noreferrer">
          <FiGithub /> GitHub
        </a>
        <a href="https://linkedin.com" target="_blank" rel="noreferrer">
          <FiLinkedin /> LinkedIn
        </a>
      </div>
    </div>
    <div className="container footer-bottom">
      <p>© {new Date().getFullYear()} ShopNest. Built with MERN stack.</p>
    </div>
  </footer>
);

export default Footer;
