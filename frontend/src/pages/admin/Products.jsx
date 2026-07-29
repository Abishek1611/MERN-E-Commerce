import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import { productApi } from '../../api';
import Loader from '../../components/Loader';
import { formatINR } from '../../components/ProductCard';

const emptyForm = {
  name: '',
  description: '',
  price: '',
  compareAtPrice: '',
  category: 'Electronics',
  brand: '',
  stock: '',
  images: '',
  featured: false,
};

const AdminProducts = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [saving, setSaving] = useState(false);

  const load = () => {
    setLoading(true);
    productApi
      .adminAll()
      .then((res) => setProducts(res.data.data))
      .catch((err) => toast.error(err.message))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    load();
  }, []);

  const onChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm((f) => ({ ...f, [name]: type === 'checkbox' ? checked : value }));
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    const payload = {
      ...form,
      price: Number(form.price),
      compareAtPrice: form.compareAtPrice ? Number(form.compareAtPrice) : undefined,
      stock: Number(form.stock),
      images: form.images
        ? form.images.split(',').map((s) => s.trim()).filter(Boolean)
        : [],
    };
    try {
      if (editingId) {
        await productApi.update(editingId, payload);
        toast.success('Product updated');
      } else {
        await productApi.create(payload);
        toast.success('Product created');
      }
      setForm(emptyForm);
      setEditingId(null);
      load();
    } catch (err) {
      toast.error(err.message);
    } finally {
      setSaving(false);
    }
  };

  const onEdit = (p) => {
    setEditingId(p._id);
    setForm({
      name: p.name,
      description: p.description,
      price: p.price,
      compareAtPrice: p.compareAtPrice || '',
      category: p.category,
      brand: p.brand,
      stock: p.stock,
      images: (p.images || []).join(', '),
      featured: p.featured,
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const onDelete = async (id) => {
    if (!confirm('Delete this product?')) return;
    try {
      await productApi.remove(id);
      toast.success('Product deleted');
      load();
    } catch (err) {
      toast.error(err.message);
    }
  };

  return (
    <div className="container section">
      <div className="section-head">
        <h1>Manage products</h1>
        <Link to="/admin" className="btn btn-ghost">
          ← Dashboard
        </Link>
      </div>

      <form className="card-form" onSubmit={onSubmit}>
        <h2>{editingId ? 'Edit product' : 'Add product'}</h2>
        <div className="form-grid">
          <label>
            Name
            <input name="name" required value={form.name} onChange={onChange} />
          </label>
          <label>
            Brand
            <input name="brand" value={form.brand} onChange={onChange} />
          </label>
          <label>
            Price
            <input
              name="price"
              type="number"
              required
              value={form.price}
              onChange={onChange}
            />
          </label>
          <label>
            Compare at
            <input
              name="compareAtPrice"
              type="number"
              value={form.compareAtPrice}
              onChange={onChange}
            />
          </label>
          <label>
            Stock
            <input
              name="stock"
              type="number"
              required
              value={form.stock}
              onChange={onChange}
            />
          </label>
          <label>
            Category
            <select name="category" value={form.category} onChange={onChange}>
              {[
                'Electronics',
                'Fashion',
                'Home',
                'Sports',
                'Books',
                'Beauty',
                'Toys',
                'Other',
              ].map((c) => (
                <option key={c}>{c}</option>
              ))}
            </select>
          </label>
        </div>
        <label>
          Image URLs (comma separated)
          <input name="images" value={form.images} onChange={onChange} />
        </label>
        <label>
          Description
          <textarea
            name="description"
            required
            rows={3}
            value={form.description}
            onChange={onChange}
          />
        </label>
        <label className="checkbox">
          <input
            type="checkbox"
            name="featured"
            checked={form.featured}
            onChange={onChange}
          />
          Featured
        </label>
        <div className="btn-row">
          <button className="btn btn-primary" disabled={saving}>
            {saving ? 'Saving...' : editingId ? 'Update' : 'Create'}
          </button>
          {editingId && (
            <button
              type="button"
              className="btn btn-ghost"
              onClick={() => {
                setEditingId(null);
                setForm(emptyForm);
              }}
            >
              Cancel
            </button>
          )}
        </div>
      </form>

      {loading ? (
        <Loader />
      ) : (
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Name</th>
                <th>Price</th>
                <th>Stock</th>
                <th>Active</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {products.map((p) => (
                <tr key={p._id}>
                  <td>{p.name}</td>
                  <td>{formatINR(p.price)}</td>
                  <td>{p.stock}</td>
                  <td>{p.isActive ? 'Yes' : 'No'}</td>
                  <td className="btn-row">
                    <button className="btn btn-ghost" onClick={() => onEdit(p)}>
                      Edit
                    </button>
                    <button
                      className="btn btn-ghost"
                      onClick={() => onDelete(p._id)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default AdminProducts;
