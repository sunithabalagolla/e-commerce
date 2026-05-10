import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../utils/api';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import ProductCard from '../components/ProductCard';
import LoadingSpinner from '../components/LoadingSpinner';

const SLUG_TO_CATEGORY = {
  'popular':           null,
  '3d-prints':         '3D Prints',
  'keychains':         'Keychains',
  'figurines':         'Figurines',
  'home-decor':        'Home Decor',
  'electronics':       'Electronics',
  'fashion':           'Fashion',
  'beauty-and-health': 'Beauty & Health',
  'sports':            'Sports',
  'toys-and-kids':     'Toys & Kids',
  'bags':              'Bags',
};

const PRICE_RANGES = [
  { label: 'Any Price', min: 0, max: Infinity },
  { label: 'Under ₹199', min: 0, max: 199 },
  { label: '₹200 – ₹499', min: 200, max: 499 },
  { label: '₹500 – ₹999', min: 500, max: 999 },
  { label: '₹1000 – ₹2999', min: 1000, max: 2999 },
  { label: '₹3000+', min: 3000, max: Infinity },
];

const SORT_OPTIONS = [
  { label: 'Relevance',        value: 'relevance' },
  { label: 'Price: Low → High',value: 'price_asc' },
  { label: 'Price: High → Low',value: 'price_desc' },
  { label: 'Newest First',     value: 'newest' },
];

export function slugify(cat) {
  return cat
    .toLowerCase()
    .replace(/&/g, 'and')
    .replace(/\s+/g, '-')
    .replace(/[^a-z0-9-]/g, '');
}

export default function CategoryPage() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const category = SLUG_TO_CATEGORY[slug];

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [sortBy, setSortBy] = useState('relevance');
  const [priceRange, setPriceRange] = useState(0);

  useEffect(() => {
    setLoading(true);
    api.get('/api/products')
      .then((res) => setProducts(res.data))
      .finally(() => setLoading(false));
  }, []);

  const { min, max } = PRICE_RANGES[priceRange];

  const filtered = products
    .filter((p) => {
      const matchCat = category === null || p.category === category;
      const matchPrice = p.price >= min && p.price <= max;
      return matchCat && matchPrice;
    })
    .sort((a, b) => {
      if (sortBy === 'price_asc')  return a.price - b.price;
      if (sortBy === 'price_desc') return b.price - a.price;
      if (sortBy === 'newest')     return new Date(b.created_at || 0) - new Date(a.created_at || 0);
      return 0;
    });

  const displayName = category || 'Popular';

  return (
    <div className="min-h-screen flex flex-col" style={{ background: 'var(--bg-primary)' }}>
      <Navbar activeCategory={displayName} />

      <main className="flex-1 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-10">
        {/* Header */}
        <div className="flex items-center justify-between mb-8 flex-wrap gap-3">
          <div>
            <h1 className="text-2xl font-bold" style={{ fontFamily: 'Sora, sans-serif', color: 'var(--text-primary)' }}>
              {displayName}
            </h1>
            {!loading && (
              <p className="text-sm mt-1" style={{ color: 'var(--text-secondary)' }}>
                {filtered.length} product{filtered.length !== 1 ? 's' : ''}
              </p>
            )}
          </div>

          {/* Controls */}
          <div className="flex items-center gap-3 flex-wrap">
            {/* Price filter */}
            <select
              value={priceRange}
              onChange={(e) => setPriceRange(Number(e.target.value))}
              className="text-xs px-3 py-2 rounded-lg outline-none"
              style={{ background: 'var(--bg-card)', color: 'var(--text-primary)', border: '1px solid rgba(0,128,128,0.25)' }}
            >
              {PRICE_RANGES.map(({ label }, i) => (
                <option key={label} value={i}>{label}</option>
              ))}
            </select>

            {/* Sort */}
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="text-xs px-3 py-2 rounded-lg outline-none"
              style={{ background: 'var(--bg-card)', color: 'var(--text-primary)', border: '1px solid rgba(0,128,128,0.25)' }}
            >
              {SORT_OPTIONS.map(({ label, value }) => (
                <option key={value} value={value}>{label}</option>
              ))}
            </select>
          </div>
        </div>

        {/* Grid */}
        {loading ? (
          <LoadingSpinner />
        ) : filtered.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-32 gap-3">
            <p className="text-lg font-semibold" style={{ color: 'var(--text-primary)' }}>No products found</p>
            <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>Try a different filter or browse another category.</p>
            <button
              onClick={() => navigate('/')}
              className="mt-2 px-6 py-2 rounded-xl text-white text-sm font-semibold btn-gradient"
            >
              Back to Home
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
            {filtered.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}
