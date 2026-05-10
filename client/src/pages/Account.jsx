import { Link } from 'react-router-dom';
import { User, Package, Heart, RefreshCw, HelpCircle, Settings, ChevronRight } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const MENU_ITEMS = [
  { icon: <User size={20} />,       label: 'Profile',           desc: 'Manage your personal information',        color: '#008080', link: '/account/profile'   },
  { icon: <Package size={20} />,    label: 'Your Orders',       desc: 'Track, return or buy again',              color: '#00b3b3', link: '/account/orders'    },
  { icon: <Heart size={20} />,      label: 'Your Wishlist',     desc: 'Items you saved for later',               color: '#F43F5E', link: '/account/wishlist'  },
  { icon: <RefreshCw size={20} />,  label: 'Refunds & Returns', desc: 'Check refund status or request a return', color: '#F59E0B', link: '/account/refunds'   },
  { icon: <HelpCircle size={20} />, label: 'Help & Support',    desc: 'Get help with your orders',               color: '#006666', link: '/customer-service'  },
  { icon: <Settings size={20} />,   label: 'Settings',          desc: 'Notifications, privacy & more',           color: '#64748B', link: '/account/settings'  },
];

export default function Account() {
  return (
    <div className="min-h-screen flex flex-col" style={{ background: 'var(--bg-primary)' }}>
      <Navbar />
      <main className="flex-1 max-w-4xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-10">
        <h1 className="text-2xl font-bold mb-8" style={{ fontFamily: 'Sora, sans-serif', color: 'var(--text-primary)' }}>
          My Account
        </h1>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {MENU_ITEMS.map(({ icon, label, desc, color, link }) => (
            <Link key={label} to={link}
              className="flex items-center gap-4 p-5 rounded-2xl transition-all duration-200 hover:scale-[1.02]"
              style={{ background: 'var(--bg-card)', border: '1px solid rgba(0,128,128,0.15)', textDecoration: 'none' }}>
              <div className="w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0"
                style={{ background: `${color}18`, color }}>
                {icon}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold" style={{ color: 'var(--text-primary)' }}>{label}</p>
                <p className="text-xs truncate" style={{ color: 'var(--text-secondary)' }}>{desc}</p>
              </div>
              <ChevronRight size={16} style={{ color: 'var(--text-secondary)', flexShrink: 0 }} />
            </Link>
          ))}
        </div>
      </main>
      <Footer />
    </div>
  );
}
