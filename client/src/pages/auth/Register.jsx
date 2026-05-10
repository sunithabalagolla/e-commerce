import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Zap, User, Mail, Lock, Eye, EyeOff } from 'lucide-react';
import { useUserAuth } from '../../context/UserAuthContext';

function Field({ label, icon, type, value, onChange, placeholder, extra }) {
  const [show, setShow] = useState(false);
  const isPassword = type === 'password';
  const inputType = isPassword ? (show ? 'text' : 'password') : type;

  return (
    <div>
      <label className="block text-xs text-slate-400 mb-1.5">{label}</label>
      <div className="relative">
        <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500 pointer-events-none">
          {icon}
        </span>
        <input
          type={inputType}
          required
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          className="w-full pl-9 pr-10 py-2.5 rounded-lg text-snow text-sm outline-none transition-all"
          style={{ background: 'var(--bg-primary)', border: '1px solid rgba(0,128,128,0.2)' }}
          onFocus={e => (e.target.style.borderColor = '#008080')}
          onBlur={e => (e.target.style.borderColor = 'rgba(0,128,128,0.2)')}
          {...extra}
        />
        {isPassword && (
          <button
            type="button"
            onClick={() => setShow(v => !v)}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-300 transition-colors"
          >
            {show ? <EyeOff size={15} /> : <Eye size={15} />}
          </button>
        )}
      </div>
    </div>
  );
}

export default function Register() {
  const { register, loading } = useUserAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: '', email: '', password: '' });

  function set(key) {
    return e => setForm(f => ({ ...f, [key]: e.target.value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    try {
      await register(form.name, form.email, form.password);
      navigate(`/verify-otp?email=${encodeURIComponent(form.email)}`);
    } catch {}
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-4" style={{ background: 'var(--bg-primary)' }}>
      <div className="w-full max-w-md">
        <Link to="/" className="flex items-center justify-center gap-2 mb-8">
          <Zap size={28} style={{ color: '#008080' }} />
          <span className="text-2xl font-bold gradient-text" style={{ fontFamily: 'Sora, sans-serif' }}>ShopNova</span>
        </Link>

        <div className="rounded-2xl p-8" style={{ background: 'var(--bg-card)', border: '1px solid rgba(0,128,128,0.2)' }}>
          <h1 className="text-xl font-bold text-snow mb-1" style={{ fontFamily: 'Sora, sans-serif' }}>Create account</h1>
          <p className="text-sm text-slate-400 mb-6">Join ShopNova to start shopping</p>

          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <Field
              label="Full Name"
              icon={<User size={15} />}
              type="text"
              value={form.name}
              onChange={set('name')}
              placeholder="Your name"
            />
            <Field
              label="Email"
              icon={<Mail size={15} />}
              type="email"
              value={form.email}
              onChange={set('email')}
              placeholder="you@email.com"
            />
            <Field
              label="Password"
              icon={<Lock size={15} />}
              type="password"
              value={form.password}
              onChange={set('password')}
              placeholder="Min. 6 characters"
              extra={{ minLength: 6 }}
            />

            <button
              type="submit"
              disabled={loading}
              className="btn-gradient w-full py-2.5 rounded-lg text-white font-semibold text-sm mt-2 disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {loading ? 'Creating account…' : 'Create Account'}
            </button>
          </form>

          <p className="text-center text-sm text-slate-400 mt-6">
            Already have an account?{' '}
            <Link to="/login" className="font-medium hover:underline" style={{ color: '#008080' }}>Login</Link>
          </p>
        </div>
      </div>
    </div>
  );
}
