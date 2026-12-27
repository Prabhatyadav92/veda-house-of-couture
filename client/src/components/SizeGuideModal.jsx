import { X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';

const SIZE_CHART = [
  { size: 'XS', bust: '32"', waist: '26"', hip: '35"', uk: '6' },
  { size: 'S', bust: '34"', waist: '28"', hip: '37"', uk: '8' },
  { size: 'M', bust: '36"', waist: '30"', hip: '39"', uk: '10' },
  { size: 'L', bust: '38"', waist: '32"', hip: '41"', uk: '12' },
  { size: 'XL', bust: '40"', waist: '34"', hip: '43"', uk: '14' },
  { size: 'XXL', bust: '42"', waist: '36"', hip: '45"', uk: '16' },
];

export default function SizeGuideModal({ isOpen, onClose }) {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 bg-[#2C221E]/55 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.96 }}
            onClick={(e) => e.stopPropagation()}
            className="bg-[#FAF8F5] border border-[#E5DDD3] w-full max-w-xl p-6 sm:p-8 relative"
          >
            <button
              onClick={onClose}
              aria-label="Close size guide"
              className="absolute top-4 right-4 p-2 text-[#6E625B] hover:text-[#2C221E] cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            <p className="text-[11px] uppercase tracking-[0.2em] text-[#B89758]">
              VEDARA Atelier Fit
            </p>
            <h3 className="font-serif text-2xl sm:text-3xl text-[#2C221E] mt-1 mb-4">
              Size & Measurement Guide
            </h3>
            <p className="text-xs text-[#6E625B] leading-relaxed mb-6">
              All measurements below are body measurements in inches. Our silhouettes are tailored with a comfortable margin for bespoke alterations.
            </p>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="border-b border-[#2C221E] text-[10px] uppercase tracking-[0.16em] text-[#6E625B]">
                    <th className="py-2.5 pr-4">Size</th>
                    <th className="py-2.5 px-3">UK</th>
                    <th className="py-2.5 px-3">Bust</th>
                    <th className="py-2.5 px-3">Waist</th>
                    <th className="py-2.5 pl-3">Hip</th>
                  </tr>
                </thead>
                <tbody>
                  {SIZE_CHART.map((row) => (
                    <tr key={row.size} className="border-b border-[#E5DDD3]">
                      <td className="py-3 pr-4 font-medium text-[#2C221E]">{row.size}</td>
                      <td className="py-3 px-3 text-[#6E625B]">{row.uk}</td>
                      <td className="py-3 px-3 text-[#2C221E]">{row.bust}</td>
                      <td className="py-3 px-3 text-[#2C221E]">{row.waist}</td>
                      <td className="py-3 pl-3 text-[#2C221E]">{row.hip}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="mt-6 bg-[#F2ECE4] p-4 text-xs text-[#2C221E] leading-relaxed">
              <strong className="font-medium">Bespoke Sizing Available:</strong> Need custom length, sleeve, or blouse measurements? Message our atelier directly via WhatsApp for complimentary fitting guidance.
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
