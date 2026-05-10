import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ShoppingCart, Eye, Star, Heart } from 'lucide-react';
import toast from 'react-hot-toast';
import { useCart } from '../context/CartContext';
import { useUserAuth } from '../context/UserAuthContext';

const PLACEHOLDER = 'https://placehold.co/400x300/1E293B/008080?text=No+Image';

function StarRating({ rating }) {
  return (
    <div className="flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map((star) => (
        <Star
          key={star}
          size={11}
          className={star <= Math.floor(rating) ? 'text-amber-400 fill-amber-400' : 'text-slate-600'}
        />
      ))}
      <span className="text-xs text-slate-400 ml-1">{rating.toFixed(1)}</span>
    </div>
  );
}

export default function ProductCard({ product }) {
  const { addToCart } = useCart();
  const { user } = useUserAuth();
  const navigate = useNavigate();
  const [wished, setWished] = useState(false);
  const rating = 3.5 + (product.id.charCodeAt(0) % 3) * 0.5;

  function handleAddToCart() {
    if (!user) {
      toast.error('Please login to add items to cart');
      navigate('/login');
      return;
    }
    addToCart(product);
  }

  return (
    <div
      className="card-hover rounded-xl overflow-hidden flex flex-col"
      style={{ background: 'var(--bg-card)', border: '2px solid rgba(0,128,128,0.4)' }}
    >
      {/* Image */}
      <div className="relative overflow-hidden" style={{ aspectRatio: '4/3' }}>
        <Link to={`/products/${product.id}`} className="block w-full h-full">
          <img
            src={product.image_url || PLACEHOLDER}
            alt={product.name}
            className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
            onError={(e) => { e.target.src = PLACEHOLDER; }}
          />
        </Link>

        {/* Wishlist heart */}
        <button
          onClick={() => setWished((w) => !w)}
          className="absolute top-2 right-2 w-7 h-7 rounded-full flex items-center justify-center transition-all duration-200 hover:scale-110"
          style={{
            background: wished ? 'rgba(239,68,68,0.15)' : 'rgba(15,23,42,0.7)',
            border: wished ? '1px solid rgba(239,68,68,0.5)' : '1px solid rgba(255,255,255,0.15)',
            backdropFilter: 'blur(6px)',
          }}
        >
          <Heart size={13} className={wished ? 'fill-red-500 text-red-500' : 'text-white'} />
        </button>

        {/* Category badge */}
        {product.category && (
          <span
            className="absolute bottom-2 left-2 px-2 py-0.5 rounded-full text-xs font-semibold"
            style={{ background: 'rgba(15,23,42,0.85)', color: '#fff', border: '1px solid rgba(255,255,255,0.15)', backdropFilter: 'blur(6px)' }}
          >
            {product.category}
          </span>
        )}

        <div className="absolute bottom-0 left-0 right-0 h-10 pointer-events-none"
          style={{ background: 'linear-gradient(to top, rgba(30,41,59,0.6) 0%, transparent 100%)' }} />
      </div>

      {/* Content */}
      <div className="px-3 pt-2.5 pb-3 flex flex-col gap-1.5">
        <Link to={`/products/${product.id}`}>
          <h3 className="text-sm font-bold text-snow truncate transition-colors duration-200"
            style={{ fontFamily: 'Sora, sans-serif' }}
            onMouseEnter={e => e.currentTarget.style.color = '#008080'}
            onMouseLeave={e => e.currentTarget.style.color = ''}>
            {product.name}
          </h3>
        </Link>

        <StarRating rating={rating} />

        <p className="text-base font-bold" style={{ fontFamily: 'JetBrains Mono, monospace', color: '#F59E0B' }}>
          ₹{Number(product.price).toLocaleString('en-IN')}
        </p>

        <div className="flex gap-1.5 mt-0.5">
          {product.stock != null && product.stock <= 0 ? (
            <button
              disabled
              className="flex-1 flex items-center justify-center gap-1.5 py-2 rounded-lg text-xs font-semibold cursor-not-allowed"
              style={{ background: 'rgba(100,116,139,0.15)', color: '#64748B', border: '1px solid rgba(100,116,139,0.2)' }}
            >
              Out of Stock
            </button>
          ) : (
            <button
              onClick={handleAddToCart}
              className="btn-gradient flex-1 flex items-center justify-center gap-1.5 py-2 rounded-lg text-white text-xs font-semibold"
            >
              <ShoppingCart size={13} />
              Add to Cart
            </button>
          )}
          <Link
            to={`/products/${product.id}`}
            className="flex items-center justify-center w-9 rounded-lg transition-all duration-200"
            style={{ border: '1px solid rgba(0,128,128,0.3)', color: '#008080' }}
            onMouseEnter={e => e.currentTarget.style.background = 'rgba(0,128,128,0.1)'}
            onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
          >
            <Eye size={14} />
          </Link>
        </div>
      </div>
    </div>
  );
}
