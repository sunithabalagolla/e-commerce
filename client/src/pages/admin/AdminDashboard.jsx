import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Package, ShoppingBag, DollarSign, Clock, TrendingUp, ArrowRight } from 'lucide-react';
import api from '../../utils/adminApi';
import AdminLayout from './AdminLayout';
import LoadingSpinner from '../../components/LoadingSpinner';

const STAT_CARDS = [
  {
    key: 'products',
    label: 'Total Products',
    icon: Package,
    gradient: 'from-blue-600 to-blue-400',
    glow: 'shadow-blue-500/20',
    ring: 'ring-blue-500/20',
  },
  {
    key: 'orders',
    label: 'Total Orders',
    icon: ShoppingBag,
    gradient: 'from-purple-600 to-purple-400',
    glow: 'shadow-purple-500/20',
    ring: 'ring-purple-500/20',
  },
  {
    key: 'revenue',
    label: 'Total Revenue',
    icon: DollarSign,
    gradient: 'from-emerald-600 to-emerald-400',
    glow: 'shadow-emerald-500/20',
    ring: 'ring-emerald-500/20',
  },
  {
    key: 'pending',
    label: 'Pending Orders',
    icon: Clock,
    gradient: 'from-orange-500 to-amber-400',
    glow: 'shadow-orange-500/20',
    ring: 'ring-orange-500/20',
  },
];

const STATUS_STYLES = {
  paid:        'bg-emerald-500/10 text-emerald-400 ring-1 ring-emerald-500/20',
  cod_pending: 'bg-orange-500/10 text-orange-400 ring-1 ring-orange-500/20',
  pending:     'bg-amber-500/10 text-amber-400 ring-1 ring-amber-500/20',
  cancelled:   'bg-red-500/10 text-red-400 ring-1 ring-red-500/20',
  shipped:     'bg-blue-500/10 text-blue-400 ring-1 ring-blue-500/20',
  delivered:   'bg-teal-500/10 text-teal-400 ring-1 ring-teal-500/20',
};

export default function AdminDashboard() {
  const [products, setProducts] = useState([]);
  const [orders, setOrders]     = useState([]);
  const [loading, setLoading]   = useState(true);

  useEffect(() => {
    Promise.all([api.get('/api/products'), api.get('/api/orders')])
      .then(([pRes, oRes]) => {
        setProducts(pRes.data);
        setOrders(oRes.data);
      })
      .finally(() => setLoading(false));
  }, []);

  const totalRevenue  = orders.filter((o) => o.status !== 'cancelled').reduce((s, o) => s + (o.totalAmount || 0), 0);
  const pendingOrders = orders.filter((o) => o.status === 'cod_pending' || o.status === 'pending').length;
  const recentOrders  = orders.slice(0, 5);

  const statValues = {
    products: products.length,
    orders:   orders.length,
    revenue:  `₹${totalRevenue.toLocaleString('en-IN')}`,
    pending:  pendingOrders,
  };

  return (
    <AdminLayout>
      <div className="p-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-2xl font-bold text-white" style={{ fontFamily: 'Sora, sans-serif' }}>
              Dashboard
            </h1>
            <p className="text-slate-500 text-sm mt-0.5">Welcome back, Admin</p>
          </div>
          <div className="flex items-center gap-1.5 text-xs text-slate-500 bg-slate-800 px-3 py-1.5 rounded-full">
            <TrendingUp size={12} className="text-emerald-400" />
            Live data
          </div>
        </div>

        {loading ? (
          <LoadingSpinner />
        ) : (
          <>
            {/* Stat cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 mb-8">
              {STAT_CARDS.map(({ key, label, icon: Icon, gradient, glow, ring }) => (
                <div
                  key={key}
                  className={`relative rounded-2xl p-5 overflow-hidden bg-[#0f172a] border border-slate-800 shadow-lg ${glow}`}
                >
                  {/* Gradient circle bg */}
                  <div className={`absolute -top-4 -right-4 w-24 h-24 rounded-full bg-gradient-to-br ${gradient} opacity-10 blur-xl`} />

                  <div className={`w-11 h-11 rounded-xl flex items-center justify-center bg-gradient-to-br ${gradient} shadow-lg ${glow} mb-4`}>
                    <Icon size={20} className="text-white" />
                  </div>

                  <p className="text-3xl font-bold text-white mb-1" style={{ fontFamily: 'JetBrains Mono, monospace' }}>
                    {statValues[key]}
                  </p>
                  <p className="text-slate-500 text-sm">{label}</p>
                </div>
              ))}
            </div>

            {/* Recent orders */}
            <div className="bg-[#0f172a] rounded-2xl border border-slate-800 overflow-hidden">
              <div className="flex items-center justify-between px-6 py-4 border-b border-slate-800">
                <h2 className="font-semibold text-white">Recent Orders</h2>
                <Link
                  to="/admin/orders"
                  className="flex items-center gap-1 text-xs font-medium text-[#00b4d8] hover:text-[#0096b7] transition-colors"
                >
                  View all <ArrowRight size={12} />
                </Link>
              </div>

              {recentOrders.length === 0 ? (
                <div className="px-6 py-12 text-center text-slate-600 text-sm">No orders yet.</div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b border-slate-800">
                        <th className="text-left px-6 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wide">Order ID</th>
                        <th className="text-left px-6 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wide">Customer</th>
                        <th className="text-left px-6 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wide">Total</th>
                        <th className="text-left px-6 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wide">Status</th>
                        <th className="text-left px-6 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wide">Date</th>
                      </tr>
                    </thead>
                    <tbody>
                      {recentOrders.map((order, i) => (
                        <tr
                          key={order.id}
                          className={`border-b border-slate-800/50 transition-colors hover:bg-slate-800/40 ${i % 2 === 0 ? '' : 'bg-slate-800/20'}`}
                        >
                          <td className="px-6 py-3.5">
                            <span className="text-xs font-mono text-[#00b4d8]">#{order.id.slice(-8).toUpperCase()}</span>
                          </td>
                          <td className="px-6 py-3.5 text-slate-200">{order.user?.name || '—'}</td>
                          <td className="px-6 py-3.5 font-mono text-amber-400 font-semibold">
                            ₹{(order.totalAmount || 0).toLocaleString('en-IN')}
                          </td>
                          <td className="px-6 py-3.5">
                            <span className={`px-2.5 py-1 rounded-full text-xs font-medium capitalize ${STATUS_STYLES[order.status] || 'bg-slate-700 text-slate-400'}`}>
                              {order.status?.replace('_', ' ')}
                            </span>
                          </td>
                          <td className="px-6 py-3.5 text-slate-500 text-xs">
                            {new Date(order.created_at).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' })}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </>
        )}
      </div>
    </AdminLayout>
  );
}
