import { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { CreditCard, Lock, Truck } from 'lucide-react';
import toast from 'react-hot-toast';
import api from '../utils/api';
import { useCart } from '../context/CartContext';
import { useUserAuth } from '../context/UserAuthContext';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const PLACEHOLDER = 'https://placehold.co/48x48/1E293B/008080?text=?';
const FREE_SHIPPING_THRESHOLD = 499;
const SHIPPING_COST = 49;

function loadRazorpayScript() {
  return new Promise((resolve) => {
    if (document.getElementById('razorpay-script')) { resolve(true); return; }
    const script = document.createElement('script');
    script.id = 'razorpay-script';
    script.src = 'https://checkout.razorpay.com/v1/checkout.js';
    script.onload = () => resolve(true);
    script.onerror = () => resolve(false);
    document.body.appendChild(script);
  });
}

export default function Checkout() {
  const { items, subtotal, clearCart } = useCart();
  const { userToken, user } = useUserAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (!userToken) navigate('/login?redirect=/checkout', { replace: true });
  }, [userToken, navigate]);

  const [loading, setLoading] = useState(false);
  const [payMethod, setPayMethod] = useState('cod');
  const [form, setForm] = useState({ name: '', email: '', phone: '', address: '' });
  const [errors, setErrors] = useState({});

  const OBJECT_ID_RE = /^[a-f\d]{24}$/i;
  const validItems = items.filter((i) => OBJECT_ID_RE.test(i.id));

  const shipping = subtotal > FREE_SHIPPING_THRESHOLD ? 0 : SHIPPING_COST;
  const total = subtotal + shipping;

  function validate() {
    const errs = {};
    if (!form.name.trim()) errs.name = 'Full name is required';
    if (!form.email.trim()) errs.email = 'Email is required';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) errs.email = 'Enter a valid email';
    return errs;
  }

  async function handleCOD() {
    if (validItems.length === 0) {
      toast.error('Your cart has no valid products. Please add items from the store.');
      return;
    }
    setLoading(true);
    try {
      const { data } = await api.post('/api/payment/cod', {
        user: { name: form.name, email: form.email },
        items: validItems.map((i) => ({ product_id: i.id, quantity: i.quantity, price: i.price })),
        totalAmount: total,
      });
      clearCart();
      navigate('/order-success', { state: { orderId: data.orderId, items, total } });
    } catch (err) {
      toast.error(err?.response?.data?.detail || err?.response?.data?.error || 'Failed to place order. Please try again.');
    } finally {
      setLoading(false);
    }
  }

  async function handleRazorpay() {
    if (validItems.length === 0) {
      toast.error('Your cart has no valid products. Please add items from the store.');
      return;
    }
    setLoading(true);
    try {
      const { data: orderData } = await api.post('/api/payment/create-order', {
        amount: Math.round(total * 100),
        currency: 'INR',
      });
      const loaded = await loadRazorpayScript();
      if (!loaded) { toast.error('Failed to load payment gateway.'); setLoading(false); return; }

      const options = {
        key: import.meta.env.VITE_RAZORPAY_KEY_ID,
        order_id: orderData.orderId,
        amount: orderData.amount,
        currency: orderData.currency,
        name: 'ShopNova',
        description: 'Order Payment',
        prefill: { name: form.name, email: form.email, contact: form.phone },
        theme: { color: '#008080' },
        handler: async (response) => {
          try {
            await api.post('/api/payment/verify', {
              razorpay_order_id: response.razorpay_order_id,
              razorpay_payment_id: response.razorpay_payment_id,
              razorpay_signature: response.razorpay_signature,
              orderData: {
                user: { name: form.name, email: form.email },
                items: validItems.map((i) => ({ product_id: i.id, quantity: i.quantity, price: i.price })),
                totalAmount: total,
              },
            });
            clearCart();
            navigate('/order-success', { state: { orderId: response.razorpay_order_id, items, total } });
          } catch { toast.error('Payment verification failed.'); }
        },
        modal: { ondismiss: () => setLoading(false) },
      };
      const rzp = new window.Razorpay(options);
      rzp.open();
    } catch {
      toast.error('Failed to initiate payment.');
      setLoading(false);
    }
  }

  async function handlePay() {
    const errs = validate();
    if (Object.keys(errs).length > 0) { setErrors(errs); return; }
    setErrors({});
    if (payMethod === 'cod') await handleCOD();
    else await handleRazorpay();
  }

  if (items.length === 0) {
    return (
      <div className="min-h-screen flex flex-col" style={{ background: 'var(--bg-primary)' }}>
        <Navbar />
        <div className="flex-1 flex flex-col items-center justify-center gap-4">
          <p className="text-slate-400">Your cart is empty.</p>
          <Link to="/" style={{ color: '#008080' }} className="hover:underline">Go Shopping</Link>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col" style={{ background: 'var(--bg-primary)' }}>
      <Navbar />
      <main className="flex-1 max-w-5xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-10">
        <h1 className="text-2xl font-bold text-snow mb-8" style={{ fontFamily: 'Sora, sans-serif' }}>Checkout</h1>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Left: Customer details + payment method */}
          <div className="flex flex-col gap-6">
            <div className="rounded-xl p-6 flex flex-col gap-4" style={{ background: 'var(--bg-card)', border: '1px solid rgba(0,128,128,0.15)' }}>
              <h2 className="text-lg font-semibold text-snow">Customer Details</h2>
              {[
                { key: 'name', label: 'Full Name', type: 'text', required: true },
                { key: 'email', label: 'Email', type: 'email', required: true },
                { key: 'phone', label: 'Phone (optional)', type: 'tel', required: false },
                { key: 'address', label: 'Address (optional)', type: 'text', required: false },
              ].map(({ key, label, type, required }) => (
                <div key={key}>
                  <label className="block text-sm text-slate-400 mb-1">
                    {label} {required && <span className="text-red-400">*</span>}
                  </label>
                  <input
                    type={type}
                    value={form[key]}
                    onChange={(e) => setForm((f) => ({ ...f, [key]: e.target.value }))}
                    className="w-full px-4 py-2.5 rounded-lg text-snow text-sm outline-none"
                    style={{ background: 'var(--bg-primary)', border: errors[key] ? '1px solid #EF4444' : '1px solid rgba(0,128,128,0.2)' }}
                    onFocus={(e) => (e.target.style.borderColor = '#008080')}
                    onBlur={(e) => (e.target.style.borderColor = errors[key] ? '#EF4444' : 'rgba(0,128,128,0.2)')}
                  />
                  {errors[key] && <p className="text-xs text-red-400 mt-1">{errors[key]}</p>}
                </div>
              ))}
            </div>

            {/* Payment method selector */}
            <div className="rounded-xl p-6 flex flex-col gap-3" style={{ background: 'var(--bg-card)', border: '1px solid rgba(0,128,128,0.15)' }}>
              <h2 className="text-lg font-semibold text-snow">Payment Method</h2>
              {[
                { id: 'cod', label: 'Cash on Delivery', desc: 'Pay when your order arrives', icon: <Truck size={18} /> },
                { id: 'razorpay', label: 'Pay Online', desc: 'UPI, Cards, NetBanking via Razorpay', icon: <CreditCard size={18} /> },
              ].map(({ id, label, desc, icon }) => (
                <button
                  key={id}
                  onClick={() => setPayMethod(id)}
                  className="flex items-center gap-3 p-3 rounded-lg text-left transition-all"
                  style={{
                    background: payMethod === id ? 'rgba(0,128,128,0.15)' : 'var(--bg-input)',
                    border: payMethod === id ? '1px solid #008080' : '1px solid rgba(0,128,128,0.15)',
                  }}
                >
                  <span style={{ color: payMethod === id ? '#008080' : '#64748B' }}>{icon}</span>
                  <div>
                    <p className="text-sm font-medium text-snow">{label}</p>
                    <p className="text-xs text-slate-500">{desc}</p>
                  </div>
                  <div className="ml-auto w-4 h-4 rounded-full border-2 flex items-center justify-center"
                    style={{ borderColor: payMethod === id ? '#008080' : '#475569' }}>
                    {payMethod === id && <div className="w-2 h-2 rounded-full" style={{ background: '#008080' }} />}
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Right: Order summary */}
          <div className="rounded-xl p-6 flex flex-col gap-4 h-fit" style={{ background: 'var(--bg-card)', border: '1px solid rgba(0,128,128,0.15)' }}>
            <h2 className="text-lg font-semibold text-snow">Order Summary</h2>
            <div className="flex flex-col gap-3 max-h-60 overflow-y-auto pr-1">
              {items.map((item) => (
                <div key={item.id} className="flex items-center gap-3">
                  <img src={item.image_url || PLACEHOLDER} alt={item.name}
                    className="w-12 h-12 object-cover rounded-lg flex-shrink-0"
                    onError={(e) => { e.target.src = PLACEHOLDER; }} />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm text-snow truncate">{item.name}</p>
                    <p className="text-xs text-slate-500">×{item.quantity}</p>
                  </div>
                  <p className="text-sm font-mono text-amber-400 flex-shrink-0">
                    ₹{(item.price * item.quantity).toLocaleString('en-IN')}
                  </p>
                </div>
              ))}
            </div>
            <div className="pt-3 flex flex-col gap-2" style={{ borderTop: '1px solid rgba(0,128,128,0.15)' }}>
              <div className="flex justify-between text-sm text-slate-400">
                <span>Subtotal</span>
                <span className="font-mono text-snow">₹{subtotal.toLocaleString('en-IN')}</span>
              </div>
              <div className="flex justify-between text-sm text-slate-400">
                <span>Shipping</span>
                <span style={shipping === 0 ? { color: '#008080' } : {}} className={shipping !== 0 ? 'font-mono text-snow' : ''}>
                  {shipping === 0 ? 'FREE' : `₹${shipping}`}
                </span>
              </div>
              <div className="flex justify-between items-center mt-1">
                <span className="font-semibold text-snow">Total</span>
                <span className="text-xl font-bold font-mono" style={{ color: '#F59E0B' }}>
                  ₹{total.toLocaleString('en-IN')}
                </span>
              </div>
            </div>

            <div className="flex items-center gap-2 text-xs text-slate-500 mt-1">
              <Lock size={12} />
              <span>{payMethod === 'razorpay' ? 'Secured by Razorpay' : 'Cash on Delivery'}</span>
            </div>

            <button
              onClick={handlePay}
              disabled={loading}
              className="btn-gradient w-full flex items-center justify-center gap-2 py-3 rounded-xl text-white font-semibold disabled:opacity-60 disabled:cursor-not-allowed mt-2"
            >
              {loading ? (
                <div className="w-5 h-5 rounded-full border-2 border-white/20 border-t-white animate-spin" />
              ) : payMethod === 'cod' ? (
                <><Truck size={18} /> Place Order (COD)</>
              ) : (
                <><CreditCard size={18} /> Pay Now</>
              )}
            </button>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
