import { useState, useRef } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { Zap, MailCheck } from 'lucide-react';
import toast from 'react-hot-toast';
import { useUserAuth } from '../../context/UserAuthContext';
import api from '../../utils/api';

export default function VerifyOTP() {
  const { verifyOTP, loading } = useUserAuth();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const email = searchParams.get('email') || '';

  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const [resending, setResending] = useState(false);
  const inputRefs = useRef([]);

  function handleChange(i, val) {
    if (!/^\d?$/.test(val)) return;
    const next = [...otp];
    next[i] = val;
    setOtp(next);
    if (val && i < 5) inputRefs.current[i + 1]?.focus();
  }

  function handleKeyDown(i, e) {
    if (e.key === 'Backspace' && !otp[i] && i > 0) {
      inputRefs.current[i - 1]?.focus();
    }
  }

  function handlePaste(e) {
    e.preventDefault();
    const text = e.clipboardData.getData('text').replace(/\D/g, '').slice(0, 6);
    if (!text) return;
    const next = Array(6).fill('').map((_, i) => text[i] || '');
    setOtp(next);
    inputRefs.current[Math.min(text.length, 5)]?.focus();
  }

  async function handleSubmit(e) {
    e.preventDefault();
    const code = otp.join('');
    if (code.length < 6) { toast.error('Enter all 6 digits'); return; }
    try {
      await verifyOTP(email, code);
      toast.success('Email verified! Please login.');
      navigate('/login');
    } catch {}
  }

  async function handleResend() {
    setResending(true);
    try {
      await api.post('/api/users/send-otp', { email });
      toast.success('OTP resent!');
      setOtp(['', '', '', '', '', '']);
      inputRefs.current[0]?.focus();
    } catch {} finally {
      setResending(false);
    }
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-4" style={{ background: 'var(--bg-primary)' }}>
      <div className="w-full max-w-md">
        <Link to="/" className="flex items-center justify-center gap-2 mb-8">
          <Zap size={28} style={{ color: '#008080' }} />
          <span className="text-2xl font-bold gradient-text" style={{ fontFamily: 'Sora, sans-serif' }}>ShopNova</span>
        </Link>

        <div className="rounded-2xl p-8 text-center" style={{ background: 'var(--bg-card)', border: '1px solid rgba(0,128,128,0.2)' }}>
          <div className="w-14 h-14 rounded-full flex items-center justify-center mx-auto mb-4"
            style={{ background: 'rgba(0,128,128,0.1)', border: '1px solid rgba(0,128,128,0.3)' }}>
            <MailCheck size={26} style={{ color: '#008080' }} />
          </div>

          <h1 className="text-xl font-bold text-snow mb-1" style={{ fontFamily: 'Sora, sans-serif' }}>Verify your email</h1>
          <p className="text-sm text-slate-400 mb-1">OTP sent to</p>
          <p className="text-sm font-semibold mb-6" style={{ color: '#008080' }}>{email || '—'}</p>

          <form onSubmit={handleSubmit}>
            <div className="flex gap-2 justify-center mb-6" onPaste={handlePaste}>
              {otp.map((digit, i) => (
                <input
                  key={i}
                  ref={el => (inputRefs.current[i] = el)}
                  type="text"
                  inputMode="numeric"
                  maxLength={1}
                  value={digit}
                  onChange={e => handleChange(i, e.target.value)}
                  onKeyDown={e => handleKeyDown(i, e)}
                  className="w-11 h-12 text-center text-lg font-bold text-snow rounded-xl outline-none transition-all"
                  style={{
                    background: 'var(--bg-primary)',
                    border: digit ? '2px solid #008080' : '1px solid rgba(0,128,128,0.25)',
                    fontFamily: 'JetBrains Mono, monospace',
                  }}
                  onFocus={e => (e.target.style.borderColor = '#008080')}
                  onBlur={e => (e.target.style.borderColor = digit ? '#008080' : 'rgba(0,128,128,0.25)')}
                />
              ))}
            </div>

            <button
              type="submit"
              disabled={loading}
              className="btn-gradient w-full py-2.5 rounded-lg text-white font-semibold text-sm disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {loading ? 'Verifying…' : 'Verify OTP'}
            </button>
          </form>

          <p className="text-sm text-slate-400 mt-5">
            Didn't receive it?{' '}
            <button
              onClick={handleResend}
              disabled={resending}
              className="font-medium hover:underline disabled:opacity-50"
              style={{ color: '#008080' }}
            >
              {resending ? 'Sending…' : 'Resend OTP'}
            </button>
          </p>
          <p className="text-xs text-slate-500 mt-2">Expires in 5 min · Max 3 attempts</p>

          <p className="text-center text-sm text-slate-400 mt-4">
            <Link to="/register" className="hover:underline" style={{ color: '#008080' }}>Back to Register</Link>
          </p>
        </div>
      </div>
    </div>
  );
}
