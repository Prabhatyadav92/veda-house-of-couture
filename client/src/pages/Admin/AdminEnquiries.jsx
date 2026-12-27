import { useEffect, useState } from 'react';
import { Trash2 } from 'lucide-react';
import toast from 'react-hot-toast';
import api from '../../services/api';

export default function AdminEnquiries() {
  const [tab, setTab] = useState('enquiries');
  const [messages, setMessages] = useState([]);
  const [subscribers, setSubscribers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([api.get('/contact'), api.get('/newsletter')])
      .then(([contactRes, newsRes]) => {
        setMessages(contactRes.data.messages || []);
        setSubscribers(newsRes.data.subscribers || []);
      })
      .catch((err) => console.error(err))
      .finally(() => setLoading(false));
  }, []);

  const updateStatus = async (id, status) => {
    try {
      await api.put(`/contact/${id}/status`, { status });
      setMessages((prev) => prev.map((m) => (m._id === id ? { ...m, status } : m)));
      toast.success('Status updated');
    } catch {
      toast.error('Failed to update status');
    }
  };

  const deleteMessage = async (id) => {
    try {
      await api.delete(`/contact/${id}`);
      setMessages((prev) => prev.filter((m) => m._id !== id));
      toast.success('Enquiry deleted');
    } catch {
      toast.error('Failed to delete');
    }
  };

  const deleteSubscriber = async (id) => {
    try {
      await api.delete(`/newsletter/${id}`);
      setSubscribers((prev) => prev.filter((s) => s._id !== id));
      toast.success('Subscriber removed');
    } catch {
      toast.error('Failed to remove');
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-serif text-3xl text-[#2C221E]">Enquiries &amp; Subscribers</h1>
        <p className="text-xs text-[#6E625B] mt-1">
          View boutique contact form submissions and Private Notes newsletter subscribers.
        </p>
      </div>

      <div className="flex gap-6 border-b border-[#E5DDD3]">
        <button
          onClick={() => setTab('enquiries')}
          className={`pb-3 text-xs uppercase tracking-[0.18em] cursor-pointer ${
            tab === 'enquiries'
              ? 'text-[#2C221E] font-medium border-b-2 border-[#B89758]'
              : 'text-[#6E625B]'
          }`}
        >
          Contact Enquiries ({messages.length})
        </button>
        <button
          onClick={() => setTab('newsletter')}
          className={`pb-3 text-xs uppercase tracking-[0.18em] cursor-pointer ${
            tab === 'newsletter'
              ? 'text-[#2C221E] font-medium border-b-2 border-[#B89758]'
              : 'text-[#6E625B]'
          }`}
        >
          Newsletter Subscribers ({subscribers.length})
        </button>
      </div>

      {loading ? (
        <p className="text-xs text-[#6E625B]">Loading...</p>
      ) : tab === 'enquiries' ? (
        <div className="space-y-4">
          {messages.length === 0 ? (
            <p className="text-xs text-[#6E625B] bg-[#FFFFFF] border border-[#E5DDD3] p-8 text-center">
              No contact enquiries yet.
            </p>
          ) : (
            messages.map((m) => (
              <div key={m._id} className="bg-[#FFFFFF] border border-[#E5DDD3] p-5 space-y-2">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <span className="font-serif text-lg text-[#2C221E]">{m.name}</span>
                    <span className="text-xs text-[#6E625B] ml-2">
                      {m.email} {m.phone && `• ${m.phone}`}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <select
                      value={m.status}
                      onChange={(e) => updateStatus(m._id, e.target.value)}
                      className="text-[11px] bg-[#F2ECE4] border border-[#E5DDD3] px-2.5 py-1"
                    >
                      <option value="new">New</option>
                      <option value="reviewed">Reviewed</option>
                      <option value="archived">Archived</option>
                    </select>
                    <button
                      onClick={() => deleteMessage(m._id)}
                      className="p-1.5 text-[#6E625B] hover:text-red-700 cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
                <p className="text-[11px] uppercase tracking-wider text-[#B89758]">{m.subject}</p>
                <p className="text-xs text-[#2C221E] leading-relaxed">{m.message}</p>
              </div>
            ))
          )}
        </div>
      ) : (
        <div className="bg-[#FFFFFF] border border-[#E5DDD3] divide-y divide-[#E5DDD3]">
          {subscribers.length === 0 ? (
            <p className="p-8 text-xs text-[#6E625B] text-center">No subscribers yet.</p>
          ) : (
            subscribers.map((s) => (
              <div key={s._id} className="px-5 py-3.5 flex items-center justify-between text-xs">
                <div>
                  <span className="text-[#2C221E] font-medium">{s.email}</span>
                  <span className="text-[#6E625B] ml-3">
                    Joined {new Date(s.createdAt).toLocaleDateString('en-IN')}
                  </span>
                </div>
                <button
                  onClick={() => deleteSubscriber(s._id)}
                  className="text-[#6E625B] hover:text-red-700 cursor-pointer"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))
          )}
        </div>
      )}
    </div>
  );
}
