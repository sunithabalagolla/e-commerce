import { useState } from 'react';
import { User, Mail, Phone, MapPin } from 'lucide-react';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';

export default function ProfilePage() {
  const [editMode, setEditMode] = useState(false);
  const [profile, setProfile] = useState({ name: 'Guest User', email: 'guest@example.com', phone: '', address: '' });

  const fields = [
    { key: 'name',    label: 'Full Name', icon: <User size={14} /> },
    { key: 'email',   label: 'Email',     icon: <Mail size={14} /> },
    { key: 'phone',   label: 'Phone',     icon: <Phone size={14} /> },
    { key: 'address', label: 'Address',   icon: <MapPin size={14} /> },
  ];

  return (
    <div className="min-h-screen flex flex-col" style={{ background: 'var(--bg-primary)' }}>
      <Navbar />
      <main className="flex-1 max-w-2xl mx-auto w-full px-4 sm:px-6 py-10">
        <h1 className="text-2xl font-bold mb-8" style={{ fontFamily: 'Sora, sans-serif', color: 'var(--text-primary)' }}>Profile</h1>

        <div className="rounded-2xl p-6" style={{ background: 'var(--bg-card)', border: '1px solid rgba(0,128,128,0.2)' }}>
          {/* Avatar */}
          <div className="flex items-center gap-4 mb-6">
            <div className="w-16 h-16 rounded-full flex items-center justify-center"
              style={{ background: 'linear-gradient(135deg, #008080, #006666)' }}>
              <User size={28} className="text-white" />
            </div>
            <div>
              <p className="text-lg font-bold" style={{ color: 'var(--text-primary)' }}>{profile.name}</p>
              <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>{profile.email}</p>
            </div>
          </div>

          {editMode ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {fields.map(({ key, label, icon }) => (
                <div key={key}>
                  <label className="text-xs mb-1 flex items-center gap-1" style={{ color: 'var(--text-secondary)' }}>
                    {icon} {label}
                  </label>
                  <input value={profile[key]} onChange={e => setProfile(p => ({ ...p, [key]: e.target.value }))}
                    className="w-full px-3 py-2 rounded-lg text-sm outline-none"
                    style={{ background: 'var(--bg-primary)', border: '1px solid rgba(0,128,128,0.3)', color: 'var(--text-primary)' }} />
                </div>
              ))}
              <div className="sm:col-span-2 flex gap-2 mt-2">
                <button onClick={() => setEditMode(false)} className="px-6 py-2 rounded-lg text-sm font-semibold text-white"
                  style={{ background: 'linear-gradient(135deg, #008080, #006666)' }}>Save Changes</button>
                <button onClick={() => setEditMode(false)} className="px-6 py-2 rounded-lg text-sm"
                  style={{ background: 'var(--bg-primary)', color: 'var(--text-secondary)' }}>Cancel</button>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {fields.map(({ key, label, icon }) => (
                <div key={key} className="p-4 rounded-xl" style={{ background: 'var(--bg-primary)' }}>
                  <p className="text-xs flex items-center gap-1 mb-1" style={{ color: 'var(--text-secondary)' }}>{icon} {label}</p>
                  <p className="text-sm font-semibold" style={{ color: 'var(--text-primary)' }}>{profile[key] || '—'}</p>
                </div>
              ))}
              <div className="sm:col-span-2 mt-2">
                <button onClick={() => setEditMode(true)} className="px-6 py-2 rounded-lg text-sm font-semibold text-white"
                  style={{ background: 'linear-gradient(135deg, #008080, #006666)' }}>Edit Profile</button>
              </div>
            </div>
          )}
        </div>
      </main>
      <Footer />
    </div>
  );
}
