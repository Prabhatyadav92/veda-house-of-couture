import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ShoppingBag, FolderOpen, Mail, MessageSquare, Users, Star } from 'lucide-react';
import api from '../../services/api';

export default function AdminOverview() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api
      .get('/settings/admin/stats')
      .then((res) => setData(res.data))
      .catch((err) => console.error(err))
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return <p className="text-xs uppercase tracking-[0.16em] text-[#6E625B]">Loading overview...</p>;
  }

  const stats = data?.stats || {};
  const cards = [
    { label: 'Total Pieces', value: stats.totalProducts || 0, icon: ShoppingBag, to: '/admin/products' },
    { label: 'Collections', value: stats.totalCategories || 0, icon: FolderOpen, to: '/admin/categories' },
    { label: 'Pending Enquiries', value: stats.pendingEnquiries || 0, icon: Mail, to: '/admin/enquiries' },
    { label: 'Client Reviews', value: stats.totalReviews || 0, icon: MessageSquare, to: '/admin/reviews' },
    { label: 'Subscribers', value: stats.totalSubscribers || 0, icon: Users, to: '/admin/enquiries' },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-serif text-3xl text-[#2C221E]">Atelier Overview</h1>
        <p className="text-xs text-[#6E625B] mt-1">
          A snapshot of your VEDARA showcase catalogue, client enquiries, and reviews.
        </p>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
        {cards.map(({ label, value, icon: Icon, to }) => (
          <Link
            key={label}
            to={to}
            className="bg-[#FFFFFF] border border-[#E5DDD3] p-5 hover:border-[#B89758] transition-colors"
          >
            <Icon className="w-5 h-5 text-[#B89758] mb-3" />
            <p className="font-serif text-3xl text-[#2C221E]">{value}</p>
            <p className="text-[11px] uppercase tracking-[0.14em] text-[#6E625B] mt-1">{label}</p>
          </Link>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Enquiries */}
        <div className="bg-[#FFFFFF] border border-[#E5DDD3] p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-serif text-2xl text-[#2C221E]">Recent Enquiries</h2>
            <Link to="/admin/enquiries" className="text-[11px] uppercase tracking-[0.16em] text-[#B89758]">
              View All
            </Link>
          </div>
          {data?.recentEnquiries?.length ? (
            <div className="divide-y divide-[#E5DDD3]">
              {data.recentEnquiries.map((enq) => (
                <div key={enq._id} className="py-3">
                  <div className="flex justify-between text-xs">
                    <span className="font-medium text-[#2C221E]">{enq.name}</span>
                    <span className="text-[10px] uppercase tracking-wider px-2 py-0.5 bg-[#F2ECE4] text-[#2C221E]">
                      {enq.status}
                    </span>
                  </div>
                  <p className="text-xs text-[#6E625B] mt-1 line-clamp-1">{enq.message}</p>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-xs text-[#6E625B]">No enquiries yet.</p>
          )}
        </div>

        {/* Recent Reviews */}
        <div className="bg-[#FFFFFF] border border-[#E5DDD3] p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-serif text-2xl text-[#2C221E]">Recent Reviews</h2>
            <Link to="/admin/reviews" className="text-[11px] uppercase tracking-[0.16em] text-[#B89758]">
              Moderate
            </Link>
          </div>
          {data?.recentReviews?.length ? (
            <div className="divide-y divide-[#E5DDD3]">
              {data.recentReviews.map((rev) => (
                <div key={rev._id} className="py-3">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-medium text-[#2C221E]">{rev.name}</span>
                    <span className="inline-flex items-center gap-1 text-[#B89758]">
                      <Star className="w-3 h-3 fill-[#B89758]" /> {rev.rating}
                    </span>
                  </div>
                  <p className="text-[11px] text-[#6E625B] mt-0.5">{rev.product?.name}</p>
                  <p className="text-xs text-[#6E625B] mt-1 line-clamp-1">{rev.comment}</p>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-xs text-[#6E625B]">No reviews yet.</p>
          )}
        </div>
      </div>
    </div>
  );
}
