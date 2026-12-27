import { useState } from 'react';
import { Phone, Mail, MapPin, Clock, MessageCircle, Camera } from 'lucide-react';
import toast from 'react-hot-toast';
import api from '../services/api';
import { useSite } from '../context/SiteContext';

export default function Contact() {
  const { settings } = useSite();
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    subject: 'Boutique Appointment & Styling',
    message: '',
  });
  const [submitting, setSubmitting] = useState(false);

  const whatsappClean = String(settings?.whatsappNumber || '919820011223').replace(/[^0-9]/g, '');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const { data } = await api.post('/contact', form);
      toast.success(data.message);
      setForm({
        name: '',
        email: '',
        phone: '',
        subject: 'Boutique Appointment & Styling',
        message: '',
      });
    } catch (err) {
      toast.error(err.response?.data?.message || 'Unable to send message.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-20">
      <div className="text-center max-w-2xl mx-auto mb-14">
        <p className="text-[11px] uppercase tracking-[0.24em] text-[#B89758] mb-2">
          Concierge &amp; Appointments
        </p>
        <h1 className="font-serif text-4xl sm:text-5xl text-[#2C221E] mb-4">
          Connect With Our Atelier
        </h1>
        <p className="text-sm text-[#6E625B] leading-relaxed">
          Whether you seek bespoke bridal trousseau styling, custom sizing, or availability of a signature piece, our team is at your service.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        {/* Contact Details */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-[#F2ECE4] border border-[#E5DDD3] p-8 space-y-6">
            <h2 className="font-serif text-2xl text-[#2C221E]">Flagship Boutique</h2>

            <div className="space-y-4 text-sm text-[#6E625B]">
              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[#B89758] mt-1 shrink-0" />
                <span>{settings?.boutiqueAddress}</span>
              </div>
              <div className="flex items-start gap-3">
                <Clock className="w-4 h-4 text-[#B89758] mt-1 shrink-0" />
                <span>{settings?.boutiqueHours}</span>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-[#B89758] shrink-0" />
                <span>{settings?.contactPhone}</span>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-[#B89758] shrink-0" />
                <span>{settings?.contactEmail}</span>
              </div>
            </div>

            <div className="pt-4 space-y-3">
              <a
                href={`https://wa.me/${whatsappClean}?text=${encodeURIComponent(
                  'Namaste VEDARA Atelier, I would like to connect with a stylist.'
                )}`}
                target="_blank"
                rel="noreferrer"
                className="w-full bg-[#2C221E] hover:bg-[#B89758] text-[#FAF8F5] py-3.5 text-xs uppercase tracking-[0.18em] flex items-center justify-center gap-2 transition-colors"
              >
                <MessageCircle className="w-4 h-4" /> Chat on WhatsApp
              </a>

              <a
                href={settings?.instagramUrl || 'https://instagram.com'}
                target="_blank"
                rel="noreferrer"
                className="w-full border border-[#2C221E] text-[#2C221E] hover:bg-[#2C221E] hover:text-[#FAF8F5] py-3 text-xs uppercase tracking-[0.18em] flex items-center justify-center gap-2 transition-colors"
              >
                <Camera className="w-4 h-4" /> {settings?.instagramHandle || '@vedara.atelier'}
              </a>
            </div>
          </div>

          {/* Map Embed */}
          {settings?.mapEmbedUrl && (
            <div className="aspect-[16/10] border border-[#E5DDD3] bg-[#F2ECE4] overflow-hidden">
              <iframe
                title="VEDARA Boutique Location"
                src={settings.mapEmbedUrl}
                className="w-full h-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          )}
        </div>

        {/* Enquiry Form */}
        <div className="lg:col-span-7">
          <form
            onSubmit={handleSubmit}
            className="bg-[#FFFFFF] border border-[#E5DDD3] p-8 sm:p-10 space-y-5"
          >
            <h2 className="font-serif text-3xl text-[#2C221E] mb-2">Send an Enquiry</h2>
            <p className="text-xs text-[#6E625B] mb-6">
              Share your occasion, preferred silhouettes, or sizing questions.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-[11px] uppercase tracking-[0.16em] text-[#6E625B] mb-1.5">
                  Full Name *
                </label>
                <input
                  type="text"
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="w-full bg-[#FAF8F5] border border-[#E5DDD3] px-4 py-3 text-xs focus:outline-none focus:border-[#2C221E]"
                />
              </div>
              <div>
                <label className="block text-[11px] uppercase tracking-[0.16em] text-[#6E625B] mb-1.5">
                  Email Address *
                </label>
                <input
                  type="email"
                  required
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className="w-full bg-[#FAF8F5] border border-[#E5DDD3] px-4 py-3 text-xs focus:outline-none focus:border-[#2C221E]"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-[11px] uppercase tracking-[0.16em] text-[#6E625B] mb-1.5">
                  Phone / WhatsApp
                </label>
                <input
                  type="tel"
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  className="w-full bg-[#FAF8F5] border border-[#E5DDD3] px-4 py-3 text-xs focus:outline-none focus:border-[#2C221E]"
                />
              </div>
              <div>
                <label className="block text-[11px] uppercase tracking-[0.16em] text-[#6E625B] mb-1.5">
                  Subject
                </label>
                <input
                  type="text"
                  value={form.subject}
                  onChange={(e) => setForm({ ...form, subject: e.target.value })}
                  className="w-full bg-[#FAF8F5] border border-[#E5DDD3] px-4 py-3 text-xs focus:outline-none focus:border-[#2C221E]"
                />
              </div>
            </div>

            <div>
              <label className="block text-[11px] uppercase tracking-[0.16em] text-[#6E625B] mb-1.5">
                Message *
              </label>
              <textarea
                required
                rows={5}
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                placeholder="Tell us about the piece or styling appointment you have in mind..."
                className="w-full bg-[#FAF8F5] border border-[#E5DDD3] px-4 py-3 text-xs focus:outline-none focus:border-[#2C221E]"
              />
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="bg-[#2C221E] hover:bg-[#B89758] text-[#FAF8F5] px-9 py-3.5 text-xs uppercase tracking-[0.2em] transition-colors cursor-pointer disabled:opacity-60"
            >
              {submitting ? 'Sending...' : 'Send Enquiry'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
