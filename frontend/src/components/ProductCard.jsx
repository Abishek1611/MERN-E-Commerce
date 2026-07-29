import { Link } from 'react-router-dom';
import { FiShoppingCart, FiStar } from 'react-icons/fi';
import { useCart } from '../context/CartContext';

const formatINR = (n) =>
  new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(n);

const ProductCard = ({ product }) => {
  const { addToCart } = useCart();
  const discount =
    product.compareAtPrice && product.compareAtPrice > product.price
      ? Math.round(
          ((product.compareAtPrice - product.price) / product.compareAtPrice) *
            100
        )
      : 0;

  return (
    <article className="product-card">
      <Link to={`/products/${product._id}`} className="product-media">
        <img
          src={product.images?.[0] || 'https://via.placeholder.com/400'}
          alt={product.name}
          loading="lazy"
        />
        {discount > 0 && <span className="badge-sale">-{discount}%</span>}
        {product.featured && <span className="badge-featured">Featured</span>}
      </Link>
      <div className="product-body">
        <p className="product-cat">{product.category}</p>
        <Link to={`/products/${product._id}`}>
          <h3>{product.name}</h3>
        </Link>
        <div className="product-meta">
          <span className="rating">
            <FiStar /> {product.rating?.toFixed(1) || '0.0'}
          </span>
          <span className="muted">{product.brand}</span>
        </div>
        <div className="product-footer">
          <div className="price-row">
            <strong>{formatINR(product.price)}</strong>
            {product.compareAtPrice > product.price && (
              <s>{formatINR(product.compareAtPrice)}</s>
            )}
          </div>
          <button
            className="btn btn-icon"
            disabled={product.stock < 1}
            onClick={() => addToCart(product)}
            aria-label="Add to cart"
          >
            <FiShoppingCart />
          </button>
        </div>
      </div>
    </article>
  );
};

export default ProductCard;
export { formatINR };
