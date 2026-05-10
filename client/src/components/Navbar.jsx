import { useState, useRef, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ShoppingCart, Zap, Shield, User, HeadphonesIcon, LogOut, ChevronDown, Sun, Moon, Search, MapPin, Globe, SlidersHorizontal, Clock, TrendingUp, ShoppingBag } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useTheme } from '../context/ThemeContext';
import { useUserAuth } from '../context/UserAuthContext';

const LANGUAGES = ['English', 'हिन्दी', 'తెలుగు', 'தமிழ்', 'বাংলা', 'मराठी'];

function ProfileDropdown() {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);
  const navigate = useNavigate();
  const { user, logout } = useUserAuth();

  useEffect(() => {
    function handleClick(e) {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false);
    }
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, []);

  if (!user) {
    return (
      <div className="flex items-center gap-2">
        <Link
          to="/login"
          className="px-3 py-1.5 rounded-lg text-xs font-medium transition-all"
          style={{ border: '1px solid rgba(0,128,128,0.3)', color: '#008080' }}
          onMouseEnter={e => e.currentTarget.style.background = 'rgba(0,128,128,0.1)'}
          onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
        >
          Login
        </Link>
        <Link
          to="/register"
          className="px-3 py-1.5 rounded-lg text-xs font-medium text-white btn-gradient"
        >
          Register
        </Link>
      </div>
    );
  }

  const menuItems = [
    { icon: <User size={15} />, label: 'Account', action: () => navigate('/account') },
    { icon: <ShoppingBag size={15} />, label: 'My Orders', action: () => navigate('/account/orders') },
    { icon: <HeadphonesIcon size={15} />, label: 'Customer Service', action: () => navigate('/customer-service') },
    { icon: <Shield size={15} />, label: 'Admin Panel', action: () => navigate('/admin/login') },
    { icon: <LogOut size={15} />, label: 'Sign Out', action: () => { logout(); navigate('/'); }, danger: true },
  ];

  return (
    <div className="relative" ref={ref}>
      <button
        onClick={() => setOpen((o) => !o)}
        className="flex items-center gap-1.5 p-1.5 rounded-full transition-all duration-200"
        style={{ border: '1px solid rgba(0,128,128,0.3)', background: 'transparent' }}
        onMouseEnter={e => e.currentTarget.style.background = 'rgba(0,128,128,0.1)'}
        onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
      >
        <div className="w-7 h-7 rounded-full flex items-center justify-center text-white text-xs font-bold"
          style={{ background: 'linear-gradient(135deg, #008080, #006666)' }}>
          {user.name?.[0]?.toUpperCase() || <User size={14} />}
        </div>
        <ChevronDown size={13} className={`text-slate-400 transition-transform duration-200 ${open ? 'rotate-180' : ''}`} />
      </button>

      {open && (
        <div className="absolute right-0 mt-2 w-52 rounded-xl overflow-hidden z-50"
          style={{ background: 'var(--bg-card)', border: '1px solid var(--border-color)', boxShadow: '0 16px 40px rgba(0,0,0,0.15)' }}>
          <div className="px-4 py-3 border-b" style={{ borderColor: 'var(--border-color)' }}>
            <p className="text-xs" style={{ color: 'var(--text-secondary)' }}>Signed in as</p>
            <p className="text-sm font-semibold truncate" style={{ color: 'var(--text-primary)' }}>{user.name}</p>
            <p className="text-xs truncate mt-0.5" style={{ color: 'var(--text-secondary)' }}>{user.email}</p>
          </div>
          <div className="py-1">
            {menuItems.map(({ icon, label, action, danger }) => (
              <button key={label} onClick={() => { action(); setOpen(false); }}
                className="w-full flex items-center gap-3 px-4 py-2.5 text-sm transition-all duration-150 text-left"
                style={{ color: danger ? '#EF4444' : 'var(--text-primary)' }}
                onMouseEnter={e => e.currentTarget.style.background = 'rgba(0,128,128,0.08)'}
                onMouseLeave={e => e.currentTarget.style.background = 'transparent'}>
                <span style={{ color: danger ? '#EF4444' : '#008080' }}>{icon}</span>
                {label}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

function LanguageDropdown() {
  const [open, setOpen] = useState(false);
  const [selected, setSelected] = useState('English');
  const ref = useRef(null);

  useEffect(() => {
    function handleClick(e) {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false);
    }
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, []);

  return (
    <div className="relative" ref={ref}>
      <button onClick={() => setOpen((o) => !o)}
        className="hidden sm:flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs transition-all"
        style={{ color: 'var(--text-secondary)', border: '1px solid rgba(0,128,128,0.2)' }}
        onMouseEnter={e => e.currentTarget.style.background = 'rgba(0,128,128,0.08)'}
        onMouseLeave={e => e.currentTarget.style.background = 'transparent'}>
        <Globe size={13} />
        <span>{selected}</span>
        <ChevronDown size={11} className={`transition-transform ${open ? 'rotate-180' : ''}`} />
      </button>
      {open && (
        <div className="absolute right-0 mt-1.5 w-36 rounded-xl overflow-hidden z-50"
          style={{ background: 'var(--bg-card)', border: '1px solid rgba(0,128,128,0.2)', boxShadow: '0 12px 32px rgba(0,0,0,0.3)' }}>
          {LANGUAGES.map((lang) => (
            <button key={lang} onClick={() => { setSelected(lang); setOpen(false); }}
              className="w-full text-left px-4 py-2 text-xs transition-all"
              style={{ color: selected === lang ? '#008080' : 'var(--text-secondary)', fontWeight: selected === lang ? 600 : 400 }}
              onMouseEnter={e => e.currentTarget.style.background = 'rgba(0,128,128,0.08)'}
              onMouseLeave={e => e.currentTarget.style.background = 'transparent'}>
              {lang}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

const PRICE_RANGES = [
  { label: 'Any Price', min: 0, max: Infinity },
  { label: 'Under ₹199', min: 0, max: 199 },
  { label: '₹200 – ₹499', min: 200, max: 499 },
  { label: '₹500 – ₹999', min: 500, max: 999 },
  { label: '₹1000 – ₹2999', min: 1000, max: 2999 },
  { label: '₹3000+', min: 3000, max: Infinity },
];

const SORT_OPTIONS = [
  { label: 'Relevance', value: 'relevance' },
  { label: 'Price: Low to High', value: 'price_asc' },
  { label: 'Price: High to Low', value: 'price_desc' },
  { label: 'Newest First', value: 'newest' },
  { label: 'Top Rated', value: 'rating' },
];

function FiltersDropdown({ filters, onFiltersChange }) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    function handleClick(e) {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false);
    }
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, []);

  const activeCount = [
    filters.priceRange !== 0,
    filters.minRating > 0,
    filters.inStockOnly,
    filters.sortBy !== 'relevance',
  ].filter(Boolean).length;

  function reset() {
    onFiltersChange({ priceRange: 0, minRating: 0, inStockOnly: false, sortBy: 'relevance' });
  }

  return (
    <div className="relative" ref={ref}>
      <button
        onClick={() => setOpen(o => !o)}
        className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-all"
        style={{
          border: `1px solid ${activeCount > 0 ? '#008080' : 'rgba(0,128,128,0.25)'}`,
          color: activeCount > 0 ? '#008080' : 'var(--text-secondary)',
          background: activeCount > 0 ? 'rgba(0,128,128,0.08)' : 'transparent',
        }}
      >
        <SlidersHorizontal size={13} />
        <span>Filters</span>
        {activeCount > 0 && (
          <span className="w-4 h-4 rounded-full text-white text-xs flex items-center justify-center font-bold"
            style={{ background: '#008080', fontSize: '10px' }}>
            {activeCount}
          </span>
        )}
        <ChevronDown size={11} className={`transition-transform ${open ? 'rotate-180' : ''}`} />
      </button>

      {open && (
        <div className="absolute right-0 mt-2 w-72 rounded-2xl z-50 overflow-hidden"
          style={{ background: 'var(--bg-card)', border: '1px solid var(--border-color)', boxShadow: '0 20px 48px rgba(0,0,0,0.25)' }}>

          {/* Header */}
          <div className="flex items-center justify-between px-4 py-3 border-b" style={{ borderColor: 'var(--border-color)' }}>
            <span className="text-sm font-semibold text-snow">Filters & Sort</span>
            {activeCount > 0 && (
              <button onClick={reset} className="text-xs font-medium transition-opacity hover:opacity-70" style={{ color: '#008080' }}>
                Reset all
              </button>
            )}
          </div>

          <div className="p-4 flex flex-col gap-5">
            {/* Sort by */}
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider mb-2" style={{ color: 'var(--text-muted)' }}>Sort By</p>
              <div className="flex flex-col gap-1">
                {SORT_OPTIONS.map(({ label, value }) => (
                  <button key={value}
                    onClick={() => onFiltersChange({ ...filters, sortBy: value })}
                    className="flex items-center justify-between px-3 py-2 rounded-lg text-sm text-left transition-all"
                    style={{
                      background: filters.sortBy === value ? 'rgba(0,128,128,0.1)' : 'transparent',
                      color: filters.sortBy === value ? '#008080' : 'var(--text-secondary)',
                    }}>
                    <span>{label}</span>
                    {filters.sortBy === value && (
                      <span className="w-2 h-2 rounded-full" style={{ background: '#008080' }} />
                    )}
                  </button>
                ))}
              </div>
            </div>

            {/* Price range */}
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider mb-2" style={{ color: 'var(--text-muted)' }}>Price Range</p>
              <div className="flex flex-col gap-1">
                {PRICE_RANGES.map(({ label }, i) => (
                  <button key={label}
                    onClick={() => onFiltersChange({ ...filters, priceRange: i })}
                    className="flex items-center justify-between px-3 py-2 rounded-lg text-sm text-left transition-all"
                    style={{
                      background: filters.priceRange === i ? 'rgba(0,128,128,0.1)' : 'transparent',
                      color: filters.priceRange === i ? '#008080' : 'var(--text-secondary)',
                    }}>
                    <span>{label}</span>
                    {filters.priceRange === i && (
                      <span className="w-2 h-2 rounded-full" style={{ background: '#008080' }} />
                    )}
                  </button>
                ))}
              </div>
            </div>

            {/* Min rating */}
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider mb-2" style={{ color: 'var(--text-muted)' }}>Min Rating</p>
              <div className="flex gap-2">
                {[0, 3, 3.5, 4, 4.5].map((r) => (
                  <button key={r}
                    onClick={() => onFiltersChange({ ...filters, minRating: r })}
                    className="flex-1 py-1.5 rounded-lg text-xs font-medium transition-all"
                    style={{
                      background: filters.minRating === r ? '#008080' : 'rgba(0,128,128,0.08)',
                      color: filters.minRating === r ? '#fff' : 'var(--text-secondary)',
                      border: `1px solid ${filters.minRating === r ? '#008080' : 'rgba(0,128,128,0.15)'}`,
                    }}>
                    {r === 0 ? 'All' : `${r}★`}
                  </button>
                ))}
              </div>
            </div>

            {/* In stock toggle */}
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-snow">In Stock Only</p>
                <p className="text-xs" style={{ color: 'var(--text-muted)' }}>Hide out-of-stock items</p>
              </div>
              <button
                onClick={() => onFiltersChange({ ...filters, inStockOnly: !filters.inStockOnly })}
                className="relative w-10 h-5 rounded-full transition-all duration-200 flex-shrink-0"
                style={{ background: filters.inStockOnly ? '#008080' : 'rgba(0,128,128,0.2)' }}>
                <span className="absolute top-0.5 w-4 h-4 rounded-full bg-white shadow transition-all duration-200"
                  style={{ left: filters.inStockOnly ? '22px' : '2px' }} />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

const NAV_CATEGORIES = [
  'Popular', '3D Prints', 'Keychains', 'Figurines', 'Home Decor',
  'Electronics', 'Fashion', 'Beauty & Health', 'Sports', 'Toys & Kids', 'Bags',
];

function categorySlug(cat) {
  return cat.toLowerCase().replace(/&/g, 'and').replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, '');
}

export default function Navbar({ onSearch, activeCategory, onCategoryChange, filters, onFiltersChange }) {
  const { totalItems } = useCart();
  const { dark, toggle } = useTheme();
  const navigate = useNavigate();
  const [searchVal, setSearchVal] = useState('');
  const [address] = useState('Hyderabad, TS');
  const [searchFocused, setSearchFocused] = useState(false);
  const [recentSearches, setRecentSearches] = useState(['Pikachu keychain', '3D prints', 'Dragon figurine']);
  const searchRef = useRef(null);

  const POPULAR = ['Keychains', '3D Prints', 'Figurines', 'Home Decor', 'Electronics', 'Fashion'];

  function handleSearch(e) {
    e.preventDefault();
    if (!searchVal.trim()) return;
    setRecentSearches(prev => [searchVal, ...prev.filter(s => s !== searchVal)].slice(0, 5));
    if (onSearch) onSearch(searchVal);
    setSearchFocused(false);
  }

  function applySearch(term) {
    setSearchVal(term);
    setRecentSearches(prev => [term, ...prev.filter(s => s !== term)].slice(0, 5));
    if (onSearch) onSearch(term);
    setSearchFocused(false);
  }

  // Close dropdown on outside click
  useEffect(() => {
    function handler(e) {
      if (searchRef.current && !searchRef.current.contains(e.target)) setSearchFocused(false);
    }
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  return (
    <nav className="sticky top-0 z-50 w-full"
      style={{ background: 'rgba(255,255,255,0.1)', backdropFilter: 'blur(20px)', WebkitBackdropFilter: 'blur(20px)', borderBottom: '1px solid rgba(0,128,128,0.15)', boxShadow: '0 4px 24px rgba(0,0,0,0.08)' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-3 h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 flex-shrink-0">
            <Zap size={22} style={{ color: '#008080' }} />
            <span className="text-xl font-bold gradient-text hidden sm:block" style={{ fontFamily: 'Sora, sans-serif' }}>ShopNova</span>
          </Link>

          {/* Address */}
          <button className="hidden md:flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs flex-shrink-0 transition-all"
            style={{ color: 'var(--text-secondary)', border: '1px solid rgba(0,128,128,0.2)' }}
            onMouseEnter={e => e.currentTarget.style.background = 'rgba(0,128,128,0.08)'}
            onMouseLeave={e => e.currentTarget.style.background = 'transparent'}>
            <MapPin size={13} style={{ color: '#008080' }} />
            <span className="max-w-[100px] truncate">{address}</span>
          </button>

          {/* Search bar */}
          <form onSubmit={handleSearch} className="flex-1 flex items-center gap-2 min-w-0">
            <div className="relative flex-1" ref={searchRef}>
              <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500 pointer-events-none" style={{ zIndex: 1 }} />
              <input
                type="text"
                value={searchVal}
                onChange={e => { setSearchVal(e.target.value); if (onSearch) onSearch(e.target.value); }}
                onFocus={() => setSearchFocused(true)}
                placeholder="Search products..."
                className="w-full pl-9 pr-4 py-2 rounded-xl text-sm outline-none transition-all"
                style={{
                  background: 'var(--bg-input)',
                  border: `1px solid ${searchFocused ? '#008080' : 'rgba(0,128,128,0.25)'}`,
                  color: 'var(--text-primary)',
                }}
              />

              {/* Search dropdown */}
              {searchFocused && (
                <div className="absolute top-full left-0 right-0 mt-2 rounded-2xl overflow-hidden z-50"
                  style={{ background: 'var(--bg-card)', border: '1px solid rgba(0,128,128,0.2)', boxShadow: '0 8px 32px rgba(0,0,0,0.15)' }}>

                  {/* Recent searches */}
                  {recentSearches.length > 0 && (
                    <div className="p-3">
                      <div className="flex items-center justify-between mb-2">
                        <p className="text-xs font-bold uppercase tracking-wider" style={{ color: 'var(--text-secondary)' }}>Recent</p>
                        <button type="button" onClick={() => setRecentSearches([])}
                          className="text-xs" style={{ color: '#008080' }}>Clear</button>
                      </div>
                      {recentSearches.map(term => (
                        <button key={term} type="button" onClick={() => applySearch(term)}
                          className="w-full flex items-center gap-2.5 px-2 py-1.5 rounded-lg text-left transition-all hover:bg-opacity-50 text-sm"
                          style={{ color: 'var(--text-primary)' }}
                          onMouseEnter={e => e.currentTarget.style.background = 'rgba(0,128,128,0.08)'}
                          onMouseLeave={e => e.currentTarget.style.background = 'transparent'}>
                          <Clock size={13} style={{ color: 'var(--text-secondary)', flexShrink: 0 }} />
                          {term}
                        </button>
                      ))}
                    </div>
                  )}

                  {/* Divider */}
                  {recentSearches.length > 0 && (
                    <div style={{ height: 1, background: 'rgba(0,128,128,0.1)' }} />
                  )}

                  {/* Popular searches */}
                  <div className="p-3">
                    <p className="text-xs font-bold uppercase tracking-wider mb-2" style={{ color: 'var(--text-secondary)' }}>Popular</p>
                    <div className="flex flex-wrap gap-2">
                      {POPULAR.map(term => (
                        <button key={term} type="button" onClick={() => applySearch(term)}
                          className="flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium transition-all"
                          style={{ background: 'rgba(0,128,128,0.1)', color: '#008080', border: '1px solid rgba(0,128,128,0.2)' }}
                          onMouseEnter={e => e.currentTarget.style.background = 'rgba(0,128,128,0.2)'}
                          onMouseLeave={e => e.currentTarget.style.background = 'rgba(0,128,128,0.1)'}>
                          <TrendingUp size={11} /> {term}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>
            {filters && onFiltersChange && (
              <FiltersDropdown filters={filters} onFiltersChange={onFiltersChange} />
            )}
          </form>

          {/* Right side */}
          <div className="flex items-center gap-2 flex-shrink-0">
            {/* Dark/Light toggle */}
            <button onClick={toggle}
              className="w-9 h-9 rounded-full flex items-center justify-center transition-all duration-200"
              style={{ border: '1px solid rgba(0,128,128,0.25)' }}
              onMouseEnter={e => e.currentTarget.style.background = 'rgba(0,128,128,0.1)'}
              onMouseLeave={e => e.currentTarget.style.background = 'transparent'}>
              {dark ? <Sun size={16} className="text-amber-400" /> : <Moon size={16} style={{ color: '#008080' }} />}
            </button>

            {/* Cart */}
            <Link to="/cart" className="relative p-2 transition-colors duration-200" style={{ color: '#008080' }}>
              <ShoppingCart size={22} />
              {totalItems > 0 && (
                <span className="absolute -top-1 -right-1 text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center"
                  style={{ background: '#008080' }}>
                  {totalItems > 99 ? '99+' : totalItems}
                </span>
              )}
            </Link>

            <ProfileDropdown />
          </div>
        </div>
      </div>

      {/* Category strip */}
      <div style={{ borderTop: '1px solid rgba(0,128,128,0.1)' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-1 overflow-x-auto scrollbar-hide">
            {NAV_CATEGORIES.map((cat) => {
              const active = activeCategory === cat;
              return (
                <button
                  key={cat}
                  onClick={() => {
                    if (cat === 'Popular' || cat === 'All') {
                      navigate('/');
                    } else {
                      navigate(`/category/${categorySlug(cat)}`);
                    }
                    if (onCategoryChange) onCategoryChange(cat);
                  }}
                  className="flex-shrink-0 px-3.5 py-2.5 text-xs font-medium transition-all duration-150 relative whitespace-nowrap"
                  style={{ color: active ? '#008080' : 'var(--text-secondary)' }}
                >
                  {cat}
                  {active && (
                    <span className="absolute bottom-0 left-0 right-0 h-0.5 rounded-full"
                      style={{ background: 'linear-gradient(90deg, #008080, #00b3b3)' }} />
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </nav>
  );
}
