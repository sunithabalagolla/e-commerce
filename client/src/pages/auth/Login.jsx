import { useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { Zap, Mail, Lock, Eye, EyeOff } from 'lucide-react';
import { useUserAuth } from '../../context/UserAuthContext';

export default function Login() {
  const { login, loading } = useUserAuth();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const redirectTo = searchParams.get('redirect') || '/';

  const [form, setForm] = useState({ email: '', password: '' });
  const [showPwd, setShowPwd] = useState(false);

  function set(key) {
    return e => setForm(f => ({ ...f, [key]: e.target.value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    try {
      await login(form.email, form.password);
      navigate(redirectTo, { replace: true });
    } catch {}
  }

  const inputStyle = {
    background: 'var(--bg-primary)',
    border: '1px solid rgba(0,128,128,0.2)',
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-4" style={{ background: 'var(--bg-primary)' }}>
      <div className="w-full max-w-md">
        <Link to="/" className="flex items-center justify-center gap-2 mb-8">
          <Zap size={28} style={{ color: '#008080' }} />
          <span className="text-2xl font-bold gradient-text" style={{ fontFamily: 'Sora, sans-serif' }}>ShopNova</span>
        </Link>

        <div className="rounded-2xl p-8" style={{ background: 'var(--bg-card)', border: '1px solid rgba(0,128,128,0.2)' }}>
          <h1 className="text-xl font-bold text-snow mb-1" style={{ fontFamily: 'Sora, sans-serif' }}>Welcome back</h1>
          <p className="text-sm text-slate-400 mb-6">Login to your ShopNova account</p>

          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            {/* Email */}
            <div>
              <label className="block text-xs text-slate-400 mb-1.5">Email</label>
              <div className="relative">
                <Mail size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500 pointer-events-none" />
                <input
                  type="email"
                  required
                  value={form.email}
                  onChange={set('email')}
                  placeholder="you@email.com"
                  className="w-full pl-9 pr-4 py-2.5 rounded-lg text-snow text-sm outline-none transition-all"
                  style={inputStyle}
                  onFocus={e => (e.target.style.borderColor = '#008080')}
                  onBlur={e => (e.target.style.borderColor = 'rgba(0,128,128,0.2)')}
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <label className="block text-xs text-slate-400 mb-1.5">Password</label>
              <div className="relative">
                <Lock size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500 pointer-events-none" />
                <input
                  type={showPwd ? 'text' : 'password'}
                  required
                  value={form.password}
                  onChange={set('password')}
                  placeholder="Your password"
                  className="w-full pl-9 pr-10 py-2.5 rounded-lg text-snow text-sm outline-none transition-all"
                  style={inputStyle}
                  onFocus={e => (e.target.style.borderColor = '#008080')}
                  onBlur={e => (e.target.style.borderColor = 'rgba(0,128,128,0.2)')}
                />
                <button
                  type="button"
                  onClick={() => setShowPwd(v => !v)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-300 transition-colors"
                >
                  {showPwd ? <EyeOff size={15} /> : <Eye size={15} />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="btn-gradient w-full py-2.5 rounded-lg text-white font-semibold text-sm mt-2 disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {loading ? 'Logging in…' : 'Login'}
            </button>
          </form>

          <p className="text-center text-sm text-slate-400 mt-6">
            Don't have an account?{' '}
            <Link to="/register" className="font-medium hover:underline" style={{ color: '#008080' }}>Register</Link>
          </p>
        </div>
      </div>
    </div>
  );
}
