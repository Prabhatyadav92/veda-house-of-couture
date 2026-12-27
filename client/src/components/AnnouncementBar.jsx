import { useEffect, useState } from 'react';
import { X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { useSite } from '../context/SiteContext';

export default function AnnouncementBar() {
  const { settings } = useSite();
  const [dismissed, setDismissed] = useState(false);
  const [index, setIndex] = useState(0);

  const messages = settings?.announcementMessages?.length
    ? settings.announcementMessages
    : ['New Festive Collection Now Live • Enquire via WhatsApp for Custom Sizing'];

  useEffect(() => {
    if (messages.length <= 1) return;
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % messages.length);
    }, 4500);
    return () => clearInterval(timer);
  }, [messages.length]);

  if (dismissed) return null;

  return (
    <div className="relative bg-[#2C221E] text-[#FAF8F5] text-[11px] sm:text-xs tracking-[0.14em] uppercase py-2.5 px-10 text-center z-50">
      <div className="max-w-7xl mx-auto overflow-hidden h-4 flex items-center justify-center">
        <AnimatePresence mode="wait">
          <motion.p
            key={index}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.35 }}
            className="truncate font-light"
          >
            {messages[index]}
          </motion.p>
        </AnimatePresence>
      </div>
      <button
        onClick={() => setDismissed(true)}
        aria-label="Dismiss announcement"
        className="absolute right-3 top-1/2 -translate-y-1/2 text-[#FAF8F5]/70 hover:text-[#FAF8F5] transition-colors p-1 cursor-pointer"
      >
        <X className="w-3.5 h-3.5" />
      </button>
    </div>
  );
}
