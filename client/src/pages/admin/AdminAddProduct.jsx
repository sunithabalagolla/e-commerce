import { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { Upload, X, ImageIcon, ArrowLeft } from 'lucide-react';
import toast from 'react-hot-toast';
import api from '../../utils/adminApi';
import AdminLayout from './AdminLayout';

const CATEGORIES = [
  '3D Prints', 'Keychains', 'Figurines', 'Toys & Kids',
  'Electronics', 'Fashion', 'Home Decor', 'Sports', 'Beauty & Health', 'Bags',
];

function Field({ label, required, children }) {
  return (
    <div>
      <label className="block text-xs font-medium text-slate-400 mb-1.5 uppercase tracking-wide">
        {label}{required && <span className="text-red-400 ml-0.5">*</span>}
      </label>
      {children}
    </div>
  );
}

const inputCls = 'w-full px-4 py-2.5 rounded-xl bg-slate-800 border border-slate-700 text-white text-sm placeholder-slate-500 outline-none focus:border-[#00b4d8] focus:ring-1 focus:ring-[#00b4d8]/30 transition-all';

export default function AdminAddProduct() {
  const navigate = useNavigate();
  const fileRef = useRef(null);
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({ name: '', description: '', price: '', stock: '', category: '' });
  const [imageFile, setImageFile] = useState(null);
  const [preview, setPreview] = useState(null);
  const [dragging, setDragging] = useState(false);

  function handleFile(file) {
    if (!file) return;
    setImageFile(file);
    setPreview(URL.createObjectURL(file));
  }

  function handleDrop(e) {
    e.preventDefault();
    setDragging(false);
    const file = e.dataTransfer.files[0];
    if (file && file.type.startsWith('image/')) handleFile(file);
  }

  async function handleSubmit(e) {
    e.preventDefault();
    if (!form.name || !form.price || !form.category) {
      toast.error('Name, price, and category are required');
      return;
    }
    setLoading(true);
    try {
      const fd = new FormData();
      fd.append('name', form.name);
      fd.append('description', form.description);
      fd.append('price', form.price);
      fd.append('stock', form.stock || '0');
      fd.append('category', form.category);
      if (imageFile) fd.append('image', imageFile);

      await api.post('/api/products', fd, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      toast.success('Product added');
      navigate('/admin/products');
    } finally {
      setLoading(false);
    }
  }

  return (
    <AdminLayout>
      <div className="p-8 max-w-2xl">
        {/* Header */}
        <div className="mb-8">
          <button
            onClick={() => navigate('/admin/products')}
            className="flex items-center gap-1.5 text-slate-500 hover:text-slate-300 text-sm mb-4 transition-colors"
          >
            <ArrowLeft size={14} /> Back to Products
          </button>
          <h1 className="text-2xl font-bold text-white" style={{ fontFamily: 'Sora, sans-serif' }}>
            Add Product
          </h1>
          <p className="text-slate-500 text-sm mt-0.5">Fill in the details for the new product</p>
        </div>

        <div className="bg-[#0f172a] rounded-2xl border border-slate-800 p-6">
          <form onSubmit={handleSubmit} className="flex flex-col gap-5">
            <Field label="Product Name" required>
              <input
                type="text"
                value={form.name}
                onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                className={inputCls}
                placeholder="e.g. Wireless Headphones"
              />
            </Field>

            <Field label="Description">
              <textarea
                rows={4}
                value={form.description}
                onChange={(e) => setForm((f) => ({ ...f, description: e.target.value }))}
                className={`${inputCls} resize-none`}
                placeholder="Product description…"
              />
            </Field>

            <div className="grid grid-cols-3 gap-4">
              <Field label="Price (₹)" required>
                <input
                  type="number"
                  min="0"
                  step="0.01"
                  value={form.price}
                  onChange={(e) => setForm((f) => ({ ...f, price: e.target.value }))}
                  className={inputCls}
                  placeholder="999"
                />
              </Field>
              <Field label="Stock" required>
                <input
                  type="number"
                  min="0"
                  step="1"
                  value={form.stock}
                  onChange={(e) => setForm((f) => ({ ...f, stock: e.target.value }))}
                  className={inputCls}
                  placeholder="50"
                />
              </Field>
              <Field label="Category" required>
                <select
                  value={form.category}
                  onChange={(e) => setForm((f) => ({ ...f, category: e.target.value }))}
                  className={inputCls}
                >
                  <option value="">Select…</option>
                  {CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
                </select>
              </Field>
            </div>

            <Field label="Product Image">
              <div
                onDragOver={(e) => { e.preventDefault(); setDragging(true); }}
                onDragLeave={() => setDragging(false)}
                onDrop={handleDrop}
                onClick={() => fileRef.current?.click()}
                className={`relative rounded-xl border-2 border-dashed cursor-pointer transition-all duration-200 flex flex-col items-center justify-center gap-3 py-8 ${
                  dragging ? 'border-[#00b4d8] bg-[#00b4d8]/5' : 'border-slate-700 hover:border-slate-600 bg-slate-800/40'
                }`}
              >
                {preview ? (
                  <>
                    <img src={preview} alt="preview" className="w-24 h-24 object-cover rounded-xl" />
                    <p className="text-xs text-slate-400">{imageFile?.name} ({(imageFile?.size / 1024).toFixed(1)} KB)</p>
                    <button
                      type="button"
                      onClick={(e) => { e.stopPropagation(); setImageFile(null); setPreview(null); }}
                      className="absolute top-2 right-2 p-1 rounded-full bg-slate-700 hover:bg-slate-600 text-slate-400 hover:text-red-400 transition-colors"
                    >
                      <X size={14} />
                    </button>
                  </>
                ) : (
                  <>
                    <div className="w-12 h-12 rounded-xl bg-slate-700 flex items-center justify-center">
                      <ImageIcon size={22} className="text-slate-500" />
                    </div>
                    <div className="text-center">
                      <p className="text-sm text-slate-400">Drag & drop or <span className="text-[#00b4d8]">browse</span></p>
                      <p className="text-xs text-slate-600 mt-0.5">PNG, JPG, WEBP up to 5MB</p>
                    </div>
                  </>
                )}
              </div>
              <input
                ref={fileRef}
                type="file"
                accept="image/*"
                className="hidden"
                onChange={(e) => handleFile(e.target.files[0])}
              />
            </Field>

            <div className="flex gap-3 pt-2 border-t border-slate-800">
              <button
                type="submit"
                disabled={loading}
                className="flex-1 py-3 rounded-xl text-white font-semibold flex items-center justify-center gap-2 disabled:opacity-60 disabled:cursor-not-allowed bg-gradient-to-r from-[#00b4d8] to-[#0077b6] hover:opacity-90 shadow-lg shadow-[#00b4d8]/20 transition-opacity"
              >
                {loading ? (
                  <div className="w-5 h-5 rounded-full border-2 border-white/20 border-t-white animate-spin" />
                ) : (
                  <><Upload size={16} /> Add Product</>
                )}
              </button>
              <button
                type="button"
                onClick={() => navigate('/admin/products')}
                className="flex-1 py-3 rounded-xl border border-slate-700 text-slate-400 hover:text-white hover:border-slate-600 transition-all font-medium"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      </div>
    </AdminLayout>
  );
}
