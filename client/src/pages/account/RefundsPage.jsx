import { RotateCcw } from 'lucide-react';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';

const REFUNDS = [
  { id: '#REF-201', orderId: '#ORD-1018', date: 'Mar 5, 2026',  status: 'Processed', amount: '₹349', reason: 'Item damaged on arrival' },
  { id: '#REF-188', orderId: '#ORD-1005', date: 'Feb 14, 2026', status: 'Pending',   amount: '₹649', reason: 'Wrong item received' },
];

const STATUS_COLOR = { Processed: '#10B981', Pending: '#F59E0B', Rejected: '#EF4444' };
const STATUS_BG    = { Processed: 'rgba(16,185,129,0.1)', Pending: 'rgba(245,158,11,0.1)', Rejected: 'rgba(239,68,68,0.1)' };

export default function RefundsPage() {
  return (
    <div className="min-h-screen flex flex-col" style={{ background: 'var(--bg-primary)' }}>
      <Navbar />
      <main className="flex-1 max-w-3xl mx-auto w-full px-4 sm:px-6 py-10">
        <h1 className="text-2xl font-bold mb-8" style={{ fontFamily: 'Sora, sans-serif', color: 'var(--text-primary)' }}>Refunds & Returns</h1>

        <div className="flex flex-col gap-4 mb-8">
          {REFUNDS.map(r => (
            <div key={r.id} className="rounded-2xl p-5" style={{ background: 'var(--bg-card)', border: '1px solid rgba(0,128,128,0.15)' }}>
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: 'rgba(245,158,11,0.1)' }}>
                    <RotateCcw size={18} style={{ color: '#F59E0B' }} />
                  </div>
                  <div>
                    <p className="text-sm font-bold" style={{ color: 'var(--text-primary)' }}>{r.id}</p>
                    <p className="text-xs" style={{ color: 'var(--text-secondary)' }}>Order {r.orderId} · {r.date}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-base font-bold" style={{ color: '#F59E0B' }}>{r.amount}</p>
                  <span className="text-xs font-semibold px-2 py-0.5 rounded-full"
                    style={{ color: STATUS_COLOR[r.status], background: STATUS_BG[r.status] }}>
                    {r.status}
                  </span>
                </div>
              </div>
              <p className="text-xs px-3 py-2 rounded-lg" style={{ background: 'var(--bg-primary)', color: 'var(--text-secondary)' }}>
                Reason: {r.reason}
              </p>
            </div>
          ))}
        </div>

        {/* Request new return */}
        <div className="rounded-2xl p-6" style={{ background: 'var(--bg-card)', border: '1px solid rgba(0,128,128,0.15)' }}>
          <h2 className="text-base font-bold mb-4" style={{ color: 'var(--text-primary)' }}>Request a Return</h2>
          <div className="flex flex-col gap-3">
            <div>
              <label className="text-xs mb-1 block" style={{ color: 'var(--text-secondary)' }}>Order ID</label>
              <input placeholder="#ORD-XXXX" className="w-full px-3 py-2 rounded-lg text-sm outline-none"
                style={{ background: 'var(--bg-primary)', border: '1px solid rgba(0,128,128,0.3)', color: 'var(--text-primary)' }} />
            </div>
            <div>
              <label className="text-xs mb-1 block" style={{ color: 'var(--text-secondary)' }}>Reason</label>
              <textarea rows={3} placeholder="Describe the issue..." className="w-full px-3 py-2 rounded-lg text-sm outline-none resize-none"
                style={{ background: 'var(--bg-primary)', border: '1px solid rgba(0,128,128,0.3)', color: 'var(--text-primary)' }} />
            </div>
            <button className="px-6 py-2 rounded-lg text-sm font-semibold text-white w-fit"
              style={{ background: 'linear-gradient(135deg, #008080, #006666)' }}>
              Submit Request
            </button>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
