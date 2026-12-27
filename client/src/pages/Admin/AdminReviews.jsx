import { useEffect, useState } from 'react';
import { Trash2, Star } from 'lucide-react';
import toast from 'react-hot-toast';
import api from '../../services/api';

export default function AdminReviews() {
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchReviews = () => {
    setLoading(true);
    api
      .get('/reviews/admin/all')
      .then(({ data }) => setReviews(data.reviews || []))
      .catch((err) => console.error(err))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    fetchReviews();
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this review? Product rating will be recalculated.')) return;
    try {
      await api.delete(`/reviews/${id}`);
      toast.success('Review removed');
      setReviews((prev) => prev.filter((r) => r._id !== id));
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to delete review');
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-serif text-3xl text-[#2C221E]">Reviews Moderation</h1>
        <p className="text-xs text-[#6E625B] mt-1">
          Inspect client reviews and remove spam or inappropriate submissions.
        </p>
      </div>

      <div className="bg-[#FFFFFF] border border-[#E5DDD3] divide-y divide-[#E5DDD3]">
        {loading ? (
          <p className="p-8 text-xs text-[#6E625B] text-center">Loading reviews...</p>
        ) : reviews.length === 0 ? (
          <p className="p-8 text-xs text-[#6E625B] text-center">No reviews submitted yet.</p>
        ) : (
          reviews.map((rev) => (
            <div key={rev._id} className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="space-y-1">
                <div className="flex items-center gap-3">
                  <span className="font-serif text-lg text-[#2C221E]">{rev.name}</span>
                  <span className="text-[11px] text-[#6E625B]">({rev.email})</span>
                  <span className="inline-flex items-center gap-1 text-xs text-[#B89758]">
                    <Star className="w-3.5 h-3.5 fill-[#B89758]" /> {rev.rating}
                  </span>
                </div>
                <p className="text-[11px] uppercase tracking-[0.14em] text-[#B89758]">
                  Piece: {rev.product?.name || 'Deleted Product'}
                </p>
                <p className="text-xs text-[#6E625B] leading-relaxed">{rev.comment}</p>
              </div>
              <button
                onClick={() => handleDelete(rev._id)}
                className="self-start sm:self-center inline-flex items-center gap-1.5 px-3 py-1.5 border border-[#E5DDD3] text-xs text-red-700 hover:bg-red-50 cursor-pointer"
              >
                <Trash2 className="w-3.5 h-3.5" /> Delete
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
