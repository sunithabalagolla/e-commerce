import { useState } from 'react';
import { Bell, Star, Lock, Shield } from 'lucide-react';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';

function Toggle({ on, onToggle }) {
  return (
    <button onClick={onToggle} className="w-11 h-6 rounded-full relative transition-colors duration-200 flex-shrink-0"
      style={{ background: on ? '#008080' : 'rgba(100,116,139,0.3)' }}>
      <span className="absolute top-1 w-4 h-4 rounded-full bg-white transition-all duration-200"
        style={{ left: on ? '1.375rem' : '0.25rem' }} />
    </button>
  );
}

export default function SettingsPage() {
  const [notif, setNotif]   = useState(true);
  const [promo, setPromo]   = useState(false);
  const [sms, setSms]       = useState(true);
  const [twofa, setTwofa]   = useState(false);

  const toggleRows = [
    { icon: <Bell size={16} />,  label: 'Order Notifications',  sub: 'Get updates on your orders',        on: notif, toggle: () => setNotif(v => !v) },
    { icon: <Star size={16} />,  label: 'Promotional Emails',   sub: 'Deals, offers and new arrivals',    on: promo, toggle: () => setPromo(v => !v) },
    { icon: <Bell size={16} />,  label: 'SMS Alerts',           sub: 'Delivery and order SMS updates',    on: sms,   toggle: () => setSms(v => !v)   },
    { icon: <Shield size={16} />,label: 'Two-Factor Auth',      sub: 'Extra security for your account',   on: twofa, toggle: () => setTwofa(v => !v) },
  ];

  return (
    <div className="min-h-screen flex flex-col" style={{ background: 'var(--bg-primary)' }}>
      <Navbar />
      <main className="flex-1 max-w-2xl mx-auto w-full px-4 sm:px-6 py-10">
        <h1 className="text-2xl font-bold mb-8" style={{ fontFamily: 'Sora, sans-serif', color: 'var(--text-primary)' }}>Settings</h1>

        {/* Notifications */}
        <div className="rounded-2xl p-5 mb-5" style={{ background: 'var(--bg-card)', border: '1px solid rgba(0,128,128,0.15)' }}>
          <h2 className="text-sm font-bold mb-4" style={{ color: 'var(--text-primary)' }}>Notifications & Privacy</h2>
          <div className="flex flex-col gap-3">
            {toggleRows.map(r => (
              <div key={r.label} className="flex items-center justify-between p-3 rounded-xl"
                style={{ background: 'var(--bg-primary)' }}>
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg flex items-center justify-center"
                    style={{ background: 'rgba(0,128,128,0.1)', color: '#008080' }}>{r.icon}</div>
                  <div>
                    <p className="text-sm font-semibold" style={{ color: 'var(--text-primary)' }}>{r.label}</p>
                    <p className="text-xs" style={{ color: 'var(--text-secondary)' }}>{r.sub}</p>
                  </div>
                </div>
                <Toggle on={r.on} onToggle={r.toggle} />
              </div>
            ))}
          </div>
        </div>

        {/* Change Password */}
        <div className="rounded-2xl p-5" style={{ background: 'var(--bg-card)', border: '1px solid rgba(0,128,128,0.15)' }}>
          <h2 className="text-sm font-bold mb-4 flex items-center gap-2" style={{ color: 'var(--text-primary)' }}>
            <Lock size={15} style={{ color: '#008080' }} /> Change Password
          </h2>
          <div className="flex flex-col gap-3">
            {['Current Password', 'New Password', 'Confirm New Password'].map(label => (
              <div key={label}>
                <label className="text-xs mb-1 block" style={{ color: 'var(--text-secondary)' }}>{label}</label>
                <input type="password" className="w-full px-3 py-2 rounded-lg text-sm outline-none"
                  style={{ background: 'var(--bg-primary)', border: '1px solid rgba(0,128,128,0.3)', color: 'var(--text-primary)' }} />
              </div>
            ))}
            <button className="px-6 py-2 rounded-lg text-sm font-semibold text-white w-fit mt-1"
              style={{ background: 'linear-gradient(135deg, #008080, #006666)' }}>
              Update Password
            </button>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
