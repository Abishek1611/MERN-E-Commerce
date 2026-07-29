import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import toast from 'react-hot-toast';
import { FiHeart, FiStar } from 'react-icons/fi';
import { productApi, authApi } from '../api';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import Loader from '../components/Loader';
import { formatINR } from '../components/ProductCard';

const ProductDetail = () => {
  const { id } = useParams();
  const { addToCart } = useCart();
  const { isAuthenticated } = useAuth();
  const [product, setProduct] = useState(null);
  const [qty, setQty] = useState(1);
  const [loading, setLoading] = useState(true);
  const [review, setReview] = useState({ rating: 5, comment: '' });

  const load = () => {
    setLoading(true);
    productApi
      .getById(id)
      .then((res) => setProduct(res.data.data))
      .catch((err) => toast.error(err.message))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  const submitReview = async (e) => {
    e.preventDefault();
    if (!isAuthenticated) return toast.error('Please login to review');
    try {
      await productApi.review(id, review);
      toast.success('Review submitted');
      setReview({ rating: 5, comment: '' });
      load();
    } catch (err) {
      toast.error(err.message);
    }
  };

  const toggleWish = async () => {
    if (!isAuthenticated) return toast.error('Please login');
    try {
      const { data } = await authApi.toggleWishlist(id);
      toast.success(data.message);
    } catch (err) {
      toast.error(err.message);
    }
  };

  if (loading) return <Loader full />;
  if (!product) return <p className="container empty-state">Product not found</p>;

  return (
    <div className="container section">
      <div className="detail-grid">
        <div className="detail-media">
          <img src={product.images?.[0]} alt={product.name} />
        </div>
        <div className="detail-info">
          <p className="product-cat">{product.category}</p>
          <h1>{product.name}</h1>
          <div className="product-meta">
            <span className="rating">
              <FiStar /> {product.rating?.toFixed(1)} ({product.numReviews} reviews)
            </span>
            <span className="muted">{product.brand}</span>
          </div>
          <div className="price-row lg">
            <strong>{formatINR(product.price)}</strong>
            {product.compareAtPrice > product.price && (
              <s>{formatINR(product.compareAtPrice)}</s>
            )}
          </div>
          <p className="detail-desc">{product.description}</p>
          <p className={product.stock > 0 ? 'in-stock' : 'out-stock'}>
            {product.stock > 0 ? `In stock (${product.stock})` : 'Out of stock'}
          </p>
          <div className="detail-actions">
            <input
              type="number"
              min={1}
              max={product.stock}
              value={qty}
              onChange={(e) => setQty(Number(e.target.value))}
              className="qty-input"
            />
            <button
              className="btn btn-primary"
              disabled={product.stock < 1}
              onClick={() => addToCart(product, qty)}
            >
              Add to cart
            </button>
            <button className="btn btn-outline" onClick={toggleWish}>
              <FiHeart /> Wishlist
            </button>
          </div>
        </div>
      </div>

      <section className="reviews section">
        <h2>Reviews</h2>
        <form className="review-form card-form" onSubmit={submitReview}>
          <label>
            Rating
            <select
              value={review.rating}
              onChange={(e) =>
                setReview((r) => ({ ...r, rating: Number(e.target.value) }))
              }
            >
              {[5, 4, 3, 2, 1].map((n) => (
                <option key={n} value={n}>
                  {n} stars
                </option>
              ))}
            </select>
          </label>
          <label>
            Comment
            <textarea
              required
              rows={3}
              value={review.comment}
              onChange={(e) =>
                setReview((r) => ({ ...r, comment: e.target.value }))
              }
              placeholder="Share your experience..."
            />
          </label>
          <button className="btn btn-primary" type="submit">
            Submit review
          </button>
        </form>
        <div className="review-list">
          {product.reviews?.length === 0 && (
            <p className="muted">No reviews yet.</p>
          )}
          {product.reviews?.map((r) => (
            <div key={r._id} className="review-item">
              <strong>{r.name}</strong>
              <span className="rating">
                <FiStar /> {r.rating}
              </span>
              <p>{r.comment}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default ProductDetail;
