import { useEffect, useState } from 'react';
import { Plus, Pencil, Trash2, X, Upload, Link as LinkIcon } from 'lucide-react';
import toast from 'react-hot-toast';
import api from '../../services/api';
import { useSite } from '../../context/SiteContext';
import { formatINR } from '../../utils/formatters';

const SIZES = ['XS', 'S', 'M', 'L', 'XL', 'XXL'];

const EMPTY_FORM = {
  name: '',
  description: '',
  fabricDetails: '',
  careInstructions: 'Dry clean only. Store in a breathable muslin garment bag.',
  sizingNotes: 'Tailored for a relaxed editorial drape.',
  category: '',
  price: '',
  discountPrice: '',
  images: [],
  sizes: ['XS', 'S', 'M', 'L', 'XL'],
  colors: [{ name: 'Ivory', hex: '#FAF8F5' }],
  isFeatured: false,
  isTrending: false,
  isNewArrival: true,
  isBestseller: false,
};

export default function AdminProducts() {
  const { categories } = useSite();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(EMPTY_FORM);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [imageUrlInput, setImageUrlInput] = useState('');
  const [newColorName, setNewColorName] = useState('');
  const [newColorHex, setNewColorHex] = useState('#B89758');

  const fetchProducts = () => {
    setLoading(true);
    api
      .get('/products', { params: { limit: 100 } })
      .then(({ data }) => setProducts(data.products || []))
      .catch((err) => console.error(err))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const openCreate = () => {
    setEditingId(null);
    setForm({ ...EMPTY_FORM, category: categories[0]?._id || '' });
    setModalOpen(true);
  };

  const openEdit = (p) => {
    setEditingId(p._id);
    setForm({
      name: p.name || '',
      description: p.description || '',
      fabricDetails: p.fabricDetails || '',
      careInstructions: p.careInstructions || '',
      sizingNotes: p.sizingNotes || '',
      category: p.category?._id || p.category || '',
      price: p.price || '',
      discountPrice: p.discountPrice || '',
      images: p.images || [],
      sizes: p.sizes || ['S', 'M', 'L'],
      colors: p.colors || [],
      isFeatured: Boolean(p.isFeatured),
      isTrending: Boolean(p.isTrending),
      isNewArrival: Boolean(p.isNewArrival),
      isBestseller: Boolean(p.isBestseller),
    });
    setModalOpen(true);
  };

  const handleFileUpload = async (e) => {
    const files = Array.from(e.target.files || []);
    if (!files.length) return;
    const fd = new FormData();
    files.forEach((f) => fd.append('images', f));

    setUploading(true);
    try {
      const { data } = await api.post('/products/upload', fd, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      setForm((prev) => ({
        ...prev,
        images: [...prev.images, ...(data.images || [])],
      }));
      toast.success('Images uploaded to Cloudinary');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Upload failed. You can paste an image URL below.');
    } finally {
      setUploading(false);
    }
  };

  const addImageUrl = () => {
    if (!imageUrlInput.trim()) return;
    setForm((prev) => ({
      ...prev,
      images: [...prev.images, { url: imageUrlInput.trim(), alt: prev.name }],
    }));
    setImageUrlInput('');
  };

  const removeImage = (idx) => {
    setForm((prev) => ({
      ...prev,
      images: prev.images.filter((_, i) => i !== idx),
    }));
  };

  const toggleSize = (sz) => {
    setForm((prev) => ({
      ...prev,
      sizes: prev.sizes.includes(sz)
        ? prev.sizes.filter((s) => s !== sz)
        : [...prev.sizes, sz],
    }));
  };

  const addColor = () => {
    if (!newColorName.trim()) return;
    setForm((prev) => ({
      ...prev,
      colors: [...prev.colors, { name: newColorName.trim(), hex: newColorHex }],
    }));
    setNewColorName('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      const payload = {
        ...form,
        price: Number(form.price),
        discountPrice: form.discountPrice ? Number(form.discountPrice) : null,
      };

      if (editingId) {
        await api.put(`/products/${editingId}`, payload);
        toast.success('Piece updated');
      } else {
        await api.post('/products', payload);
        toast.success('New piece added to showcase');
      }
      setModalOpen(false);
      fetchProducts();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to save product');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id, name) => {
    if (!window.confirm(`Delete "${name}" from the showcase?`)) return;
    try {
      await api.delete(`/products/${id}`);
      toast.success('Piece deleted');
      setProducts((prev) => prev.filter((p) => p._id !== id));
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to delete');
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-serif text-3xl text-[#2C221E]">Products Catalogue</h1>
          <p className="text-xs text-[#6E625B] mt-1">
            Manage garments, INR pricing, photography, and editorial flags.
          </p>
        </div>
        <button
          onClick={openCreate}
          className="inline-flex items-center gap-2 bg-[#2C221E] hover:bg-[#B89758] text-[#FAF8F5] px-5 py-3 text-xs uppercase tracking-[0.18em] transition-colors cursor-pointer"
        >
          <Plus className="w-4 h-4" /> Add New Piece
        </button>
      </div>

      {/* Table */}
      <div className="bg-[#FFFFFF] border border-[#E5DDD3] overflow-x-auto">
        <table className="w-full text-left border-collapse text-xs">
          <thead>
            <tr className="border-b border-[#E5DDD3] bg-[#F2ECE4]/60 text-[10px] uppercase tracking-[0.16em] text-[#6E625B]">
              <th className="py-3.5 px-4">Piece</th>
              <th className="py-3.5 px-4">Category</th>
              <th className="py-3.5 px-4">Price (INR)</th>
              <th className="py-3.5 px-4">Tags</th>
              <th className="py-3.5 px-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#E5DDD3]">
            {loading ? (
              <tr>
                <td colSpan={5} className="py-8 text-center text-[#6E625B]">
                  Loading products...
                </td>
              </tr>
            ) : (
              products.map((p) => (
                <tr key={p._id} className="hover:bg-[#FAF8F5]">
                  <td className="py-3 px-4">
                    <div className="flex items-center gap-3">
                      <img
                        src={p.images?.[0]?.url}
                        alt=""
                        className="w-10 h-14 object-cover bg-[#F2ECE4]"
                      />
                      <div>
                        <p className="font-serif text-base text-[#2C221E]">{p.name}</p>
                        <p className="text-[11px] text-[#6E625B]">{p.sizes?.join(', ')}</p>
                      </div>
                    </div>
                  </td>
                  <td className="py-3 px-4 text-[#6E625B]">{p.category?.name}</td>
                  <td className="py-3 px-4">
                    <span className="font-medium text-[#2C221E]">
                      {formatINR(p.discountPrice || p.price)}
                    </span>
                    {p.discountPrice && (
                      <span className="ml-2 text-[#6E625B] line-through">
                        {formatINR(p.price)}
                      </span>
                    )}
                  </td>
                  <td className="py-3 px-4">
                    <div className="flex flex-wrap gap-1">
                      {p.isFeatured && (
                        <span className="px-2 py-0.5 bg-[#F2ECE4] text-[10px]">Featured</span>
                      )}
                      {p.isTrending && (
                        <span className="px-2 py-0.5 bg-[#F2ECE4] text-[10px]">Trending</span>
                      )}
                      {p.isNewArrival && (
                        <span className="px-2 py-0.5 bg-[#B89758]/20 text-[10px]">New</span>
                      )}
                      {p.isBestseller && (
                        <span className="px-2 py-0.5 bg-[#2C221E] text-white text-[10px]">
                          Bestseller
                        </span>
                      )}
                    </div>
                  </td>
                  <td className="py-3 px-4 text-right space-x-2">
                    <button
                      onClick={() => openEdit(p)}
                      className="p-1.5 text-[#6E625B] hover:text-[#2C221E] cursor-pointer"
                      title="Edit"
                    >
                      <Pencil className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => handleDelete(p._id, p.name)}
                      className="p-1.5 text-[#6E625B] hover:text-red-700 cursor-pointer"
                      title="Delete"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Add/Edit Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 bg-[#2C221E]/55 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-[#FAF8F5] border border-[#E5DDD3] w-full max-w-3xl max-h-[92vh] overflow-y-auto p-6 sm:p-8 relative">
            <button
              onClick={() => setModalOpen(false)}
              className="absolute top-4 right-4 p-2 text-[#6E625B] hover:text-[#2C221E] cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <h2 className="font-serif text-3xl text-[#2C221E] mb-6">
              {editingId ? 'Edit Piece' : 'Add New Piece'}
            </h2>

            <form onSubmit={handleSubmit} className="space-y-5 text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block uppercase tracking-[0.14em] text-[#6E625B] mb-1">
                    Product Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className="w-full bg-[#FFFFFF] border border-[#E5DDD3] px-3.5 py-2.5 focus:outline-none focus:border-[#2C221E]"
                  />
                </div>
                <div>
                  <label className="block uppercase tracking-[0.14em] text-[#6E625B] mb-1">
                    Category *
                  </label>
                  <select
                    required
                    value={form.category}
                    onChange={(e) => setForm({ ...form, category: e.target.value })}
                    className="w-full bg-[#FFFFFF] border border-[#E5DDD3] px-3.5 py-2.5 focus:outline-none focus:border-[#2C221E]"
                  >
                    <option value="">Select Category</option>
                    {categories.map((c) => (
                      <option key={c._id} value={c._id}>
                        {c.name}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block uppercase tracking-[0.14em] text-[#6E625B] mb-1">
                    Price (₹ INR) *
                  </label>
                  <input
                    type="number"
                    required
                    min={0}
                    value={form.price}
                    onChange={(e) => setForm({ ...form, price: e.target.value })}
                    className="w-full bg-[#FFFFFF] border border-[#E5DDD3] px-3.5 py-2.5 focus:outline-none focus:border-[#2C221E]"
                  />
                </div>
                <div>
                  <label className="block uppercase tracking-[0.14em] text-[#6E625B] mb-1">
                    Discounted Price (₹ INR, optional)
                  </label>
                  <input
                    type="number"
                    min={0}
                    value={form.discountPrice}
                    onChange={(e) => setForm({ ...form, discountPrice: e.target.value })}
                    className="w-full bg-[#FFFFFF] border border-[#E5DDD3] px-3.5 py-2.5 focus:outline-none focus:border-[#2C221E]"
                  />
                </div>
              </div>

              <div>
                <label className="block uppercase tracking-[0.14em] text-[#6E625B] mb-1">
                  Editorial Description *
                </label>
                <textarea
                  required
                  rows={3}
                  value={form.description}
                  onChange={(e) => setForm({ ...form, description: e.target.value })}
                  className="w-full bg-[#FFFFFF] border border-[#E5DDD3] px-3.5 py-2.5 focus:outline-none focus:border-[#2C221E]"
                />
              </div>

              {/* Images */}
              <div className="border border-[#E5DDD3] bg-[#FFFFFF] p-4 space-y-3">
                <label className="block uppercase tracking-[0.14em] text-[#6E625B]">
                  Product Photography
                </label>
                <div className="flex flex-wrap gap-3">
                  {form.images.map((img, i) => (
                    <div key={i} className="relative w-20 h-24 bg-[#F2ECE4]">
                      <img src={img.url} alt="" className="w-full h-full object-cover" />
                      <button
                        type="button"
                        onClick={() => removeImage(i)}
                        className="absolute -top-1.5 -right-1.5 bg-[#2C221E] text-white rounded-full p-0.5 cursor-pointer"
                      >
                        <X className="w-3 h-3" />
                      </button>
                    </div>
                  ))}
                </div>

                <div className="flex flex-col sm:flex-row gap-2.5 pt-2">
                  <label className="inline-flex items-center gap-2 border border-[#2C221E] px-4 py-2 cursor-pointer hover:bg-[#F2ECE4]">
                    <Upload className="w-3.5 h-3.5" />
                    <span>{uploading ? 'Uploading...' : 'Upload via Cloudinary'}</span>
                    <input
                      type="file"
                      multiple
                      accept="image/*"
                      onChange={handleFileUpload}
                      className="hidden"
                    />
                  </label>
                  <div className="flex-1 flex gap-2">
                    <input
                      type="url"
                      value={imageUrlInput}
                      onChange={(e) => setImageUrlInput(e.target.value)}
                      placeholder="Or paste image URL (https://...)"
                      className="flex-1 bg-[#FAF8F5] border border-[#E5DDD3] px-3 py-2 focus:outline-none"
                    />
                    <button
                      type="button"
                      onClick={addImageUrl}
                      className="px-3 py-2 bg-[#F2ECE4] border border-[#E5DDD3] hover:border-[#2C221E] inline-flex items-center gap-1 cursor-pointer"
                    >
                      <LinkIcon className="w-3.5 h-3.5" /> Add
                    </button>
                  </div>
                </div>
              </div>

              {/* Sizes */}
              <div>
                <label className="block uppercase tracking-[0.14em] text-[#6E625B] mb-2">
                  Available Sizes
                </label>
                <div className="flex flex-wrap gap-2">
                  {SIZES.map((sz) => (
                    <button
                      key={sz}
                      type="button"
                      onClick={() => toggleSize(sz)}
                      className={`px-3.5 py-1.5 border cursor-pointer ${
                        form.sizes.includes(sz)
                          ? 'bg-[#2C221E] text-white border-[#2C221E]'
                          : 'bg-[#FFFFFF] border-[#E5DDD3]'
                      }`}
                    >
                      {sz}
                    </button>
                  ))}
                </div>
              </div>

              {/* Colors */}
              <div>
                <label className="block uppercase tracking-[0.14em] text-[#6E625B] mb-2">
                  Colors
                </label>
                <div className="flex flex-wrap gap-2 mb-2">
                  {form.colors.map((c, idx) => (
                    <span
                      key={idx}
                      className="inline-flex items-center gap-1.5 bg-[#FFFFFF] border border-[#E5DDD3] px-2.5 py-1"
                    >
                      <span
                        className="w-3 h-3 rounded-full border border-[#E5DDD3]"
                        style={{ backgroundColor: c.hex }}
                      />
                      {c.name}
                      <button
                        type="button"
                        onClick={() =>
                          setForm((prev) => ({
                            ...prev,
                            colors: prev.colors.filter((_, i) => i !== idx),
                          }))
                        }
                        className="text-[#6E625B] hover:text-[#2C221E] cursor-pointer"
                      >
                        <X className="w-3 h-3" />
                      </button>
                    </span>
                  ))}
                </div>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={newColorName}
                    onChange={(e) => setNewColorName(e.target.value)}
                    placeholder="Color name (e.g. Antique Gold)"
                    className="flex-1 bg-[#FFFFFF] border border-[#E5DDD3] px-3 py-2"
                  />
                  <input
                    type="color"
                    value={newColorHex}
                    onChange={(e) => setNewColorHex(e.target.value)}
                    className="w-10 h-9 border border-[#E5DDD3] cursor-pointer"
                  />
                  <button
                    type="button"
                    onClick={addColor}
                    className="px-4 py-2 bg-[#F2ECE4] border border-[#E5DDD3] cursor-pointer"
                  >
                    Add Color
                  </button>
                </div>
              </div>

              {/* Fabric & Care */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block uppercase tracking-[0.14em] text-[#6E625B] mb-1">
                    Fabric Details
                  </label>
                  <input
                    type="text"
                    value={form.fabricDetails}
                    onChange={(e) => setForm({ ...form, fabricDetails: e.target.value })}
                    className="w-full bg-[#FFFFFF] border border-[#E5DDD3] px-3.5 py-2.5"
                  />
                </div>
                <div>
                  <label className="block uppercase tracking-[0.14em] text-[#6E625B] mb-1">
                    Care Instructions
                  </label>
                  <input
                    type="text"
                    value={form.careInstructions}
                    onChange={(e) => setForm({ ...form, careInstructions: e.target.value })}
                    className="w-full bg-[#FFFFFF] border border-[#E5DDD3] px-3.5 py-2.5"
                  />
                </div>
              </div>

              {/* Toggles */}
              <div className="flex flex-wrap gap-5 pt-2">
                {[
                  { key: 'isFeatured', label: 'Featured' },
                  { key: 'isTrending', label: 'Trending Now' },
                  { key: 'isNewArrival', label: 'New Arrival' },
                  { key: 'isBestseller', label: 'Bestseller' },
                ].map((flag) => (
                  <label key={flag.key} className="inline-flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={form[flag.key]}
                      onChange={(e) => setForm({ ...form, [flag.key]: e.target.checked })}
                      className="accent-[#B89758]"
                    />
                    <span>{flag.label}</span>
                  </label>
                ))}
              </div>

              <div className="pt-4 flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="px-6 py-3 border border-[#E5DDD3] uppercase tracking-[0.16em] cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="px-8 py-3 bg-[#2C221E] hover:bg-[#B89758] text-[#FAF8F5] uppercase tracking-[0.18em] cursor-pointer disabled:opacity-60"
                >
                  {saving ? 'Saving...' : editingId ? 'Update Piece' : 'Create Piece'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
