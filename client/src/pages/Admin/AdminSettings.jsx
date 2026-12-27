import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import api from '../../services/api';
import { useSite } from '../../context/SiteContext';

export default function AdminSettings() {
  const { settings, refreshSettings } = useSite();
  const [form, setForm] = useState({
    whatsappNumber: '',
    contactPhone: '',
    contactEmail: '',
    boutiqueAddress: '',
    boutiqueHours: '',
    instagramHandle: '',
    instagramUrl: '',
    mapEmbedUrl: '',
    announcementText: '',
    aboutHeading: '',
    aboutSubheading: '',
    aboutStoryText: '',
    aboutImage: '',
    aboutCraftsmanshipQuote: '',
  });
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (settings) {
      setForm({
        whatsappNumber: settings.whatsappNumber || '',
        contactPhone: settings.contactPhone || '',
        contactEmail: settings.contactEmail || '',
        boutiqueAddress: settings.boutiqueAddress || '',
        boutiqueHours: settings.boutiqueHours || '',
        instagramHandle: settings.instagramHandle || '',
        instagramUrl: settings.instagramUrl || '',
        mapEmbedUrl: settings.mapEmbedUrl || '',
        announcementText: (settings.announcementMessages || []).join('\n'),
        aboutHeading: settings.aboutHeading || '',
        aboutSubheading: settings.aboutSubheading || '',
        aboutStoryText: (settings.aboutStory || []).join('\n\n'),
        aboutImage: settings.aboutImage || '',
        aboutCraftsmanshipQuote: settings.aboutCraftsmanshipQuote || '',
      });
    }
  }, [settings]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      const payload = {
        whatsappNumber: form.whatsappNumber,
        contactPhone: form.contactPhone,
        contactEmail: form.contactEmail,
        boutiqueAddress: form.boutiqueAddress,
        boutiqueHours: form.boutiqueHours,
        instagramHandle: form.instagramHandle,
        instagramUrl: form.instagramUrl,
        mapEmbedUrl: form.mapEmbedUrl,
        announcementMessages: form.announcementText
          .split('\n')
          .map((s) => s.trim())
          .filter(Boolean),
        aboutHeading: form.aboutHeading,
        aboutSubheading: form.aboutSubheading,
        aboutStory: form.aboutStoryText
          .split('\n\n')
          .map((s) => s.trim())
          .filter(Boolean),
        aboutImage: form.aboutImage,
        aboutCraftsmanshipQuote: form.aboutCraftsmanshipQuote,
      };
      await api.put('/settings', payload);
      await refreshSettings();
      toast.success('Site content & boutique settings updated');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to update settings');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-serif text-3xl text-[#2C221E]">Site Content &amp; Boutique Settings</h1>
        <p className="text-xs text-[#6E625B] mt-1">
          Edit your About Us story, WhatsApp enquiry number, announcement bar, and contact details without touching code.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-8 text-xs">
        {/* Contact & WhatsApp */}
        <div className="bg-[#FFFFFF] border border-[#E5DDD3] p-6 space-y-4">
          <h2 className="font-serif text-2xl text-[#2C221E]">Boutique &amp; WhatsApp Concierge</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block uppercase tracking-[0.14em] text-[#6E625B] mb-1">
                WhatsApp Number (with country code, no +)
              </label>
              <input
                type="text"
                value={form.whatsappNumber}
                onChange={(e) => setForm({ ...form, whatsappNumber: e.target.value })}
                placeholder="919820011223"
                className="w-full bg-[#FAF8F5] border border-[#E5DDD3] px-3.5 py-2.5"
              />
            </div>
            <div>
              <label className="block uppercase tracking-[0.14em] text-[#6E625B] mb-1">
                Display Phone
              </label>
              <input
                type="text"
                value={form.contactPhone}
                onChange={(e) => setForm({ ...form, contactPhone: e.target.value })}
                className="w-full bg-[#FAF8F5] border border-[#E5DDD3] px-3.5 py-2.5"
              />
            </div>
            <div>
              <label className="block uppercase tracking-[0.14em] text-[#6E625B] mb-1">
                Concierge Email
              </label>
              <input
                type="email"
                value={form.contactEmail}
                onChange={(e) => setForm({ ...form, contactEmail: e.target.value })}
                className="w-full bg-[#FAF8F5] border border-[#E5DDD3] px-3.5 py-2.5"
              />
            </div>
            <div>
              <label className="block uppercase tracking-[0.14em] text-[#6E625B] mb-1">
                Opening Hours
              </label>
              <input
                type="text"
                value={form.boutiqueHours}
                onChange={(e) => setForm({ ...form, boutiqueHours: e.target.value })}
                className="w-full bg-[#FAF8F5] border border-[#E5DDD3] px-3.5 py-2.5"
              />
            </div>
          </div>

          <div>
            <label className="block uppercase tracking-[0.14em] text-[#6E625B] mb-1">
              Boutique Address
            </label>
            <input
              type="text"
              value={form.boutiqueAddress}
              onChange={(e) => setForm({ ...form, boutiqueAddress: e.target.value })}
              className="w-full bg-[#FAF8F5] border border-[#E5DDD3] px-3.5 py-2.5"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block uppercase tracking-[0.14em] text-[#6E625B] mb-1">
                Instagram Handle
              </label>
              <input
                type="text"
                value={form.instagramHandle}
                onChange={(e) => setForm({ ...form, instagramHandle: e.target.value })}
                className="w-full bg-[#FAF8F5] border border-[#E5DDD3] px-3.5 py-2.5"
              />
            </div>
            <div>
              <label className="block uppercase tracking-[0.14em] text-[#6E625B] mb-1">
                Instagram URL
              </label>
              <input
                type="url"
                value={form.instagramUrl}
                onChange={(e) => setForm({ ...form, instagramUrl: e.target.value })}
                className="w-full bg-[#FAF8F5] border border-[#E5DDD3] px-3.5 py-2.5"
              />
            </div>
          </div>

          <div>
            <label className="block uppercase tracking-[0.14em] text-[#6E625B] mb-1">
              Google Maps Embed URL
            </label>
            <input
              type="url"
              value={form.mapEmbedUrl}
              onChange={(e) => setForm({ ...form, mapEmbedUrl: e.target.value })}
              className="w-full bg-[#FAF8F5] border border-[#E5DDD3] px-3.5 py-2.5"
            />
          </div>
        </div>

        {/* Announcement Bar */}
        <div className="bg-[#FFFFFF] border border-[#E5DDD3] p-6 space-y-3">
          <h2 className="font-serif text-2xl text-[#2C221E]">Announcement Bar</h2>
          <p className="text-[#6E625B]">Enter one message per line (they rotate automatically).</p>
          <textarea
            rows={3}
            value={form.announcementText}
            onChange={(e) => setForm({ ...form, announcementText: e.target.value })}
            className="w-full bg-[#FAF8F5] border border-[#E5DDD3] px-3.5 py-2.5"
          />
        </div>

        {/* About Us Story Editor */}
        <div className="bg-[#FFFFFF] border border-[#E5DDD3] p-6 space-y-4">
          <h2 className="font-serif text-2xl text-[#2C221E]">About Us Story</h2>
          <div>
            <label className="block uppercase tracking-[0.14em] text-[#6E625B] mb-1">
              Headline
            </label>
            <input
              type="text"
              value={form.aboutHeading}
              onChange={(e) => setForm({ ...form, aboutHeading: e.target.value })}
              className="w-full bg-[#FAF8F5] border border-[#E5DDD3] px-3.5 py-2.5"
            />
          </div>
          <div>
            <label className="block uppercase tracking-[0.14em] text-[#6E625B] mb-1">
              Subheading
            </label>
            <input
              type="text"
              value={form.aboutSubheading}
              onChange={(e) => setForm({ ...form, aboutSubheading: e.target.value })}
              className="w-full bg-[#FAF8F5] border border-[#E5DDD3] px-3.5 py-2.5"
            />
          </div>
          <div>
            <label className="block uppercase tracking-[0.14em] text-[#6E625B] mb-1">
              Brand Story Paragraphs (separate paragraphs with a blank line)
            </label>
            <textarea
              rows={6}
              value={form.aboutStoryText}
              onChange={(e) => setForm({ ...form, aboutStoryText: e.target.value })}
              className="w-full bg-[#FAF8F5] border border-[#E5DDD3] px-3.5 py-2.5 leading-relaxed"
            />
          </div>
          <div>
            <label className="block uppercase tracking-[0.14em] text-[#6E625B] mb-1">
              Craftsmanship Quote
            </label>
            <input
              type="text"
              value={form.aboutCraftsmanshipQuote}
              onChange={(e) => setForm({ ...form, aboutCraftsmanshipQuote: e.target.value })}
              className="w-full bg-[#FAF8F5] border border-[#E5DDD3] px-3.5 py-2.5"
            />
          </div>
          <div>
            <label className="block uppercase tracking-[0.14em] text-[#6E625B] mb-1">
              Featured Editorial Image URL
            </label>
            <input
              type="url"
              value={form.aboutImage}
              onChange={(e) => setForm({ ...form, aboutImage: e.target.value })}
              className="w-full bg-[#FAF8F5] border border-[#E5DDD3] px-3.5 py-2.5"
            />
          </div>
        </div>

        <button
          type="submit"
          disabled={saving}
          className="bg-[#2C221E] hover:bg-[#B89758] text-[#FAF8F5] px-9 py-3.5 uppercase tracking-[0.2em] cursor-pointer disabled:opacity-60"
        >
          {saving ? 'Saving Changes...' : 'Save Site Content'}
        </button>
      </form>
    </div>
  );
}
