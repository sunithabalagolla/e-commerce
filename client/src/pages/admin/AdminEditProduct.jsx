import { useState, useEffect, useRef } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Save, Trash2, X, ImageIcon, ArrowLeft } from 'lucide-react';
import toast from 'react-hot-toast';
import api from '../../utils/adminApi';
import AdminLayout from './AdminLayout';
import LoadingSpinner from '../../components/LoadingSpinner';

const CATEGORIES = [
  '3D Prints', 'Keychains', 'Figurines', 'Toys & Kids',
  'Electronics', 'Fashion', 'Home Decor', 'Sports', 'Beauty & Health', 'Bags',
];

function Field({ label, children }) {
  return (
    <div>
      <label className="block text-xs font-medium text-slate-400 mb-1.5 uppercase tracking-wide">
        {label}
      </label>
      {children}
    </div>
  );
}

const inputCls = 'w-full px-4 py-2.5 rounded-xl bg-slate-800 border border-slate-700 text-white text-sm placeholder-slate-500 outline-none focus:border-[#00b4d8] focus:ring-1 focus:ring-[#00b4d8]/30 transition-all';

export default function AdminEditProduct() {
  const { id } = useParams();
  const navigate = useNavigate();
  const fileRef = useRef(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [form, setForm] = useState({ name: '', description: '', price: '', stock: '', category: '' });
  const [currentImage, setCurrentImage] = useState(null);
  const [imageFile, setImageFile] = useState(null);
  const [preview, setPreview] = useState(null);
  const [dragging, setDragging] = useState(false);

  useEffect(() => {
    api.get(`/api/products/${id}`)
      .then(({ data }) => {
        setForm({
          name: data.name,
          description: data.description || '',
          price: data.price,
          stock: data.stock ?? 0,
          category: data.category,
        });
        setCurrentImage(data.image_url);
      })
      .finally(() => setLoading(false));
  }, [id]);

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

  async function handleSave(e) {
    e.preventDefault();
    setSaving(true);
    try {
      const fd = new FormData();
      fd.append('name', form.name);
      fd.append('description', form.description);
      fd.append('price', form.price);
      fd.append('stock', form.stock);
      fd.append('category', form.category);
      if (imageFile) fd.append('image', imageFile);

      await api.put(`/api/products/${id}`, fd, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      toast.success('Product updated');
      navigate('/admin/products');
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete() {
    setDeleting(true);
    try {
      await api.delete(`/api/products/${id}`);
      toast.success('Product deleted');
      navigate('/admin/products');
    } finally {
      setDeleting(false);
    }
  }

  if (loading) return <AdminLayout><LoadingSpinner /></AdminLayout>;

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
            Edit Product
          </h1>
          <p className="text-slate-500 text-sm mt-0.5">Update the product details below</p>
        </div>

        <div className="bg-[#0f172a] rounded-2xl border border-slate-800 p-6">
          <form onSubmit={handleSave} className="flex flex-col gap-5">
            <Field label="Product Name">
              <input
                type="text"
                value={form.name}
                onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                className={inputCls}
                placeholder="Product name"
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
              <Field label="Price (₹)">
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
              <Field label="Stock">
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
              <Field label="Category">
                <select
                  value={form.category}
                  onChange={(e) => setForm((f) => ({ ...f, category: e.target.value }))}
                  className={inputCls}
                >
                  {CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
                </select>
              </Field>
            </div>

            {/* Image */}
            <Field label="Product Image">
              {currentImage && !preview && (
                <div className="mb-3 flex items-center gap-3 p-3 bg-slate-800/60 rounded-xl border border-slate-700/50">
                  <img src={currentImage} alt="current" className="w-14 h-14 object-cover rounded-lg border border-slate-700" />
                  <div>
                    <p className="text-xs text-slate-400 font-medium">Current image</p>
                    <p className="text-xs text-slate-600 mt-0.5">Upload a new image to replace it</p>
                  </div>
                </div>
              )}
              <div
                onDragOver={(e) => { e.preventDefault(); setDragging(true); }}
                onDragLeave={() => setDragging(false)}
                onDrop={handleDrop}
                onClick={() => fileRef.current?.click()}
                className={`relative rounded-xl border-2 border-dashed cursor-pointer transition-all duration-200 flex flex-col items-center justify-center gap-3 py-7 ${
                  dragging ? 'border-[#00b4d8] bg-[#00b4d8]/5' : 'border-slate-700 hover:border-slate-600 bg-slate-800/40'
                }`}
              >
                {preview ? (
                  <>
                    <img src={preview} alt="preview" className="w-20 h-20 object-cover rounded-xl" />
                    <p className="text-xs text-slate-400">{imageFile?.name}</p>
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
                    <div className="w-11 h-11 rounded-xl bg-slate-700 flex items-center justify-center">
                      <ImageIcon size={20} className="text-slate-500" />
                    </div>
                    <div className="text-center">
                      <p className="text-sm text-slate-400">Click or <span className="text-[#00b4d8]">drag</span> to replace</p>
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
                disabled={saving}
                className="flex-1 py-3 rounded-xl text-white font-semibold flex items-center justify-center gap-2 disabled:opacity-60 disabled:cursor-not-allowed bg-gradient-to-r from-[#00b4d8] to-[#0077b6] hover:opacity-90 shadow-lg shadow-[#00b4d8]/20 transition-opacity"
              >
                {saving ? (
                  <div className="w-5 h-5 rounded-full border-2 border-white/20 border-t-white animate-spin" />
                ) : (
                  <><Save size={16} /> Update Product</>
                )}
              </button>
              <button
                type="button"
                onClick={() => setConfirmDelete(true)}
                className="px-5 py-3 rounded-xl bg-red-500/10 text-red-400 border border-red-500/30 hover:bg-red-500/20 font-semibold transition-all flex items-center gap-2"
              >
                <Trash2 size={16} /> Delete
              </button>
            </div>
          </form>
        </div>
      </div>

      {/* Confirm delete modal */}
      {confirmDelete && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm px-4">
          <div className="w-full max-w-sm bg-[#0f172a] rounded-2xl border border-red-500/20 p-6 shadow-2xl">
            <div className="w-12 h-12 rounded-xl bg-red-500/10 flex items-center justify-center mb-4">
              <Trash2 size={22} className="text-red-400" />
            </div>
            <h3 className="text-lg font-bold text-white mb-1">Delete this product?</h3>
            <p className="text-slate-400 text-sm mb-6">
              <span className="text-white font-medium">"{form.name}"</span> will be permanently removed. This cannot be undone.
            </p>
            <div className="flex gap-3">
              <button
                onClick={() => setConfirmDelete(false)}
                className="flex-1 py-2.5 rounded-xl border border-slate-700 text-slate-400 hover:text-white hover:border-slate-600 transition-all text-sm font-medium"
              >
                Cancel
              </button>
              <button
                onClick={handleDelete}
                disabled={deleting}
                className="flex-1 py-2.5 rounded-xl bg-red-500 hover:bg-red-600 text-white font-semibold text-sm transition-all disabled:opacity-60"
              >
                {deleting ? 'Deleting…' : 'Delete'}
              </button>
            </div>
          </div>
        </div>
      )}
    </AdminLayout>
  );
}
