import { useState } from 'react';
import { useNavigate } from 'react-router';
import AutoAwesomeRounded from '@mui/icons-material/AutoAwesomeRounded';
import ArrowBackIosNewRounded from '@mui/icons-material/ArrowBackIosNewRounded';
import CheckRounded from '@mui/icons-material/CheckRounded';
import CheckroomRounded from '@mui/icons-material/CheckroomRounded';
import HomeRounded from '@mui/icons-material/HomeRounded';
import SportsBasketballRounded from '@mui/icons-material/SportsBasketballRounded';
import AutoFixHighRounded from '@mui/icons-material/AutoFixHighRounded';
import MenuBookRounded from '@mui/icons-material/MenuBookRounded';
import DevicesRounded from '@mui/icons-material/DevicesRounded';
import type { SvgIconComponent } from '@mui/icons-material';
import { motion } from 'motion/react';

const ACCENT = '#6c47ff';

const INTEREST_OPTIONS: { id: string; label: string; Icon: SvgIconComponent; color: string; bg: string }[] = [
  { id: 'fashion', label: 'Fashion', Icon: CheckroomRounded, color: '#a855f7', bg: '#fdf4ff' },
  { id: 'home', label: 'Home', Icon: HomeRounded, color: '#3b82f6', bg: '#eff6ff' },
  { id: 'sports', label: 'Sports', Icon: SportsBasketballRounded, color: '#f59e0b', bg: '#fffbeb' },
  { id: 'beauty', label: 'Beauty', Icon: AutoFixHighRounded, color: '#ec4899', bg: '#fdf2f8' },
  { id: 'books', label: 'Books', Icon: MenuBookRounded, color: '#22c55e', bg: '#f0fdf4' },
  { id: 'tech', label: 'Tech', Icon: DevicesRounded, color: '#6c47ff', bg: '#f5f3ff' },
];

const BRAND_OPTIONS = [
  { id: 'apple', label: 'Apple', sub: 'Tech' },
  { id: 'nike', label: 'Nike', sub: 'Sportswear' },
  { id: 'samsung', label: 'Samsung', sub: 'Electronics' },
  { id: 'adidas', label: 'Adidas', sub: 'Athletic' },
  { id: 'sony', label: 'Sony', sub: 'Electronics' },
  { id: 'zara', label: 'Zara', sub: 'Fashion' },
  { id: 'hm', label: 'H&M', sub: 'Fashion' },
  { id: 'dell', label: 'Dell', sub: 'Computing' },
];

const BUDGET_OPTIONS = [
  { id: 'budget', label: 'Budget-Conscious', sub: 'Best value every time', range: 'Under ₹2,000' },
  { id: 'mid', label: 'Mid-Range', sub: 'Quality meets affordability', range: '₹2K – ₹8K' },
  { id: 'premium', label: 'Premium', sub: 'Quality-first mindset', range: '₹8K – ₹25K' },
  { id: 'luxury', label: 'Luxury', sub: 'Only the finest', range: '₹25K+' },
];

const PERSONALITY_OPTIONS = [
  { id: 'strategic', label: 'Strategic Planner', sub: 'Research before every buy' },
  { id: 'impulsive', label: 'Impulse Buyer', sub: 'Love spontaneous finds' },
  { id: 'researcher', label: 'Deep Researcher', sub: 'Compare everything' },
  { id: 'trendsetter', label: 'Trendsetter', sub: 'Always first to discover' },
];

const SUSTAINABILITY_OPTIONS = [
  { id: 'high', label: 'High Priority', sub: 'Eco-friendly choices always', dot: '#22c55e' },
  { id: 'moderate', label: 'Moderate', sub: 'Balance is key', dot: '#f59e0b' },
  { id: 'low', label: 'Low Priority', sub: 'Price and quality first', dot: '#9ca3af' },
];

function SectionHeader({ number, title, subtitle }: { number: number; title: string; subtitle: string }) {
  return (
    <div className="flex items-start gap-3 mb-4">
      <div
        className="w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5"
        style={{ background: ACCENT }}
      >
        <span style={{ fontSize: '11px', fontWeight: 800, color: '#fff' }}>{number}</span>
      </div>
      <div>
        <p style={{ fontSize: '15px', fontWeight: 800, color: '#111827' }}>{title}</p>
        <p style={{ fontSize: '12px', color: '#6b7280', marginTop: '2px' }}>{subtitle}</p>
      </div>
    </div>
  );
}

export function GenomeSetupScreen() {
  const navigate = useNavigate();
  const [interests, setInterests] = useState<string[]>([]);
  const [brands, setBrands] = useState<string[]>([]);
  const [budget, setBudget] = useState('');
  const [personality, setPersonality] = useState('');
  const [sustainability, setSustainability] = useState('');

  const toggle = (id: string, list: string[], setter: (l: string[]) => void) => {
    setter(list.includes(id) ? list.filter(i => i !== id) : [...list, id]);
  };

  const handleComplete = () => navigate('/genome-result');

  return (
    <div className="min-h-screen" style={{ background: '#f8f9fc' }}>
      {/* Header */}
      <div className="bg-white border-b border-border px-4 pt-12 pb-4 sticky top-0 z-10">
        <div className="flex items-center gap-3">
          <button
            onClick={() => navigate(-1)}
            className="w-8 h-8 flex items-center justify-center rounded-full flex-shrink-0"
            style={{ background: '#f3f4f6' }}
          >
            <ArrowBackIosNewRounded sx={{ fontSize: 14, color: '#374151' }} />
          </button>
          <div className="flex-1">
            <div className="flex items-center gap-1.5">
              <AutoAwesomeRounded sx={{ fontSize: 13, color: ACCENT }} />
              <span style={{ fontSize: '11px', fontWeight: 700, color: ACCENT, textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                AI Personalisation
              </span>
            </div>
            <p style={{ fontSize: '16px', fontWeight: 800, color: '#111827' }}>Build Your IntelliSense</p>
          </div>
        </div>
      </div>

      <div className="px-4 py-5 space-y-6 pb-32">

        {/* Intro banner */}
        <div
          className="p-4 flex items-center gap-3"
          style={{ background: '#f5f3ff', borderRadius: '12px', border: '1px solid #ede9fe' }}
        >
          <div
            className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0"
            style={{ background: ACCENT }}
          >
            <AutoAwesomeRounded sx={{ fontSize: 20, color: '#fff' }} />
          </div>
          <p style={{ fontSize: '12px', color: '#4c1d95', lineHeight: 1.6 }}>
            Answer a few quick questions and our AI will build a personalised shopping profile just for you.
          </p>
        </div>

        {/* Section 1 — Interests */}
        <div className="bg-white rounded-xl p-4" style={{ border: '1px solid #f3f4f6' }}>
          <SectionHeader number={1} title="What interests you?" subtitle="Pick all that apply" />
          <div className="grid grid-cols-3 gap-2.5">
            {INTEREST_OPTIONS.map((opt, i) => {
              const active = interests.includes(opt.id);
              return (
                <motion.button
                  key={opt.id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.04 }}
                  whileTap={{ scale: 0.96 }}
                  onClick={() => toggle(opt.id, interests, setInterests)}
                  className="flex flex-col items-center justify-center py-4 gap-2 relative"
                  style={{
                    borderRadius: '10px',
                    background: active ? opt.color : opt.bg,
                    border: `1.5px solid ${active ? opt.color : 'transparent'}`,
                    transition: 'all 0.2s',
                  }}
                >
                  {active && (
                    <div
                      className="absolute top-2 right-2 w-4 h-4 rounded-full flex items-center justify-center"
                      style={{ background: 'rgba(255,255,255,0.3)' }}
                    >
                      <CheckRounded sx={{ fontSize: 10, color: '#fff' }} />
                    </div>
                  )}
                  <opt.Icon sx={{ fontSize: 22, color: active ? '#fff' : opt.color }} />
                  <span style={{ fontSize: '11px', fontWeight: 700, color: active ? '#fff' : '#374151' }}>
                    {opt.label}
                  </span>
                </motion.button>
              );
            })}
          </div>
        </div>

        {/* Section 2 — Brands */}
        <div className="bg-white rounded-xl p-4" style={{ border: '1px solid #f3f4f6' }}>
          <SectionHeader number={2} title="Favourite Brands" subtitle="Select brands you shop from" />
          <div className="flex flex-wrap gap-2">
            {BRAND_OPTIONS.map((opt) => {
              const active = brands.includes(opt.id);
              return (
                <motion.button
                  key={opt.id}
                  whileTap={{ scale: 0.96 }}
                  onClick={() => toggle(opt.id, brands, setBrands)}
                  className="flex items-center gap-1.5 px-3 py-2"
                  style={{
                    borderRadius: '20px',
                    background: active ? ACCENT : '#f3f4f6',
                    border: `1.5px solid ${active ? ACCENT : 'transparent'}`,
                    transition: 'all 0.2s',
                  }}
                >
                  {active && <CheckRounded sx={{ fontSize: 11, color: '#fff' }} />}
                  <span style={{ fontSize: '13px', fontWeight: 600, color: active ? '#fff' : '#374151' }}>
                    {opt.label}
                  </span>
                  <span style={{ fontSize: '10px', color: active ? 'rgba(255,255,255,0.7)' : '#9ca3af' }}>
                    {opt.sub}
                  </span>
                </motion.button>
              );
            })}
          </div>
        </div>

        {/* Section 3 — Budget */}
        <div className="bg-white rounded-xl p-4" style={{ border: '1px solid #f3f4f6' }}>
          <SectionHeader number={3} title="Your Budget Range" subtitle="We'll surface deals within your comfort zone" />
          <div className="grid grid-cols-2 gap-2.5">
            {BUDGET_OPTIONS.map((opt) => {
              const active = budget === opt.id;
              return (
                <motion.button
                  key={opt.id}
                  whileTap={{ scale: 0.97 }}
                  onClick={() => setBudget(opt.id)}
                  className="flex flex-col items-start p-3.5 text-left"
                  style={{
                    borderRadius: '10px',
                    background: active ? '#f5f3ff' : '#f8f9fc',
                    border: `1.5px solid ${active ? ACCENT : '#e5e7eb'}`,
                    transition: 'all 0.2s',
                  }}
                >
                  <div className="flex items-center justify-between w-full mb-2">
                    <span style={{ fontSize: '11px', fontWeight: 700, color: active ? ACCENT : '#9ca3af', textTransform: 'uppercase', letterSpacing: '0.3px' }}>
                      {opt.range}
                    </span>
                    <div
                      className="w-4 h-4 rounded-full border-2 flex items-center justify-center"
                      style={{ borderColor: active ? ACCENT : '#d1d5db', background: active ? ACCENT : 'transparent' }}
                    >
                      {active && <CheckRounded sx={{ fontSize: 10, color: '#fff' }} />}
                    </div>
                  </div>
                  <p style={{ fontSize: '13px', fontWeight: 700, color: active ? ACCENT : '#111827' }}>{opt.label}</p>
                  <p style={{ fontSize: '11px', color: '#9ca3af', marginTop: '2px' }}>{opt.sub}</p>
                </motion.button>
              );
            })}
          </div>
        </div>

        {/* Section 4 — Personality */}
        <div className="bg-white rounded-xl p-4" style={{ border: '1px solid #f3f4f6' }}>
          <SectionHeader number={4} title="Shopping Personality" subtitle="How would you describe your buying style?" />
          <div className="grid grid-cols-2 gap-2.5">
            {PERSONALITY_OPTIONS.map((opt) => {
              const active = personality === opt.id;
              return (
                <motion.button
                  key={opt.id}
                  whileTap={{ scale: 0.97 }}
                  onClick={() => setPersonality(opt.id)}
                  className="flex flex-col items-start p-3.5 text-left"
                  style={{
                    borderRadius: '10px',
                    background: active ? '#f5f3ff' : '#f8f9fc',
                    border: `1.5px solid ${active ? ACCENT : '#e5e7eb'}`,
                    transition: 'all 0.2s',
                  }}
                >
                  <div className="flex items-center justify-between w-full mb-2">
                    <div
                      className="w-4 h-4 rounded-full border-2 flex items-center justify-center"
                      style={{ borderColor: active ? ACCENT : '#d1d5db', background: active ? ACCENT : 'transparent' }}
                    >
                      {active && <CheckRounded sx={{ fontSize: 10, color: '#fff' }} />}
                    </div>
                  </div>
                  <p style={{ fontSize: '13px', fontWeight: 700, color: active ? ACCENT : '#111827' }}>{opt.label}</p>
                  <p style={{ fontSize: '11px', color: '#9ca3af', marginTop: '2px' }}>{opt.sub}</p>
                </motion.button>
              );
            })}
          </div>
        </div>

        {/* Section 5 — Sustainability */}
        <div className="bg-white rounded-xl p-4" style={{ border: '1px solid #f3f4f6' }}>
          <SectionHeader number={5} title="Sustainability Values" subtitle="How much does eco-friendliness matter to you?" />
          <div className="space-y-2.5">
            {SUSTAINABILITY_OPTIONS.map((opt) => {
              const active = sustainability === opt.id;
              return (
                <motion.button
                  key={opt.id}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => setSustainability(opt.id)}
                  className="w-full flex items-center gap-3 px-4 py-3.5 text-left"
                  style={{
                    borderRadius: '10px',
                    background: active ? '#f5f3ff' : '#f8f9fc',
                    border: `1.5px solid ${active ? ACCENT : '#e5e7eb'}`,
                    transition: 'all 0.2s',
                  }}
                >
                  <div className="w-2.5 h-2.5 rounded-full flex-shrink-0" style={{ background: opt.dot }} />
                  <div className="flex-1">
                    <p style={{ fontSize: '13px', fontWeight: 700, color: active ? ACCENT : '#111827' }}>{opt.label}</p>
                    <p style={{ fontSize: '11px', color: '#9ca3af' }}>{opt.sub}</p>
                  </div>
                  <div
                    className="w-4 h-4 rounded-full border-2 flex items-center justify-center flex-shrink-0"
                    style={{ borderColor: active ? ACCENT : '#d1d5db', background: active ? ACCENT : 'transparent' }}
                  >
                    {active && <CheckRounded sx={{ fontSize: 10, color: '#fff' }} />}
                  </div>
                </motion.button>
              );
            })}
          </div>
        </div>

      </div>

      {/* Sticky footer CTA */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-border px-4 py-4 pb-8">
        <motion.button
          whileTap={{ scale: 0.98 }}
          onClick={handleComplete}
          className="w-full py-4 flex items-center justify-center gap-2"
          style={{
            borderRadius: '12px',
            background: `linear-gradient(135deg, ${ACCENT}, #8b5cf6)`,
            color: '#fff',
            fontSize: '15px',
            fontWeight: 700,
          }}
        >
          <AutoAwesomeRounded sx={{ fontSize: 18 }} />
          Generate My IntelliSense
        </motion.button>
      </div>
    </div>
  );
}
