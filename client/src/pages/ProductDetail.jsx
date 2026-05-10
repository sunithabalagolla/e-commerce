import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { ShoppingCart, ArrowLeft, Minus, Plus, Star, Truck, RefreshCw, ShieldCheck, Zap, Tag } from 'lucide-react';
import toast from 'react-hot-toast';
import api from '../utils/api';
import { useCart } from '../context/CartContext';
import { useUserAuth } from '../context/UserAuthContext';
import LoadingSpinner from '../components/LoadingSpinner';
import ProductCard from '../components/ProductCard';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const PLACEHOLDER = 'https://placehold.co/600x600/1E293B/008080?text=No+Image';

const OFFERS = [
  { title: 'Cashback', desc: 'Upto ₹50 cashback on first order', count: '1 offer' },
  { title: 'Bank Offer', desc: '10% off on select Credit Cards', count: '3 offers' },
  { title: 'Partner Offer', desc: 'Get GST invoice & save 18% on business purchases', count: '1 offer' },
];

const BADGES = [
  { icon: <RefreshCw size={18} />, label: '7 Days', sub: 'Returnable' },
  { icon: <Truck size={18} />, label: 'Free', sub: 'Delivery' },
  { icon: <ShieldCheck size={18} />, label: 'Secure', sub: 'Payment' },
  { icon: <Zap size={18} />, label: 'Fast', sub: 'Dispatch' },
];

function StarRating({ rating, count }) {
  return (
    <div className="flex items-center gap-2">
      <div className="flex items-center gap-0.5">
        {[1,2,3,4,5].map((s) => (
          <Star key={s} size={15}
            className={s <= Math.floor(rating) ? 'text-amber-400 fill-amber-400' : 'text-slate-600'} />
        ))}
      </div>
      <span className="text-sm font-semibold" style={{ color: '#F59E0B' }}>{rating.toFixed(1)}</span>
      <span className="text-xs text-slate-500">({count} reviews)</span>
    </div>
  );
}

const THUMB_TREATMENTS = [
  { label: 'Default',   filter: 'none' },
  { label: 'Warm',      filter: 'sepia(0.4) saturate(1.4) brightness(1.05)' },
  { label: 'Cool',      filter: 'hue-rotate(200deg) saturate(0.8) brightness(1.1)' },
  { label: 'B&W',       filter: 'grayscale(1) contrast(1.1)' },
];

export default function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const { user } = useUserAuth();
  const [product, setProduct] = useState(null);
  const [related, setRelated] = useState([]);
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);
  const [quantity, setQuantity] = useState(1);
  const [activeThumb, setActiveThumb] = useState(0);

  useEffect(() => {
    setLoading(true);
    api.get(`/api/products/${id}`)
      .then((res) => {
        setProduct(res.data);
        return api.get('/api/products');
      })
      .then((res) => {
        const others = res.data.filter((p) => p.id !== id);
        setRelated(others.slice(0, 4));
      })
      .catch((err) => {
        if (err.response?.status === 404) setNotFound(true);
      })
      .finally(() => setLoading(false));
  }, [id]);

  function handleAddToCart() {
    if (!user) {
      toast.error('Please login to add items to cart');
      navigate('/login');
      return;
    }
    for (let i = 0; i < quantity; i++) addToCart(product);
    toast.success(`${product.name} added to cart`);
  }

  function handleBuyNow() {
    if (!user) {
      toast.error('Please login to continue');
      navigate('/login?redirect=/checkout');
      return;
    }
    handleAddToCart();
    navigate('/checkout');
  }

  if (loading) return (
    <div className="min-h-screen" style={{ background: 'var(--bg-primary)' }}>
      <Navbar />
      <LoadingSpinner />
    </div>
  );

  if (notFound) return (
    <div className="min-h-screen flex flex-col items-center justify-center" style={{ background: 'var(--bg-primary)' }}>
      <Navbar />
      <p className="text-slate-400 text-lg mt-20">Product not found.</p>
      <Link to="/" className="mt-4 hover:underline" style={{ color: '#008080' }}>Back to Home</Link>
    </div>
  );

  const rating = 3.5 + (product.id.charCodeAt(0) % 3) * 0.5;
  const reviewCount = 12 + (product.id.charCodeAt(0) % 40);
  const mrp = Math.round(product.price * 1.4);
  const discount = Math.round(((mrp - product.price) / mrp) * 100);

  return (
    <div className="min-h-screen flex flex-col" style={{ background: 'var(--bg-primary)' }}>
      <Navbar />
      <main className="flex-1 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-8">
        {/* Back */}
        <button onClick={() => navigate(-1)}
          className="flex items-center gap-1 text-slate-400 mb-6 transition-colors duration-200 text-sm"
          onMouseEnter={e => e.currentTarget.style.color = '#008080'}
          onMouseLeave={e => e.currentTarget.style.color = ''}>
          <ArrowLeft size={15} /> Back
        </button>

        {/* Product layout */}
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-10 mb-12">
          {/* Image gallery */}
          <div className="lg:col-span-3 flex flex-col gap-3">
            {/* Main image */}
            <div className="rounded-2xl overflow-hidden flex items-center justify-center"
              style={{ background: 'var(--bg-card)', minHeight: '360px' }}>
              {activeThumb === THUMB_TREATMENTS.length ? (
                <div className="w-full flex flex-col items-center justify-center gap-3 text-slate-400"
                  style={{ minHeight: '360px' }}>
                  <svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 24 24"
                    fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"
                    style={{ color: '#008080', opacity: 0.7 }}>
                    <path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2z"/>
                    <path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>
                  </svg>
                  <span className="text-sm font-semibold tracking-wide" style={{ color: '#008080' }}>360° View</span>
                  <span className="text-xs text-slate-500">Interactive view coming soon</span>
                </div>
              ) : (
                <img
                  src={product.image_url || PLACEHOLDER}
                  alt={product.name}
                  className="w-full object-cover transition-all duration-300"
                  style={{ maxHeight: '360px', filter: THUMB_TREATMENTS[activeThumb].filter }}
                  onError={(e) => { e.target.src = PLACEHOLDER; }}
                />
              )}
            </div>

            {/* Thumbnail strip */}
            <div className="flex gap-2">
              {THUMB_TREATMENTS.map((t, i) => (
                <button
                  key={t.label}
                  onClick={() => setActiveThumb(i)}
                  title={t.label}
                  className="flex-1 rounded-xl overflow-hidden transition-all duration-200"
                  style={{
                    border: activeThumb === i ? '2px solid #008080' : '2px solid var(--border-color)',
                    background: 'var(--bg-card)',
                    opacity: activeThumb === i ? 1 : 0.65,
                  }}>
                  <img
                    src={product.image_url || PLACEHOLDER}
                    alt={t.label}
                    className="w-full object-cover"
                    style={{ height: '64px', filter: t.filter }}
                    onError={(e) => { e.target.src = PLACEHOLDER; }}
                  />
                </button>
              ))}

              {/* 360° tile */}
              <button
                onClick={() => setActiveThumb(THUMB_TREATMENTS.length)}
                title="360° View"
                className="flex-1 rounded-xl flex flex-col items-center justify-center gap-1 transition-all duration-200"
                style={{
                  height: '68px',
                  border: activeThumb === THUMB_TREATMENTS.length ? '2px solid #008080' : '2px solid var(--border-color)',
                  background: 'var(--bg-card)',
                  opacity: activeThumb === THUMB_TREATMENTS.length ? 1 : 0.65,
                }}>
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24"
                  fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"
                  style={{ color: '#008080' }}>
                  <path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2z"/>
                  <path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>
                </svg>
                <span className="text-xs font-semibold leading-none" style={{ color: '#008080' }}>360°</span>
              </button>
            </div>

            {/* Item details */}
            <div className="rounded-2xl p-5 flex flex-col gap-4 mt-1"
              style={{ background: 'var(--bg-card)', border: '1px solid var(--border-color)' }}>
              <h3 className="text-sm font-bold text-snow tracking-wide uppercase" style={{ letterSpacing: '0.08em' }}>
                Item Details
              </h3>
              <div className="grid grid-cols-2 gap-3">
                {[
                  { label: 'Brand',    value: 'ShopNova' },
                  { label: 'Category', value: product.category },
                  { label: 'SKU',      value: `SN-${product.id.slice(0, 8).toUpperCase()}` },
                  { label: 'In Stock', value: 'Yes' },
                ].map(({ label, value }) => (
                  <div key={label} className="flex flex-col gap-0.5">
                    <span className="text-xs text-slate-500 uppercase tracking-wider">{label}</span>
                    <span className="text-sm font-semibold text-snow">{value}</span>
                  </div>
                ))}
              </div>
              <div style={{ borderTop: '1px solid var(--border-color)' }} />
              {product.description && (
                <div className="flex flex-col gap-1">
                  <span className="text-xs text-slate-500 uppercase tracking-wider">Description</span>
                  <p className="text-sm text-slate-300 leading-relaxed">{product.description}</p>
                </div>
              )}
              <div className="flex gap-3 flex-wrap">
                {[
                  { icon: <Truck size={13} />, text: 'Free delivery on orders above ₹499' },
                  { icon: <RefreshCw size={13} />, text: '7-day easy returns' },
                  { icon: <ShieldCheck size={13} />, text: '100% authentic product' },
                ].map(({ icon, text }) => (
                  <div key={text} className="flex items-center gap-1.5 text-xs text-slate-400">
                    <span style={{ color: '#008080' }}>{icon}</span>
                    {text}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Info panel */}
          <div className="lg:col-span-2">
            <div className="sticky top-24 flex flex-col gap-4">
              {/* Category + deal badge */}
              <div className="flex items-center gap-2 flex-wrap">
                <span className="px-2.5 py-1 rounded-full text-xs font-medium border"
                  style={{ background: 'rgba(0,128,128,0.1)', color: '#008080', borderColor: 'rgba(0,128,128,0.2)' }}>
                  {product.category}
                </span>
                <span className="px-2.5 py-1 rounded-md text-xs font-bold text-white"
                  style={{ background: 'linear-gradient(135deg, #EF4444, #DC2626)' }}>
                  Limited time deal
                </span>
              </div>

              <h1 className="text-2xl font-bold text-snow leading-snug" style={{ fontFamily: 'Sora, sans-serif' }}>
                {product.name}
              </h1>

              <StarRating rating={rating} count={reviewCount} />

              <div style={{ borderTop: '1px solid var(--border-color)' }} />

              {/* Pricing */}
              <div className="flex flex-col gap-1">
                <div className="flex items-baseline gap-3">
                  <span className="text-2xl font-extrabold" style={{ color: '#EF4444' }}>-{discount}%</span>
                  <span className="text-3xl font-extrabold text-snow" style={{ fontFamily: 'JetBrains Mono, monospace' }}>
                    ₹{Number(product.price).toLocaleString('en-IN')}
                  </span>
                </div>
                <p className="text-sm text-slate-500">
                  M.R.P.: <span className="line-through">₹{mrp.toLocaleString('en-IN')}</span>
                </p>
                <p className="text-xs text-slate-500">Inclusive of all taxes</p>
              </div>

              {/* Offers */}
              <div>
                <div className="flex items-center gap-1.5 mb-2">
                  <Tag size={14} style={{ color: '#008080' }} />
                  <span className="text-sm font-semibold text-snow">Offers</span>
                </div>
                <div className="flex gap-2 overflow-x-auto scrollbar-hide pb-1">
                  {OFFERS.map(({ title, desc, count }) => (
                    <div key={title} className="flex-shrink-0 w-40 rounded-xl p-3 flex flex-col gap-1"
                      style={{ background: 'var(--bg-card)', border: '1px solid var(--border-color)' }}>
                      <p className="text-xs font-bold text-snow">{title}</p>
                      <p className="text-xs text-slate-400 leading-snug">{desc}</p>
                      <p className="text-xs font-semibold mt-auto" style={{ color: '#008080' }}>{count} ›</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Delivery badges */}
              <div className="flex gap-4 flex-wrap">
                {BADGES.map(({ icon, label, sub }) => (
                  <div key={sub} className="flex flex-col items-center gap-1 min-w-[52px]">
                    <div className="w-11 h-11 rounded-full flex items-center justify-center"
                      style={{ background: 'rgba(0,128,128,0.1)', border: '1px solid rgba(0,128,128,0.2)', color: '#008080' }}>
                      {icon}
                    </div>
                    <span className="text-xs font-semibold text-center leading-tight" style={{ color: '#008080' }}>{label}</span>
                    <span className="text-xs text-slate-500 text-center leading-tight">{sub}</span>
                  </div>
                ))}
              </div>

              <div style={{ borderTop: '1px solid var(--border-color)' }} />

              {/* Specs table */}
              {product.description && (
                <div className="rounded-xl overflow-hidden" style={{ border: '1px solid var(--border-color)' }}>
                  {[
                    { key: 'Brand', val: 'ShopNova' },
                    { key: 'Category', val: product.category },
                    { key: 'Description', val: product.description },
                  ].map(({ key, val }, i) => (
                    <div key={key} className="flex gap-4 px-4 py-2.5 text-sm"
                      style={{ background: i % 2 === 0 ? 'var(--bg-card)' : 'transparent', borderBottom: i < 2 ? '1px solid var(--border-color)' : 'none' }}>
                      <span className="font-semibold text-snow w-28 flex-shrink-0">{key}</span>
                      <span className="text-slate-400">{val}</span>
                    </div>
                  ))}
                </div>
              )}

              {/* Quantity + CTAs */}
              <div className="flex items-center gap-3">
                <span className="text-sm text-slate-400">Quantity:</span>
                <div className="flex items-center rounded-lg overflow-hidden" style={{ border: '1px solid rgba(0,128,128,0.2)' }}>
                  <button onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    className="px-3 py-2 text-slate-400 transition-colors"
                    onMouseEnter={e => { e.currentTarget.style.color = '#008080'; e.currentTarget.style.background = 'rgba(0,128,128,0.1)'; }}
                    onMouseLeave={e => { e.currentTarget.style.color = ''; e.currentTarget.style.background = 'transparent'; }}>
                    <Minus size={14} />
                  </button>
                  <span className="px-4 py-2 text-snow font-mono text-sm min-w-[2.5rem] text-center">{quantity}</span>
                  <button onClick={() => setQuantity((q) => q + 1)}
                    className="px-3 py-2 text-slate-400 transition-colors"
                    onMouseEnter={e => { e.currentTarget.style.color = '#008080'; e.currentTarget.style.background = 'rgba(0,128,128,0.1)'; }}
                    onMouseLeave={e => { e.currentTarget.style.color = ''; e.currentTarget.style.background = 'transparent'; }}>
                    <Plus size={14} />
                  </button>
                </div>
              </div>

              <button onClick={handleAddToCart}
                className="btn-gradient w-full flex items-center justify-center gap-2 py-3 rounded-xl text-white font-semibold">
                <ShoppingCart size={18} /> Add to Cart
              </button>
              <button onClick={handleBuyNow}
                className="w-full py-3 rounded-xl font-semibold transition-all duration-200"
                style={{ border: '1px solid rgba(0,128,128,0.4)', color: '#008080' }}
                onMouseEnter={e => e.currentTarget.style.background = 'rgba(0,128,128,0.1)'}
                onMouseLeave={e => e.currentTarget.style.background = 'transparent'}>
                Buy Now
              </button>
            </div>
          </div>
        </div>

        {/* Related products */}
        {related.length > 0 && (
          <section>
            <h2 className="text-xl font-bold text-snow mb-6" style={{ fontFamily: 'Sora, sans-serif' }}>
              You may also like
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
              {related.map((p) => <ProductCard key={p.id} product={p} />)}
            </div>
          </section>
        )}
      </main>
      <Footer />
    </div>
  );
}
