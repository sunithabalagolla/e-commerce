import { useEffect, useState } from 'react';
import { useLocation, Link } from 'react-router-dom';
import confetti from 'canvas-confetti';
import { CheckCircle, Copy, Check } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

export default function OrderSuccess() {
  const { state } = useLocation();
  const [copied, setCopied] = useState(false);
  const orderId = state?.orderId || 'N/A';
  const items = state?.items || [];
  const total = state?.total || 0;

  useEffect(() => {
    confetti({
      particleCount: 150,
      spread: 80,
      origin: { y: 0.5 },
      colors: ['#008080', '#00b3b3', '#F59E0B', '#F8FAFC'],
    });
  }, []);

  function copyOrderId() {
    navigator.clipboard.writeText(orderId).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  }

  return (
    <div className="min-h-screen flex flex-col" style={{ background: 'var(--bg-primary)' }}>
      <Navbar />
      <main className="flex-1 flex flex-col items-center justify-center px-4 py-16">
        <div
          className="w-full max-w-lg rounded-2xl p-8 flex flex-col items-center gap-6 text-center"
          style={{ background: 'var(--bg-card)', border: '1px solid rgba(0,128,128,0.15)' }}
        >
          {/* Animated checkmark */}
          <div className="relative">
            <div className="w-20 h-20 rounded-full flex items-center justify-center"
              style={{ background: 'rgba(0,128,128,0.1)', border: '2px solid #008080' }}>
              <CheckCircle size={40} style={{ color: '#008080' }} />
            </div>
          </div>

          <div>
            <h1
              className="text-3xl font-bold text-snow mb-2"
              style={{ fontFamily: 'Sora, sans-serif' }}
            >
              Order Placed Successfully!
            </h1>
            <p className="text-slate-400">
              Thank you for your purchase. Your order is being processed.
            </p>
          </div>

          {/* Order ID */}
          <div
            className="w-full rounded-xl p-4 flex items-center justify-between gap-3"
            style={{ background: 'var(--bg-primary)', border: '1px solid rgba(0,128,128,0.2)' }}
          >
            <div className="text-left">
              <p className="text-xs text-slate-500 mb-1">Order ID</p>
              <p
                className="text-sm break-all"
                style={{ fontFamily: 'JetBrains Mono, monospace', color: '#008080' }}
              >
                {orderId}
              </p>
            </div>
            <button
              onClick={copyOrderId}
              className="flex-shrink-0 p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-700 transition-all duration-200"
            >
              {copied ? <Check size={16} style={{ color: '#008080' }} /> : <Copy size={16} />}
            </button>
          </div>

          {/* Items summary */}
          {items.length > 0 && (
            <div className="w-full">
              <h3 className="text-sm font-semibold text-slate-400 mb-3 text-left">Items Ordered</h3>
              <div className="flex flex-col gap-2">
                {items.map((item) => (
                  <div key={item.id} className="flex justify-between text-sm">
                    <span className="text-slate-300 truncate flex-1 text-left">
                      {item.name} <span className="text-slate-500">×{item.quantity}</span>
                    </span>
                    <span className="font-mono text-amber-400 ml-4 flex-shrink-0">
                      ₹{(item.price * item.quantity).toLocaleString('en-IN')}
                    </span>
                  </div>
                ))}
                <div className="pt-2 flex justify-between font-semibold" style={{ borderTop: '1px solid rgba(0,128,128,0.15)' }}>
                  <span className="text-snow">Total</span>
                  <span className="font-mono" style={{ color: '#F59E0B' }}>
                    ₹{total.toLocaleString('en-IN')}
                  </span>
                </div>
              </div>
            </div>
          )}

          {/* Actions */}
          <div className="flex gap-3 w-full mt-2">
            <Link
              to="/"
              className="btn-gradient flex-1 py-3 rounded-xl text-white font-semibold text-center"
            >
              Continue Shopping
            </Link>
            <button
              disabled
              className="flex-1 py-3 rounded-xl border text-slate-500 font-semibold cursor-not-allowed"
              style={{ borderColor: 'var(--border-color)' }}
              title="Coming soon"
            >
              Track Order
            </button>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
