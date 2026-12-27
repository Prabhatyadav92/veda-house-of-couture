import { useState } from 'react';
import { Plus, Pencil, Trash2, X } from 'lucide-react';
import toast from 'react-hot-toast';
import api from '../../services/api';
import { useSite } from '../../context/SiteContext';

export default function AdminCategories() {
  const { categories, refreshCategories } = useSite();
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState({ name: '', description: '', image: '', displayOrder: 0 });
  const [saving, setSaving] = useState(false);

  const openCreate = () => {
    setEditingId(null);
    setForm({ name: '', description: '', image: '', displayOrder: categories.length + 1 });
    setModalOpen(true);
  };

  const openEdit = (cat) => {
    setEditingId(cat._id);
    setForm({
      name: cat.name,
      description: cat.description || '',
      image: cat.image || '',
      displayOrder: cat.displayOrder || 0,
    });
    setModalOpen(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      if (editingId) {
        await api.put(`/categories/${editingId}`, form);
        toast.success('Category updated');
      } else {
        await api.post('/categories', form);
        toast.success('Category created');
      }
      await refreshCategories();
      setModalOpen(false);
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to save category');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id, name) => {
    if (!window.confirm(`Delete category "${name}"?`)) return;
    try {
      await api.delete(`/categories/${id}`);
      toast.success('Category deleted');
      await refreshCategories();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Cannot delete category');
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-serif text-3xl text-[#2C221E]">Collections &amp; Categories</h1>
          <p className="text-xs text-[#6E625B] mt-1">
            Organize your boutique collections and editorial cover imagery.
          </p>
        </div>
        <button
          onClick={openCreate}
          className="inline-flex items-center gap-2 bg-[#2C221E] hover:bg-[#B89758] text-[#FAF8F5] px-5 py-3 text-xs uppercase tracking-[0.18em] cursor-pointer"
        >
          <Plus className="w-4 h-4" /> New Collection
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {categories.map((cat) => (
          <div
            key={cat._id}
            className="bg-[#FFFFFF] border border-[#E5DDD3] p-5 flex gap-4 items-start"
          >
            <img
              src={cat.image || 'https://images.unsplash.com/photo-1583391733956-6c78276477e2?auto=format&fit=crop&w=400&q=80'}
              alt={cat.name}
              className="w-20 h-28 object-cover bg-[#F2ECE4] shrink-0"
            />
            <div className="flex-1 min-w-0">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <h3 className="font-serif text-xl text-[#2C221E]">{cat.name}</h3>
                  <p className="text-[11px] text-[#B89758]">/{cat.slug}</p>
                </div>
                <div className="flex gap-1">
                  <button
                    onClick={() => openEdit(cat)}
                    className="p-1.5 text-[#6E625B] hover:text-[#2C221E] cursor-pointer"
                  >
                    <Pencil className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => handleDelete(cat._id, cat.name)}
                    className="p-1.5 text-[#6E625B] hover:text-red-700 cursor-pointer"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
              <p className="text-xs text-[#6E625B] mt-2 line-clamp-2">{cat.description}</p>
            </div>
          </div>
        ))}
      </div>

      {modalOpen && (
        <div className="fixed inset-0 z-50 bg-[#2C221E]/55 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-[#FAF8F5] border border-[#E5DDD3] w-full max-w-lg p-6 sm:p-8 relative">
            <button
              onClick={() => setModalOpen(false)}
              className="absolute top-4 right-4 p-2 text-[#6E625B] cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
            <h2 className="font-serif text-2xl text-[#2C221E] mb-5">
              {editingId ? 'Edit Collection' : 'Create Collection'}
            </h2>
            <form onSubmit={handleSubmit} className="space-y-4 text-xs">
              <div>
                <label className="block uppercase tracking-[0.14em] text-[#6E625B] mb-1">
                  Collection Name *
                </label>
                <input
                  type="text"
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="w-full bg-[#FFFFFF] border border-[#E5DDD3] px-3.5 py-2.5"
                />
              </div>
              <div>
                <label className="block uppercase tracking-[0.14em] text-[#6E625B] mb-1">
                  Description
                </label>
                <textarea
                  rows={3}
                  value={form.description}
                  onChange={(e) => setForm({ ...form, description: e.target.value })}
                  className="w-full bg-[#FFFFFF] border border-[#E5DDD3] px-3.5 py-2.5"
                />
              </div>
              <div>
                <label className="block uppercase tracking-[0.14em] text-[#6E625B] mb-1">
                  Cover Image URL
                </label>
                <input
                  type="url"
                  value={form.image}
                  onChange={(e) => setForm({ ...form, image: e.target.value })}
                  className="w-full bg-[#FFFFFF] border border-[#E5DDD3] px-3.5 py-2.5"
                />
              </div>
              <div>
                <label className="block uppercase tracking-[0.14em] text-[#6E625B] mb-1">
                  Display Order
                </label>
                <input
                  type="number"
                  value={form.displayOrder}
                  onChange={(e) => setForm({ ...form, displayOrder: Number(e.target.value) })}
                  className="w-full bg-[#FFFFFF] border border-[#E5DDD3] px-3.5 py-2.5"
                />
              </div>
              <div className="pt-3 flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="px-5 py-2.5 border border-[#E5DDD3] uppercase tracking-[0.14em] cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="px-7 py-2.5 bg-[#2C221E] text-[#FAF8F5] uppercase tracking-[0.16em] cursor-pointer"
                >
                  {saving ? 'Saving...' : 'Save'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
