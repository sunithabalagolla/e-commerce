import { useState, useEffect } from 'react';
import { Truck, Package, ShoppingBag } from 'lucide-react';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';
import LoadingSpinner from '../../components/LoadingSpinner';
import api from '../../utils/api';

const STATUS_LABEL = {
  paid:        'Paid',
  cod_pending: 'COD Pending',
  cancelled:   'Cancelled',
};
const STATUS_COLOR = {
  paid:        '#10B981',
  cod_pending: '#F59E0B',
  cancelled:   '#EF4444',
};
const STATUS_BG = {
  paid:        'rgba(16,185,129,0.1)',
  cod_pending: 'rgba(245,158,11,0.1)',
  cancelled:   'rgba(239,68,68,0.1)',
};

function formatDate(iso) {
  if (!iso) return '—';
  return new Date(iso).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
}

export default function OrdersPage() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/api/users/orders')
      .then((res) => setOrders(res.data))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="min-h-screen flex flex-col" style={{ background: 'var(--bg-primary)' }}>
      <Navbar />
      <main className="flex-1 max-w-3xl mx-auto w-full px-4 sm:px-6 py-10">
        <h1 className="text-2xl font-bold mb-8" style={{ fontFamily: 'Sora, sans-serif', color: 'var(--text-primary)' }}>
          Your Orders
        </h1>

        {loading ? (
          <LoadingSpinner />
        ) : orders.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-24 gap-4">
            <div className="w-16 h-16 rounded-2xl flex items-center justify-center" style={{ background: 'rgba(0,128,128,0.1)' }}>
              <ShoppingBag size={28} style={{ color: '#008080' }} />
            </div>
            <p className="text-base font-semibold" style={{ color: 'var(--text-primary)' }}>No orders yet</p>
            <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>Your order history will appear here.</p>
          </div>
        ) : (
          <div className="flex flex-col gap-4">
            {orders.map((o) => (
              <div key={o.id} className="rounded-2xl p-5" style={{ background: 'var(--bg-card)', border: '1px solid rgba(0,128,128,0.15)' }}>
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: 'rgba(0,128,128,0.1)' }}>
                      <Truck size={18} style={{ color: '#008080' }} />
                    </div>
                    <div>
                      <p className="text-sm font-bold font-mono" style={{ color: 'var(--text-primary)' }}>
                        #{o.id.slice(-8).toUpperCase()}
                      </p>
                      <p className="text-xs" style={{ color: 'var(--text-secondary)' }}>{formatDate(o.created_at)}</p>
                    </div>
                  </div>
                  <div className="text-right flex flex-col items-end gap-1">
                    <p className="text-base font-bold" style={{ color: '#F59E0B', fontFamily: 'JetBrains Mono, monospace' }}>
                      ₹{(o.totalAmount || 0).toLocaleString('en-IN')}
                    </p>
                    <span className="text-xs font-semibold px-2 py-0.5 rounded-full"
                      style={{ color: STATUS_COLOR[o.status] || '#94A3B8', background: STATUS_BG[o.status] || 'rgba(148,163,184,0.1)' }}>
                      {STATUS_LABEL[o.status] || o.status}
                    </span>
                  </div>
                </div>
                <div className="flex flex-wrap gap-2 pt-3" style={{ borderTop: '1px solid rgba(0,128,128,0.1)' }}>
                  {(o.items || []).map((item, i) => (
                    <span key={i} className="flex items-center gap-1 text-xs px-2.5 py-1 rounded-full"
                      style={{ background: 'var(--bg-primary)', color: 'var(--text-secondary)', border: '1px solid rgba(0,128,128,0.12)' }}>
                      <Package size={11} />
                      {item.name} {item.quantity > 1 && `×${item.quantity}`}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
      <Footer />
    </div>
  );
}
