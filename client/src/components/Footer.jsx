import { Link } from 'react-router-dom';
import { Zap, Instagram, Twitter, Facebook } from 'lucide-react';

export default function Footer() {
  return (
    <footer
      className="mt-auto pt-10 pb-6 px-4"
      style={{ background: 'var(--bg-card)', borderTop: '1px solid rgba(0,128,128,0.2)' }}
    >
      <div className="max-w-7xl mx-auto">
        {/* Top row */}
        <div className="flex flex-col md:flex-row justify-between gap-8 mb-8">
          {/* Brand */}
          <div className="flex flex-col gap-2 max-w-xs">
            <div className="flex items-center gap-2">
              <Zap size={20} style={{ color: '#008080' }} />
              <span className="gradient-text font-bold text-lg" style={{ fontFamily: 'Sora, sans-serif' }}>ShopNova</span>
            </div>
            <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>
              Discover unique 3D printed products — keychains, figurines, decor and more. Fast delivery, best prices.
            </p>
            <div className="flex gap-3 mt-2">
              {[Instagram, Twitter, Facebook].map((Icon, i) => (
                <button key={i} className="w-8 h-8 rounded-full flex items-center justify-center transition-all hover:scale-110"
                  style={{ background: 'rgba(0,128,128,0.12)', color: '#008080', border: '1px solid rgba(0,128,128,0.2)' }}>
                  <Icon size={14} />
                </button>
              ))}
            </div>
          </div>

          {/* Links */}
          <div className="flex gap-12">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest mb-3" style={{ color: '#008080' }}>Shop</p>
              <div className="flex flex-col gap-2">
                {['Home', 'Cart', 'Checkout'].map((label) => (
                  <Link key={label} to={label === 'Home' ? '/' : `/${label.toLowerCase()}`}
                    className="text-sm transition-colors"
                    style={{ color: 'var(--text-secondary)' }}
                    onMouseEnter={e => e.currentTarget.style.color = '#008080'}
                    onMouseLeave={e => e.currentTarget.style.color = 'var(--text-secondary)'}>
                    {label}
                  </Link>
                ))}
              </div>
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest mb-3" style={{ color: '#008080' }}>Support</p>
              <div className="flex flex-col gap-2">
                {[
                  { label: 'My Account', to: '/account' },
                  { label: 'Customer Service', to: '/customer-service' },
                  { label: 'Admin Panel', to: '/admin/login' },
                ].map(({ label, to }) => (
                  <Link key={label} to={to}
                    className="text-sm transition-colors"
                    style={{ color: 'var(--text-secondary)' }}
                    onMouseEnter={e => e.currentTarget.style.color = '#008080'}
                    onMouseLeave={e => e.currentTarget.style.color = 'var(--text-secondary)'}>
                    {label}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom row */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-2 pt-4"
          style={{ borderTop: '1px solid rgba(0,128,128,0.1)' }}>
          <p className="text-xs" style={{ color: 'var(--text-muted)' }}>
            © {new Date().getFullYear()} ShopNova. All rights reserved.
          </p>
          <p className="text-xs" style={{ color: 'var(--text-muted)' }}>
            Made with ♥ for 3D printing enthusiasts
          </p>
        </div>
      </div>
    </footer>
  );
}
