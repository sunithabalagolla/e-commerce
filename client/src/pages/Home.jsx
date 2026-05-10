import { useState, useEffect, useRef } from 'react';
import { ChevronLeft, ChevronRight, CreditCard, Gift, Percent, Headphones, Star, Heart, Eye, ShoppingCart } from 'lucide-react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { io } from 'socket.io-client';
import toast from 'react-hot-toast';
import api from '../utils/api';
import ProductCard from '../components/ProductCard';
import LoadingSpinner from '../components/LoadingSpinner';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { useTheme } from '../context/ThemeContext';
import { useCart } from '../context/CartContext';
import { useUserAuth } from '../context/UserAuthContext';

const socket = io(import.meta.env.VITE_API_URL, { autoConnect: true });

const PRICE_RANGES = [
  { label: 'Any Price', min: 0, max: Infinity },
  { label: 'Under ₹199', min: 0, max: 199 },
  { label: '₹200 – ₹499', min: 200, max: 499 },
  { label: '₹500 – ₹999', min: 500, max: 999 },
  { label: '₹1000 – ₹2999', min: 1000, max: 2999 },
  { label: '₹3000+', min: 3000, max: Infinity },
];

const CATEGORIES = [
  { label: 'All',            color: '#008080', img: 'https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?w=200&q=80' },
  { label: '3D Prints',      color: '#006666', img: 'https://images.unsplash.com/photo-1631729371254-42c2892f0e6e?w=200&q=80' },
  { label: 'Keychains',      color: '#00b3b3', img: 'https://images.unsplash.com/photo-1613771404784-3a5686aa2be3?w=200&q=80' },
  { label: 'Figurines',      color: '#F59E0B', img: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=200&q=80' },
  { label: 'Home Decor',     color: '#F43F5E', img: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=200&q=80' },
  { label: 'Electronics',    color: '#008080', img: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=200&q=80' },
  { label: 'Fashion',        color: '#00cccc', img: 'https://images.unsplash.com/photo-1445205170230-053b83016050?w=200&q=80' },
  { label: 'Beauty & Health',color: '#004d4d', img: 'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=200&q=80' },
  { label: 'Sports',         color: '#10B981', img: 'https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=200&q=80' },
  { label: 'Toys & Kids',   color: '#F43F5E', img: 'https://images.unsplash.com/photo-1558060370-d644479cb6f7?w=200&q=80' },
  { label: 'Bags',           color: '#6366F1', img: 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=200&q=80' },
];

const SLIDES = [
  {
    tag: '🔥 Hot Deal',
    title: 'Pikachu 3D Printed Keychain',
    desc: 'Adorable hand-finished Pikachu keychain — perfect gift for any Pokémon fan.',
    cta: 'Shop Now',
    badge: '40% OFF',
    bg: 'linear-gradient(135deg, #0F172A 0%, #003333 40%, #005555 70%, #008080 100%)',
    glow: '#008080',
    accent: '#00b3b3',
    img: 'https://images.unsplash.com/photo-1613771404784-3a5686aa2be3?w=480&q=80',
  },
  {
    tag: '✨ New Arrival',
    title: 'Custom 3D Miniature Figures',
    desc: 'Bring your favourite characters to life with high-detail resin 3D prints.',
    cta: 'Explore',
    badge: 'NEW',
    bg: 'linear-gradient(135deg, #0F172A 0%, #002626 40%, #004d4d 70%, #006666 100%)',
    glow: '#006666',
    accent: '#00cccc',
    img: 'https://images.unsplash.com/photo-1631729371254-42c2892f0e6e?w=480&q=80',
  },
  {
    tag: '🎁 Limited Offer',
    title: 'Dragon & Fantasy Desk Decor',
    desc: 'Stunning 3D printed dragon sculptures — limited stock, grab yours today.',
    cta: 'Buy Now',
    badge: 'LIMITED',
    bg: 'linear-gradient(135deg, #0F172A 0%, #001a1a 40%, #003333 70%, #008080 100%)',
    glow: '#008080',
    accent: '#00e5e5',
    img: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=480&q=80',
  },
];

const HOME_OFFERS = [
  { icon: <CreditCard size={16} />, color: '#008080', title: 'Bank Offer',    desc: '10% off on select Credit Cards',              tag: '3 offers' },
  { icon: <Gift size={16} />,       color: '#00b3b3', title: 'Cashback',      desc: 'Upto ₹50 cashback on first order',             tag: '1 offer'  },
  { icon: <Percent size={16} />,    color: '#F59E0B', title: 'Partner Offer', desc: 'GST invoice & 18% off on business purchases',  tag: '1 offer'  },
  { icon: <Headphones size={16} />, color: '#006666', title: 'No-Cost EMI',   desc: 'Available on orders above ₹999',               tag: '5 banks'  },
];

const PROMO_CARDS = [
  { label: 'Trending Now',    discount: 'Up to 40% OFF', color: '#008080', img: 'https://images.unsplash.com/photo-1613771404784-3a5686aa2be3?w=300&q=80', category: 'Keychains'  },
  { label: 'Budget Buys',     discount: 'Starting ₹99',  color: '#00b3b3', img: 'https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?w=300&q=80', category: 'All'        },
  { label: 'Top Rated',       discount: 'Up to 35% OFF', color: '#F59E0B', img: 'https://images.unsplash.com/photo-1631729371254-42c2892f0e6e?w=300&q=80', category: '3D Prints'  },
  { label: 'Daily Essentials',discount: 'Up to 25% OFF', color: '#006666', img: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=300&q=80', category: 'Home Decor' },
];

function OffersStrip() {
  const { dark } = useTheme();
  const [activeOffer, setActiveOffer] = useState(0);

  const items = [
    { icon: <CreditCard size={22} />, title: 'BANK OFFERS',   sub: '10% off on Credit Cards', color: '#6366F1' },
    { icon: <Gift size={22} />,       title: '₹50 CASHBACK',  sub: 'On your first order',     color: '#14B8A6' },
    { icon: <Percent size={22} />,    title: 'PARTNER DEALS', sub: 'GST invoice & 18% off',   color: '#F59E0B' },
    { icon: <Headphones size={22} />, title: 'NO-COST EMI',   sub: 'On orders above ₹999',    color: '#EC4899' },
  ];

  const defaultBg   = dark ? '#1E293B' : '#e6f5f5';
  const defaultText = dark ? '#94A3B8' : '#005555';
  const defaultSub  = dark ? '#64748B' : '#008080';

  return (
    <section className="w-full py-3" style={{ background: 'var(--bg-primary)' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex w-full rounded-xl overflow-hidden" style={{ height: '72px' }}>
          {items.map(({ icon, title, sub, color }, i) => {
            const isActive = activeOffer === i;
            const isLast   = i === items.length - 1;
            const bg        = isActive ? color : defaultBg;
            const textColor = isActive ? '#fff' : defaultText;
            const subColor  = isActive ? 'rgba(255,255,255,0.7)' : defaultSub;

            return (
              <button key={title}
                onClick={() => setActiveOffer(i)}
                className="relative flex-1 flex items-center justify-center gap-3 px-5 transition-all duration-200"
                style={{ background: bg, zIndex: items.length - i }}>

                {/* left notch */}
                {i > 0 && (
                  <div className="absolute left-0 top-0 h-full w-5 -translate-x-full pointer-events-none"
                    style={{ background: bg, clipPath: 'polygon(0 0, 100% 50%, 0 100%)' }} />
                )}

                <span style={{ color: textColor, flexShrink: 0 }}>{icon}</span>
                <div className="flex flex-col min-w-0 text-left">
                  <span className="text-sm font-extrabold tracking-wide leading-tight" style={{ color: textColor }}>{title}</span>
                  <span className="text-xs leading-tight" style={{ color: subColor }}>{sub}</span>
                </div>

                {/* right arrow point */}
                {!isLast && (
                  <div className="absolute right-0 top-0 h-full w-5 translate-x-full pointer-events-none"
                    style={{ background: bg, clipPath: 'polygon(0 0, 100% 50%, 0 100%)', zIndex: 2 }} />
                )}
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}

const EDITORIAL_PANELS = [
  {
    title: 'New Arrivals',
    cta: 'SHOP THE LATEST',
    category: '3D Prints',
    img: 'https://images.unsplash.com/photo-1631729371254-42c2892f0e6e?w=600&q=80',
  },
  {
    title: 'Best-Sellers',
    cta: 'SHOP YOUR FAVORITES',
    category: 'Keychains',
    img: 'https://images.unsplash.com/photo-1613771404784-3a5686aa2be3?w=600&q=80',
  },
  {
    title: 'Home & Decor',
    cta: 'SHOP THE COLLECTION',
    category: 'Home Decor',
    img: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=600&q=80',
  },
  {
    title: 'Fashion Picks',
    cta: 'EXPLORE STYLES',
    category: 'Fashion',
    img: 'https://images.unsplash.com/photo-1445205170230-053b83016050?w=600&q=80',
  },
];

function PromoBanner({ onCategoryChange }) {
  return (
    <section className="w-full py-5" style={{ background: 'var(--bg-primary)', paddingLeft: '40px', paddingRight: '40px' }}>
      <div className="mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
          {EDITORIAL_PANELS.map(({ title, cta, category, img }) => (
            <button key={title}
              onClick={() => onCategoryChange && onCategoryChange(category)}
              className="relative overflow-hidden rounded-2xl group text-left"
              style={{ height: '420px' }}>
              {/* Background image */}
              <img src={img} alt={title}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
              {/* Dark gradient overlay */}
              <div className="absolute inset-0"
                style={{ background: 'linear-gradient(to top, rgba(0,0,0,0.7) 0%, rgba(0,0,0,0.1) 50%, transparent 100%)' }} />
              {/* Text + CTA */}
              <div className="absolute bottom-0 left-0 right-0 px-6 pb-8 flex flex-col items-start gap-3">
                <h3 className="text-white font-light leading-tight"
                  style={{ fontSize: '1.75rem', fontFamily: 'Sora, sans-serif', textShadow: '0 2px 12px rgba(0,0,0,0.4)' }}>
                  {title}
                </h3>
                <span className="px-5 py-2 bg-white text-xs font-bold tracking-widest uppercase transition-all duration-200 group-hover:text-white"
                  style={{ color: '#111', letterSpacing: '0.12em' }}
                  onMouseEnter={e => e.currentTarget.style.background = '#008080'}
                  onMouseLeave={e => e.currentTarget.style.background = '#fff'}>
                  {cta}
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

function HeroCarousel() {
  const [current, setCurrent] = useState(0);
  const [animating, setAnimating] = useState(false);
  const timerRef = useRef(null);

  function goTo(idx) {
    if (animating) return;
    setAnimating(true);
    setCurrent(idx);
    setTimeout(() => setAnimating(false), 600);
  }
  function next() { goTo((current + 1) % SLIDES.length); }
  function prev() { goTo((current - 1 + SLIDES.length) % SLIDES.length); }

  useEffect(() => {
    timerRef.current = setInterval(next, 4500);
    return () => clearInterval(timerRef.current);
  }, [current]);

  const slide = SLIDES[current];

  return (
    <section className="relative overflow-hidden" style={{ background: slide.bg, transition: 'background 0.8s ease', minHeight: 420 }}>
      <div className="absolute inset-0 pointer-events-none" style={{
        background: `radial-gradient(ellipse 60% 80% at 70% 50%, ${slide.glow}33 0%, transparent 70%)`,
        transition: 'background 0.8s ease'
      }} />
      <div className="absolute top-0 left-0 right-0 h-px" style={{ background: `linear-gradient(90deg, transparent, ${slide.accent}88, transparent)` }} />
      <div className="absolute bottom-0 left-0 right-0 h-px" style={{ background: `linear-gradient(90deg, transparent, ${slide.accent}44, transparent)` }} />
      <div className="absolute inset-0 opacity-5 pointer-events-none"
        style={{ backgroundImage: 'radial-gradient(circle, #fff 1px, transparent 1px)', backgroundSize: '32px 32px' }} />

      <div className="max-w-6xl mx-auto px-6 sm:px-10 py-14 flex flex-col md:flex-row items-center gap-10 relative z-10">
        <div className="flex-1 text-left">
          <span className="inline-flex items-center gap-1.5 text-xs font-bold px-3 py-1.5 rounded-full mb-4"
            style={{ background: `${slide.glow}25`, color: slide.accent, border: `1px solid ${slide.accent}55`, backdropFilter: 'blur(8px)' }}>
            {slide.tag}
          </span>
          <h1 className="text-2xl md:text-3xl font-extrabold text-white mb-4 leading-tight"
            style={{ fontFamily: 'Sora, sans-serif', textShadow: `0 0 40px ${slide.glow}66` }}>
            {slide.title}
          </h1>
          <p className="text-white/80 text-base mb-8 max-w-md leading-relaxed">{slide.desc}</p>
          <div className="flex items-center gap-4">
            <button onClick={() => document.getElementById('products').scrollIntoView({ behavior: 'smooth' })}
              className="px-8 py-3 rounded-full font-bold text-white text-sm transition-all duration-200 hover:scale-105 hover:shadow-lg"
              style={{ background: `linear-gradient(135deg, ${slide.glow}, ${slide.accent})`, boxShadow: `0 4px 24px ${slide.glow}55` }}>
              {slide.cta} →
            </button>
            <span className="px-4 py-1.5 rounded-full text-xs font-extrabold tracking-widest uppercase"
              style={{ background: `${slide.glow}30`, color: slide.accent, border: `1px solid ${slide.accent}66` }}>
              {slide.badge}
            </span>
          </div>
        </div>

        <div className="flex-shrink-0 relative">
          <div className="absolute inset-0 rounded-2xl blur-2xl opacity-40 scale-90"
            style={{ background: `radial-gradient(circle, ${slide.glow} 0%, transparent 70%)` }} />
          <div className="relative w-60 h-60 md:w-80 md:h-80 rounded-2xl overflow-hidden"
            style={{ border: `2px solid ${slide.accent}55`, boxShadow: `0 8px 48px ${slide.glow}44` }}>
            <img src={slide.img} alt={slide.title} className="w-full h-full object-cover"
              style={{ transition: 'transform 0.6s ease', transform: animating ? 'scale(1.05)' : 'scale(1)' }} />
            <div className="absolute inset-0" style={{ background: `linear-gradient(to top, ${slide.glow}44 0%, transparent 60%)` }} />
          </div>
        </div>
      </div>

      <button onClick={prev}
        className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full flex items-center justify-center transition-all hover:scale-110"
        style={{ background: 'rgba(255,255,255,0.07)', border: `1px solid ${slide.accent}44`, backdropFilter: 'blur(8px)' }}>
        <ChevronLeft size={18} className="text-white" />
      </button>
      <button onClick={next}
        className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full flex items-center justify-center transition-all hover:scale-110"
        style={{ background: 'rgba(255,255,255,0.07)', border: `1px solid ${slide.accent}44`, backdropFilter: 'blur(8px)' }}>
        <ChevronRight size={18} className="text-white" />
      </button>

      <div className="absolute bottom-5 left-1/2 -translate-x-1/2 flex gap-2 items-center">
        {SLIDES.map((_, i) => (
          <button key={i} onClick={() => goTo(i)} className="rounded-full transition-all duration-400"
            style={{
              width: i === current ? 24 : 8, height: 8,
              background: i === current ? `linear-gradient(90deg, ${slide.glow}, ${slide.accent})` : 'rgba(255,255,255,0.2)',
              boxShadow: i === current ? `0 0 8px ${slide.glow}88` : 'none'
            }} />
        ))}
      </div>
    </section>
  );
}


function TrendingCard({ product }) {
  const { addToCart } = useCart();
  const { user } = useUserAuth();
  const navigate = useNavigate();
  const [wished, setWished] = useState(false);
  const rating = 3.5 + (product.id.charCodeAt(0) % 3) * 0.5;
  const PLACEHOLDER = 'https://placehold.co/400x300/1E293B/008080?text=No+Image';

  function handleAddToCart() {
    if (!user) {
      toast.error('Please login to add items to cart');
      navigate('/login');
      return;
    }
    addToCart(product);
  }

  return (
    <div className="overflow-hidden flex flex-col"
      style={{ background: 'var(--bg-card)' }}>
      {/* Image */}
      <div className="relative overflow-hidden" style={{ height: '220px' }}>
        <img
          src={product.image_url || PLACEHOLDER}
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
          onError={e => { e.target.src = PLACEHOLDER; }}
        />
        {/* Wishlist */}
        <button onClick={() => setWished(w => !w)}
          className="absolute top-3 right-3 w-9 h-9 rounded-full flex items-center justify-center transition-all duration-200 hover:scale-110"
          style={{
            background: wished ? 'rgba(239,68,68,0.15)' : 'rgba(15,23,42,0.7)',
            border: wished ? '1px solid rgba(239,68,68,0.5)' : '1px solid rgba(255,255,255,0.15)',
            backdropFilter: 'blur(6px)',
          }}>
          <Heart size={15} className={wished ? 'fill-red-500 text-red-500' : 'text-white'} />
        </button>
        {/* Category badge */}
        {product.category && (
          <span className="absolute bottom-3 left-3 px-3 py-1 rounded-full text-xs font-semibold"
            style={{ background: 'rgba(15,23,42,0.85)', color: '#fff', border: '1px solid rgba(255,255,255,0.15)', backdropFilter: 'blur(6px)' }}>
            {product.category}
          </span>
        )}
      </div>
      {/* Content */}
      <div className="px-3 pt-2 pb-3 flex flex-col gap-1.5">
        <h3 className="text-sm font-bold truncate" style={{ fontFamily: 'Sora, sans-serif', color: 'var(--text-primary)' }}>
          {product.name}
        </h3>
        <div className="flex items-center gap-1">
          {[1,2,3,4,5].map(s => (
            <Star key={s} size={13} className={s <= Math.floor(rating) ? 'text-amber-400 fill-amber-400' : 'text-slate-600'} />
          ))}
          <span className="text-xs text-slate-400 ml-1">{rating.toFixed(1)}</span>
        </div>
        <p className="text-sm font-bold" style={{ fontFamily: 'JetBrains Mono, monospace', color: '#F59E0B' }}>
          ₹{Number(product.price).toLocaleString('en-IN')}
        </p>
        <div className="flex gap-2 mt-1">
          <button onClick={handleAddToCart}
            className="btn-gradient flex-1 flex items-center justify-center gap-1.5 py-2 rounded-lg text-white text-xs font-semibold">
            <ShoppingCart size={15} />
            Add to Cart
          </button>
          <Link to={`/products/${product.id}`}
            className="flex items-center justify-center w-11 rounded-xl transition-all duration-200"
            style={{ border: '1px solid rgba(0,128,128,0.3)', color: '#008080' }}
            onMouseEnter={e => e.currentTarget.style.background = 'rgba(0,128,128,0.1)'}
            onMouseLeave={e => e.currentTarget.style.background = 'transparent'}>
            <Eye size={16} />
          </Link>
        </div>
      </div>
    </div>
  );
}

function TrendingProducts({ products }) {
  const navigate = useNavigate();
  if (!products || products.length === 0) return null;
  const trending = products.slice(0, 8);
  return (
    <section className="w-full py-8" style={{ background: 'var(--bg-primary)', paddingLeft: '120px', paddingRight: '120px' }}>
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center justify-between mb-5">
          <div className="flex items-center gap-3">
            <span className="text-xl font-extrabold" style={{ fontFamily: 'Sora, sans-serif', color: 'var(--text-primary)' }}>
              🔥 Trending Now
            </span>
            <span className="px-2.5 py-0.5 rounded-full text-xs font-bold"
              style={{ background: 'rgba(0,128,128,0.12)', color: '#008080', border: '1px solid rgba(0,128,128,0.25)' }}>
              Top Picks
            </span>
          </div>
          <button className="text-xs font-semibold transition-colors duration-200"
            style={{ color: '#008080' }}
            onClick={() => navigate('/')}
            onMouseEnter={e => e.currentTarget.style.color = '#006666'}
            onMouseLeave={e => e.currentTarget.style.color = '#008080'}>
            View All →
          </button>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-5 px-2">
          {trending.map((product) => (
            <TrendingCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
}

const TESTIMONIALS = [
  { id: 1, name: 'Aarav Mehta',    avatar: 'https://i.pravatar.cc/80?img=11', rating: 5, text: 'Absolutely love the Pikachu keychain! Super detailed and arrived well-packaged. Will definitely order again.' },
  { id: 2, name: 'Priya Sharma',   avatar: 'https://i.pravatar.cc/80?img=47', rating: 5, text: 'The 3D dragon figurine exceeded my expectations. Perfect gift for my brother. Great quality!' },
  { id: 3, name: 'Rohan Verma',    avatar: 'https://i.pravatar.cc/80?img=15', rating: 4, text: 'Fast delivery and the product looks exactly like the photos. The desk decor piece is stunning.' },
  { id: 4, name: 'Sneha Kapoor',   avatar: 'https://i.pravatar.cc/80?img=49', rating: 5, text: 'Ordered two keychains as gifts and both my friends loved them. Packaging was really cute too!' },
  { id: 5, name: 'Kiran Nair',     avatar: 'https://i.pravatar.cc/80?img=18', rating: 4, text: 'Good quality prints. The colors are vibrant and the finish is smooth. Happy with the purchase.' },
  { id: 6, name: 'Divya Pillai',   avatar: 'https://i.pravatar.cc/80?img=44', rating: 5, text: 'ShopNova is my go-to for unique 3D printed items. Customer support was also very responsive.' },
];

function Testimonials() {
  return (
    <section className="w-full py-12" style={{ background: 'var(--bg-primary)', paddingLeft: '120px', paddingRight: '120px' }}>
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center gap-3 mb-8">
          <span className="text-xl font-extrabold" style={{ fontFamily: 'Sora, sans-serif', color: 'var(--text-primary)' }}>
            💬 What Customers Say
          </span>
          <span className="px-2.5 py-0.5 rounded-full text-xs font-bold"
            style={{ background: 'rgba(0,128,128,0.12)', color: '#008080', border: '1px solid rgba(0,128,128,0.25)' }}>
            Verified Reviews
          </span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {TESTIMONIALS.map(({ id, name, avatar, rating, text }) => (
            <div key={id} className="flex flex-col gap-3 p-5 rounded-2xl"
              style={{ background: 'var(--bg-card)', border: '1px solid rgba(0,128,128,0.15)' }}>
              <div className="flex items-center gap-3">
                <img src={avatar} alt={name} className="w-10 h-10 rounded-full object-cover" />
                <div>
                  <p className="text-sm font-bold" style={{ color: 'var(--text-primary)' }}>{name}</p>
                  <div className="flex items-center gap-0.5 mt-0.5">
                    {[1,2,3,4,5].map(s => (
                      <Star key={s} size={11} className={s <= rating ? 'text-amber-400 fill-amber-400' : 'text-slate-600'} />
                    ))}
                  </div>
                </div>
              </div>
              <p className="text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>{text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  const [searchParams] = useSearchParams();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeCategory, setActiveCategory] = useState(() => searchParams.get('category') || 'All');
  const [searchQuery, setSearchQuery] = useState('');
  const [filters, setFilters] = useState({
    priceRange: 0,
    minRating: 0,
    inStockOnly: false,
    sortBy: 'relevance',
  });

  useEffect(() => {
    const cat = searchParams.get('category');
    if (cat) setActiveCategory(cat);
  }, [searchParams]);

  useEffect(() => {
    api.get('/api/products')
      .then((res) => setProducts(res.data))
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    const handleStockUpdate = (updates) => {
      setProducts((prev) =>
        prev.map((p) => {
          const hit = updates.find((u) => u.id === p.id);
          return hit ? { ...p, stock: hit.stock } : p;
        })
      );
    };

    const handleProductAdded = (newProduct) => {
      setProducts((prev) => [newProduct, ...prev]);
    };

    const handleProductDeleted = ({ id }) => {
      setProducts((prev) => prev.filter((p) => p.id !== id && p._id !== id));
    };

    socket.on('stock_updated', handleStockUpdate);
    socket.on('product_added', handleProductAdded);
    socket.on('product_deleted', handleProductDeleted);
    return () => {
      socket.off('stock_updated', handleStockUpdate);
      socket.off('product_added', handleProductAdded);
      socket.off('product_deleted', handleProductDeleted);
    };
  }, []);

  const { min: priceMin, max: priceMax } = PRICE_RANGES[filters.priceRange];

  const filtered = products
    .filter((p) => {
      const matchCat = activeCategory === 'All' || activeCategory === 'Popular' || p.category === activeCategory;
      const matchSearch = !searchQuery || p.name.toLowerCase().includes(searchQuery.toLowerCase());
      const matchPrice = p.price >= priceMin && p.price <= priceMax;
      const rating = 3.5 + (p.id.charCodeAt(0) % 3) * 0.5;
      const matchRating = rating >= filters.minRating;
      return matchCat && matchSearch && matchPrice && matchRating;
    })
    .sort((a, b) => {
      if (filters.sortBy === 'price_asc') return a.price - b.price;
      if (filters.sortBy === 'price_desc') return b.price - a.price;
      if (filters.sortBy === 'newest') return new Date(b.created_at || 0) - new Date(a.created_at || 0);
      if (filters.sortBy === 'rating') {
        const ra = 3.5 + (a.id.charCodeAt(0) % 3) * 0.5;
        const rb = 3.5 + (b.id.charCodeAt(0) % 3) * 0.5;
        return rb - ra;
      }
      return 0;
    });

  return (
    <div className="min-h-screen flex flex-col" style={{ background: 'var(--bg-primary)' }}>
      <Navbar onSearch={setSearchQuery} activeCategory={activeCategory} onCategoryChange={setActiveCategory} filters={filters} onFiltersChange={setFilters} />

      <HeroCarousel />

      <OffersStrip />

      <TrendingProducts products={products} />

      <PromoBanner onCategoryChange={setActiveCategory} />

      {/* Category circles */}
      <section className="w-full px-4 sm:px-6 lg:px-8 py-6 relative z-10" style={{ background: 'var(--bg-primary)' }}>
        <div className="max-w-7xl mx-auto">
          <div className="flex gap-6 overflow-x-auto scrollbar-hide pb-2">
            {CATEGORIES.map(({ label, img, color }) => {
              const active = activeCategory === label;
              return (
                <button key={label} onClick={() => setActiveCategory(label)}
                  className="flex flex-col items-center gap-2 flex-shrink-0 group">
                  <div className="w-32 h-32 rounded-full overflow-hidden transition-all duration-200"
                    style={{
                      border: active ? `3px solid ${color}` : '3px solid var(--border-color)',
                      boxShadow: active ? `0 0 0 3px ${color}33, 0 4px 16px ${color}44` : '0 2px 8px rgba(0,0,0,0.15)',
                    }}>
                    <img src={img} alt={label}
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110" />
                  </div>
                  <span className="text-xs font-semibold text-center leading-tight"
                    style={{ color: active ? color : 'var(--text-secondary)' }}>
                    {label}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Products grid */}
      <main id="products" className="flex-1 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-10">
        {/* Active filter summary */}
        {(filters.priceRange !== 0 || filters.minRating > 0 || filters.inStockOnly || filters.sortBy !== 'relevance') && (
          <div className="flex items-center gap-2 flex-wrap mb-4">
            <span className="text-xs text-slate-500">Active filters:</span>
            {filters.priceRange !== 0 && (
              <span className="px-2.5 py-1 rounded-full text-xs font-medium flex items-center gap-1"
                style={{ background: 'rgba(0,128,128,0.1)', color: '#008080', border: '1px solid rgba(0,128,128,0.2)' }}>
                {PRICE_RANGES[filters.priceRange].label}
                <button onClick={() => setFilters(f => ({ ...f, priceRange: 0 }))} className="ml-1 hover:opacity-70">×</button>
              </span>
            )}
            {filters.minRating > 0 && (
              <span className="px-2.5 py-1 rounded-full text-xs font-medium flex items-center gap-1"
                style={{ background: 'rgba(0,128,128,0.1)', color: '#008080', border: '1px solid rgba(0,128,128,0.2)' }}>
                {filters.minRating}★ & above
                <button onClick={() => setFilters(f => ({ ...f, minRating: 0 }))} className="ml-1 hover:opacity-70">×</button>
              </span>
            )}
            {filters.sortBy !== 'relevance' && (
              <span className="px-2.5 py-1 rounded-full text-xs font-medium flex items-center gap-1"
                style={{ background: 'rgba(0,128,128,0.1)', color: '#008080', border: '1px solid rgba(0,128,128,0.2)' }}>
                {filters.sortBy.replace('_', ' ')}
                <button onClick={() => setFilters(f => ({ ...f, sortBy: 'relevance' }))} className="ml-1 hover:opacity-70">×</button>
              </span>
            )}
            <span className="text-xs text-slate-500 ml-auto">{filtered.length} result{filtered.length !== 1 ? 's' : ''}</span>
          </div>
        )}
        {loading ? (
          <LoadingSpinner />
        ) : filtered.length === 0 ? (
          <div className="text-center py-20 text-slate-500">No products found in this category.</div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
            {filtered.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </main>

      {/* Sale Banner */}
      <section className="w-full px-4 sm:px-6 lg:px-8 pb-10" style={{ background: 'var(--bg-primary)' }}>
        <div className="max-w-7xl mx-auto relative overflow-hidden rounded-2xl" style={{ height: '320px' }}>
          {/* Left — product image side */}
          <div className="absolute inset-0 flex">
            <div className="w-3/5 relative overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1613771404784-3a5686aa2be3?w=900&q=80"
                alt="Sale banner"
                className="w-full h-full object-cover"
              />
              {/* diagonal clip overlay */}
              <div className="absolute inset-0" style={{
                background: 'linear-gradient(105deg, transparent 55%, #1a4d4d 55%)'
              }} />
            </div>
            {/* Right — teal promo side */}
            <div className="flex-1" style={{ background: '#1a4d4d' }} />
          </div>

          {/* Scattered decorative rings */}
          {[
            { top: '10%', left: '4%', size: 48, rotate: -20 },
            { top: '55%', left: '18%', size: 36, rotate: 15 },
            { top: '8%', left: '38%', size: 28, rotate: 40 },
            { top: '60%', left: '44%', size: 40, rotate: -10 },
          ].map((s, i) => (
            <div key={i} className="absolute pointer-events-none"
              style={{ top: s.top, left: s.left, width: s.size, height: s.size, transform: `rotate(${s.rotate}deg)` }}>
              <div className="w-full h-full rounded-full border-4 opacity-60"
                style={{ borderColor: 'rgba(255,255,255,0.5)' }} />
            </div>
          ))}

          {/* Text content — right side */}
          <div className="absolute right-0 top-0 h-full w-2/5 flex flex-col items-center justify-center gap-1 px-8">
            <p className="text-xs font-semibold uppercase tracking-widest" style={{ color: 'rgba(255,255,255,0.6)' }}>
              Special Offer
            </p>
            {/* bordered box */}
            <div className="border-2 border-white/40 px-6 py-1 text-center">
              <p className="text-sm font-semibold text-white uppercase tracking-widest leading-tight">Sale up to</p>
            </div>
            <div className="flex items-end leading-none mt-1">
              <span className="font-extrabold text-white" style={{ fontSize: '5rem', lineHeight: 1 }}>50</span>
              <div className="flex flex-col items-start ml-1 mb-2">
                <span className="font-extrabold text-white" style={{ fontSize: '2rem', lineHeight: 1 }}>%</span>
                <span className="font-bold text-white" style={{ fontSize: '1.4rem', lineHeight: 1 }}>off</span>
              </div>
            </div>
            <button
              onClick={() => document.getElementById('products').scrollIntoView({ behavior: 'smooth' })}
              className="mt-3 px-8 py-2 text-xs font-bold uppercase tracking-widest transition-all duration-200"
              style={{ background: '#008080', color: '#fff' }}
              onMouseEnter={e => e.currentTarget.style.background = '#006666'}
              onMouseLeave={e => e.currentTarget.style.background = '#008080'}
            >
              Shop Now
            </button>
          </div>
        </div>
      </section>

      <Testimonials />

      <Footer />
    </div>
  );
}
