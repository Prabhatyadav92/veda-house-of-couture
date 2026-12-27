import { createContext, useContext, useEffect, useState, useCallback } from 'react';
import api from '../services/api';

const SiteContext = createContext();

export const SiteProvider = ({ children }) => {
  const [settings, setSettings] = useState({
    announcementMessages: [
      'VEDA — House of Couture, Ratsar, Ballia • Enquire via WhatsApp for Custom Tailoring',
      'Suits • Sarees • Fabrics (Than / Cloth) • Bespoke Tailoring • Lehenga & Designer Wear',
    ],
    whatsappNumber: '919820011223',
    contactPhone: '+91 98200 11223',
    contactEmail: 'concierge@vedacouture.in',
    boutiqueAddress: 'Main Road, Ratsar, Ballia, Uttar Pradesh 277123',
    boutiqueHours: 'Monday – Sunday: 10:30 AM – 8:30 PM',
    instagramHandle: '@veda.couture',
    instagramUrl: 'https://instagram.com/veda.couture',
    mapEmbedUrl: '',
    aboutHeading: 'Tradition in Every Thread.',
    aboutSubheading: 'A quiet-luxury Indian fashion house born from heirloom looms and modern tailoring.',
    aboutStory: [],
    aboutImage: '',
    aboutCraftsmanshipQuote: '',
  });
  const [categories, setCategories] = useState([]);
  const [siteLoading, setSiteLoading] = useState(true);

  const refreshSettings = useCallback(async () => {
    try {
      const { data } = await api.get('/settings');
      if (data.settings) setSettings(data.settings);
    } catch (err) {
      console.error('Failed to load site settings:', err);
    }
  }, []);

  const refreshCategories = useCallback(async () => {
    try {
      const { data } = await api.get('/categories');
      if (data.categories) setCategories(data.categories);
    } catch (err) {
      console.error('Failed to load categories:', err);
    }
  }, []);

  useEffect(() => {
    Promise.all([refreshSettings(), refreshCategories()]).finally(() => {
      setSiteLoading(false);
    });
  }, [refreshSettings, refreshCategories]);

  return (
    <SiteContext.Provider
      value={{
        settings,
        categories,
        siteLoading,
        refreshSettings,
        refreshCategories,
      }}
    >
      {children}
    </SiteContext.Provider>
  );
};

export const useSite = () => useContext(SiteContext);
