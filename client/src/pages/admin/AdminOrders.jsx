import { useState, useEffect } from 'react';
import { ChevronDown, ChevronUp, ShoppingBag } from 'lucide-react';
import api from '../../utils/adminApi';
import AdminLayout from './AdminLayout';
import LoadingSpinner from '../../components/LoadingSpinner';

const STATUS_STYLES = {
  pending:     'bg-amber-500/10 text-amber-400 ring-1 ring-amber-500/20',
  cod_pending: 'bg-orange-500/10 text-orange-400 ring-1 ring-orange-500/20',
  paid:        'bg-emerald-500/10 text-emerald-400 ring-1 ring-emerald-500/20',
  shipped:     'bg-blue-500/10 text-blue-400 ring-1 ring-blue-500/20',
  delivered:   'bg-teal-500/10 text-teal-400 ring-1 ring-teal-500/20',
  cancelled:   'bg-red-500/10 text-red-400 ring-1 ring-red-500/20',
};

const FILTER_TABS = ['All', 'paid', 'cod_pending', 'pending', 'cancelled'];

const TAB_LABEL = {
  All: 'All',
  paid: 'Paid',
  cod_pending: 'COD Pending',
  pending: 'Pending',
  cancelled: 'Cancelled',
};

export default function AdminOrders() {
  const [orders, setOrders]   = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter]   = useState('All');
  const [expanded, setExpanded] = useState(null);

  useEffect(() => {
    api.get('/api/orders')
      .then(({ data }) => setOrders(data))
      .finally(() => setLoading(false));
  }, []);

  const filtered = filter === 'All' ? orders : orders.filter((o) => o.status === filter);

  function toggleExpand(id) {
    setExpanded((prev) => (prev === id ? null : id));
  }

  const countFor = (tab) => tab === 'All' ? orders.length : orders.filter((o) => o.status === tab).length;

  return (
    <AdminLayout>
      <div className="p-8">
        {/* Header */}
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-white" style={{ fontFamily: 'Sora, sans-serif' }}>Orders</h1>
          <p className="text-slate-500 text-sm mt-0.5">{orders.length} total orders</p>
        </div>

        {/* Filter pills */}
        <div className="flex gap-2 flex-wrap mb-6">
          {FILTER_TABS.map((tab) => (
            <button
              key={tab}
              onClick={() => setFilter(tab)}
              className={`flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-semibold transition-all duration-150 ${
                filter === tab
                  ? 'bg-[#00b4d8] text-white shadow-lg shadow-[#00b4d8]/20'
                  : 'bg-slate-800 text-slate-400 hover:bg-slate-700 hover:text-slate-200 border border-slate-700'
              }`}
            >
              {TAB_LABEL[tab]}
              <span className={`px-1.5 py-0.5 rounded-full text-[10px] font-bold ${
                filter === tab ? 'bg-white/20 text-white' : 'bg-slate-700 text-slate-500'
              }`}>
                {countFor(tab)}
              </span>
            </button>
          ))}
        </div>

        {loading ? (
          <LoadingSpinner />
        ) : filtered.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-24 gap-3 bg-[#0f172a] rounded-2xl border border-slate-800">
            <ShoppingBag size={40} className="text-slate-700" />
            <p className="text-slate-500 text-sm">No orders found</p>
          </div>
        ) : (
          <div className="bg-[#0f172a] rounded-2xl border border-slate-800 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-slate-800">
                    <th className="w-10 px-4 py-4" />
                    {['Order ID', 'Customer', 'Email', 'Items', 'Total', 'Status', 'Date'].map((h) => (
                      <th key={h} className="text-left px-5 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wide whitespace-nowrap">
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {filtered.map((order, i) => (
                    <>
                      <tr
                        key={order.id}
                        onClick={() => toggleExpand(order.id)}
                        className={`border-b border-slate-800/50 cursor-pointer transition-colors hover:bg-slate-800/40 ${i % 2 !== 0 ? 'bg-slate-800/20' : ''}`}
                      >
                        {/* Expand toggle */}
                        <td className="px-4 py-4 text-slate-600">
                          {expanded === order.id
                            ? <ChevronUp size={14} className="text-[#00b4d8]" />
                            : <ChevronDown size={14} />}
                        </td>

                        <td className="px-5 py-4">
                          <span className="font-mono text-xs text-[#00b4d8]">#{order.id.slice(-8).toUpperCase()}</span>
                        </td>
                        <td className="px-5 py-4 text-slate-200 font-medium whitespace-nowrap">{order.user?.name || '—'}</td>
                        <td className="px-5 py-4 text-slate-500 text-xs">{order.user?.email || '—'}</td>
                        <td className="px-5 py-4 text-slate-400">{Array.isArray(order.items) ? order.items.length : 0}</td>
                        <td className="px-5 py-4 font-mono text-amber-400 font-semibold">
                          ₹{Number(order.totalAmount || 0).toLocaleString('en-IN')}
                        </td>
                        <td className="px-5 py-4">
                          <span className={`px-2.5 py-1 rounded-full text-xs font-medium capitalize ${STATUS_STYLES[order.status] || 'bg-slate-700 text-slate-400'}`}>
                            {order.status?.replace('_', ' ')}
                          </span>
                        </td>
                        <td className="px-5 py-4 text-slate-500 text-xs whitespace-nowrap">
                          {new Date(order.created_at).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' })}
                        </td>
                      </tr>

                      {/* Expanded items row */}
                      {expanded === order.id && Array.isArray(order.items) && order.items.length > 0 && (
                        <tr key={`${order.id}-exp`} className="border-b border-slate-800/50">
                          <td colSpan={8} className="px-6 pt-1 pb-4">
                            <div className="bg-slate-800/40 rounded-xl border border-slate-700/50 p-4">
                              <p className="text-xs font-semibold text-slate-500 uppercase tracking-wide mb-3">Order Items</p>
                              <div className="flex flex-col gap-2">
                                {order.items.map((item, idx) => (
                                  <div key={idx} className="flex items-center justify-between py-1.5 border-b border-slate-700/30 last:border-0">
                                    <div className="flex items-center gap-3">
                                      <div className="w-7 h-7 rounded-lg bg-slate-700 flex items-center justify-center text-xs font-bold text-slate-400">
                                        {idx + 1}
                                      </div>
                                      <div>
                                        <p className="text-slate-200 text-sm font-medium">{item.name || 'Product'}</p>
                                        <p className="text-slate-500 text-xs">Qty: {item.quantity} × ₹{item.price?.toLocaleString('en-IN')}</p>
                                      </div>
                                    </div>
                                    <span className="font-mono text-amber-400 font-semibold text-sm">
                                      ₹{(item.price * item.quantity).toLocaleString('en-IN')}
                                    </span>
                                  </div>
                                ))}
                              </div>
                            </div>
                          </td>
                        </tr>
                      )}
                    </>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </AdminLayout>
  );
}
