import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import { authApi } from '../api';
import ProductCard from '../components/ProductCard';
import Loader from '../components/Loader';

const Wishlist = () => {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    authApi
      .getProfile()
      .then((res) => setItems(res.data.data.wishlist || []))
      .catch((err) => toast.error(err.message))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <Loader full />;

  return (
    <div className="container section">
      <h1>Wishlist</h1>
      {items.length === 0 ? (
        <p className="empty-state">Your wishlist is empty.</p>
      ) : (
        <div className="product-grid">
          {items.map((p) => (
            <ProductCard key={p._id} product={p} />
          ))}
        </div>
      )}
    </div>
  );
};

export default Wishlist;
