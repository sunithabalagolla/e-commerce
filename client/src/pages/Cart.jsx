import { Link, useNavigate } from 'react-router-dom';
import { Trash2, Minus, Plus, ShoppingBag } from 'lucide-react';
import { useCart } from '../context/CartContext';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const PLACEHOLDER = 'https://placehold.co/80x80/1E293B/008080?text=?';
const FREE_SHIPPING_THRESHOLD = 499;
const SHIPPING_COST = 49;

export default function Cart() {
  const { items, updateQuantity, removeFromCart, subtotal } = useCart();
  const navigate = useNavigate();
  const shipping = subtotal > FREE_SHIPPING_THRESHOLD ? 0 : SHIPPING_COST;
  const total = subtotal + shipping;

  if (items.length === 0) {
    return (
      <div className="min-h-screen flex flex-col" style={{ background: 'var(--bg-primary)' }}>
        <Navbar />
        <div className="flex-1 flex flex-col items-center justify-center gap-6 py-20">
          <ShoppingBag size={64} className="text-slate-700" />
          <h2 className="text-2xl font-bold text-slate-400" style={{ fontFamily: 'Sora, sans-serif' }}>
            Your cart is empty
          </h2>
          <p className="text-slate-500">Add some products to get started.</p>
          <Link to="/" className="btn-gradient px-8 py-3 rounded-full text-white font-semibold">
            Start Shopping
          </Link>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col" style={{ background: 'var(--bg-primary)' }}>
      <Navbar />
      <main className="flex-1 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-10">
        <h1 className="text-2xl font-bold text-snow mb-8" style={{ fontFamily: 'Sora, sans-serif' }}>
          Shopping Cart
        </h1>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Cart items */}
          <div className="lg:col-span-2 flex flex-col gap-4">
            {items.map((item) => (
              <div
                key={item.id}
                className="flex gap-4 p-4 rounded-xl"
                style={{ background: 'var(--bg-card)', border: '1px solid rgba(0,128,128,0.15)' }}
              >
                <img
                  src={item.image_url || PLACEHOLDER}
                  alt={item.name}
                  className="w-20 h-20 object-cover rounded-lg flex-shrink-0"
                  onError={(e) => { e.target.src = PLACEHOLDER; }}
                />
                <div className="flex-1 min-w-0">
                  <h3 className="text-sm font-semibold text-snow truncate">{item.name}</h3>
                  <span className="text-xs" style={{ color: '#008080' }}>{item.category}</span>
                  <p className="text-sm mt-1" style={{ fontFamily: 'JetBrains Mono, monospace', color: '#F59E0B' }}>
                    ₹{Number(item.price).toLocaleString('en-IN')}
                  </p>
                </div>
                <div className="flex flex-col items-end justify-between gap-2">
                  {/* Quantity stepper */}
                  <div className="flex items-center gap-1 rounded-lg overflow-hidden" style={{ border: '1px solid rgba(0,128,128,0.2)' }}>
                    <button
                      onClick={() => updateQuantity(item.id, item.quantity - 1)}
                      className="px-2 py-1.5 text-slate-400 transition-colors duration-200"
                      onMouseEnter={e => { e.currentTarget.style.color = '#008080'; e.currentTarget.style.background = 'rgba(0,128,128,0.1)'; }}
                      onMouseLeave={e => { e.currentTarget.style.color = ''; e.currentTarget.style.background = 'transparent'; }}
                    >
                      <Minus size={12} />
                    </button>
                    <span className="px-3 text-snow text-sm font-mono">{item.quantity}</span>
                    <button
                      onClick={() => updateQuantity(item.id, item.quantity + 1)}
                      className="px-2 py-1.5 text-slate-400 transition-colors duration-200"
                      onMouseEnter={e => { e.currentTarget.style.color = '#008080'; e.currentTarget.style.background = 'rgba(0,128,128,0.1)'; }}
                      onMouseLeave={e => { e.currentTarget.style.color = ''; e.currentTarget.style.background = 'transparent'; }}
                    >
                      <Plus size={12} />
                    </button>
                  </div>
                  <p className="text-sm font-semibold text-snow font-mono">
                    ₹{(item.price * item.quantity).toLocaleString('en-IN')}
                  </p>
                  <button
                    onClick={() => removeFromCart(item.id)}
                    className="text-slate-500 hover:text-red-400 transition-colors duration-200"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Order summary */}
          <div
            className="h-fit rounded-xl p-6 flex flex-col gap-4"
            style={{ background: 'var(--bg-card)', border: '1px solid rgba(0,128,128,0.15)' }}
          >
            <h2 className="text-lg font-bold text-snow" style={{ fontFamily: 'Sora, sans-serif' }}>
              Order Summary
            </h2>
            <div className="flex justify-between text-sm text-slate-400">
              <span>Subtotal</span>
              <span className="text-snow font-mono">₹{subtotal.toLocaleString('en-IN')}</span>
            </div>
            <div className="flex justify-between text-sm text-slate-400">
              <span>Shipping</span>
              <span className={shipping === 0 ? 'font-medium' : 'text-snow font-mono'}
                style={shipping === 0 ? { color: '#008080' } : {}}>
                {shipping === 0 ? 'FREE' : `₹${shipping}`}
              </span>
            </div>
            {shipping > 0 && (
              <p className="text-xs text-slate-500">
                Add ₹{(FREE_SHIPPING_THRESHOLD - subtotal).toLocaleString('en-IN')} more for free shipping
              </p>
            )}
            <div className="pt-4 flex justify-between items-center" style={{ borderTop: '1px solid rgba(0,128,128,0.15)' }}>
              <span className="font-semibold text-snow">Total</span>
              <span
                className="text-2xl font-bold"
                style={{ fontFamily: 'JetBrains Mono, monospace', color: '#F59E0B' }}
              >
                ₹{total.toLocaleString('en-IN')}
              </span>
            </div>
            <button
              onClick={() => navigate('/checkout')}
              className="btn-gradient w-full py-3 rounded-xl text-white font-semibold mt-2"
            >
              Proceed to Checkout
            </button>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
