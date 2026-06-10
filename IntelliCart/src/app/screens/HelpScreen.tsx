import { useState } from 'react';
import { useNavigate } from 'react-router';
import ArrowBackIosNewRounded from '@mui/icons-material/ArrowBackIosNewRounded';
import KeyboardArrowDownRounded from '@mui/icons-material/KeyboardArrowDownRounded';
import KeyboardArrowUpRounded from '@mui/icons-material/KeyboardArrowUpRounded';
import ChatRounded from '@mui/icons-material/ChatRounded';
import PhoneRounded from '@mui/icons-material/PhoneRounded';
import MailRounded from '@mui/icons-material/MailRounded';
import { motion, AnimatePresence } from 'motion/react';
import { BottomNav } from '../components/BottomNav';

const FAQS = [
  { q: 'How does the AI IntelliSense work?', a: 'Your IntelliSense is built by analyzing your browsing, purchases, and wishlist behaviour. Over time it improves to give you more accurate recommendations tailored to your taste.' },
  { q: 'Can I return an item?', a: 'Yes! Most items are eligible for a 30-day return window. AI-flagged low-return-risk items can be returned hassle-free. Initiate returns from My Orders → Return.' },
  { q: 'How accurate is AI Size Recommendation?', a: 'Our AI Size Recommendation is 89% accurate based on buyer data. It factors in brand sizing patterns, your past purchases, and review data from buyers with similar body profiles.' },
  { q: 'What is the Virtual Try-On feature?', a: 'Virtual Try-On lets you see how an outfit looks on you by uploading a photo. Our AI overlays the selected garment onto your image and supports colour switching.' },
  { q: 'How do Price Alerts work?', a: 'Set a target price for any item. We monitor prices in real-time and notify you the moment the price drops to or below your target.' },
  { q: 'Is my payment information secure?', a: 'Yes. All payments are processed through PCI-DSS compliant gateways. We never store your card details on our servers.' },
];

export function HelpScreen() {
  const navigate = useNavigate();
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  return (
    <div className="min-h-screen bg-background pb-24">
      <div className="bg-white border-b border-border px-4 py-3 flex items-center gap-3 sticky top-0 z-20">
        <button onClick={() => navigate('/profile')} className="text-foreground">
          <ArrowBackIosNewRounded sx={{ fontSize: 20 }} />
        </button>
        <p style={{ fontSize: '16px', fontWeight: 700 }}>Help & Support</p>
      </div>

      {/* Contact options */}
      <div className="px-4 py-4 grid grid-cols-3 gap-3">
        {[
          { icon: ChatRounded, label: 'Live Chat', sub: 'Avg 2 min reply', color: '#6c47ff' },
          { icon: PhoneRounded, label: 'Call Us', sub: '9 AM – 9 PM', color: '#6366F1' },
          { icon: MailRounded, label: 'Email', sub: '24h response', color: '#22C55E' },
        ].map(({ icon: Icon, label, sub, color }) => (
          <button
            key={label}
            className="bg-white flex flex-col items-center gap-2 py-4 px-2"
            style={{ borderRadius: '4px', border: '1px solid #F3F4F6' }}
          >
            <div className="w-10 h-10 rounded-full flex items-center justify-center" style={{ background: `${color}15` }}>
              <Icon sx={{ fontSize: 20, color }} />
            </div>
            <p className="text-sm" style={{ fontWeight: 700, color: '#111827' }}>{label}</p>
            <p className="text-xs text-text-secondary">{sub}</p>
          </button>
        ))}
      </div>

      {/* FAQ */}
      <div className="px-4 pb-4">
        <p className="text-xs uppercase tracking-wider text-text-secondary mb-3" style={{ fontWeight: 700 }}>
          Frequently Asked Questions
        </p>
        <div className="space-y-2">
          {FAQS.map((faq, i) => (
            <div
              key={i}
              className="bg-white overflow-hidden"
              style={{ borderRadius: '4px', border: '1px solid #F3F4F6' }}
            >
              <button
                className="w-full flex items-center justify-between px-4 py-3.5 text-left"
                onClick={() => setOpenFaq(openFaq === i ? null : i)}
              >
                <p className="text-sm pr-3" style={{ fontWeight: 600, color: '#111827', lineHeight: 1.4 }}>{faq.q}</p>
                {openFaq === i
                  ? <KeyboardArrowUpRounded sx={{ fontSize: 16, color: '#9CA3AF' }} className="flex-shrink-0" />
                  : <KeyboardArrowDownRounded sx={{ fontSize: 16, color: '#9CA3AF' }} className="flex-shrink-0" />
                }
              </button>
              <AnimatePresence>
                {openFaq === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                    className="overflow-hidden"
                  >
                    <p className="px-4 pb-4 text-sm text-text-secondary" style={{ lineHeight: 1.6 }}>{faq.a}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>

      <BottomNav />
    </div>
  );
}
