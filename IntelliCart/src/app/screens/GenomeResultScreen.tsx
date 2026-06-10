import { motion } from 'motion/react';
import { useNavigate } from 'react-router';
import AutoAwesomeRounded from '@mui/icons-material/AutoAwesomeRounded';
import TrendingUpRounded from '@mui/icons-material/TrendingUpRounded';
import TrackChangesRounded from '@mui/icons-material/TrackChangesRounded';
import BoltRounded from '@mui/icons-material/BoltRounded';
import CheckroomRounded from '@mui/icons-material/CheckroomRounded';
import ShoppingBagRounded from '@mui/icons-material/ShoppingBagRounded';
import EmojiEventsRounded from '@mui/icons-material/EmojiEventsRounded';
import ArrowForwardRounded from '@mui/icons-material/ArrowForwardRounded';

const ACCENT = '#6c47ff';

const TRAITS = [
  { label: 'Research Depth', value: 94, color: ACCENT },
  { label: 'Brand Loyalty', value: 78, color: '#8b5cf6' },
  { label: 'Deal Sensitivity', value: 62, color: '#a78bfa' },
  { label: 'Sustainability', value: 55, color: '#22c55e' },
];

const INSIGHTS = [
  {
    Icon: TrackChangesRounded,
    iconColor: ACCENT,
    iconBg: '#f5f3ff',
    title: 'Your Shopping Style',
    desc: 'You research thoroughly before purchasing, focusing on long-term value and tech innovation.',
    tag: 'Strategic Planner',
    tagColor: ACCENT,
    tagBg: '#ede9fe',
  },
  {
    Icon: TrendingUpRounded,
    iconColor: '#22c55e',
    iconBg: '#f0fdf4',
    title: 'Brand Affinity',
    desc: 'Strong preference for Apple, Sony, and premium tech brands. Values quality over price.',
    tag: 'Premium Taste',
    tagColor: '#15803d',
    tagBg: '#dcfce7',
  },
  {
    Icon: BoltRounded,
    iconColor: '#f59e0b',
    iconBg: '#fffbeb',
    title: 'AI Prediction',
    desc: 'Next likely purchase: Premium noise-cancelling headphones or a smartwatch upgrade.',
    tag: '87% confident',
    tagColor: '#92400e',
    tagBg: '#fef3c7',
  },
];

function TraitBar({ label, value, color, delay }: { label: string; value: number; color: string; delay: number }) {
  return (
    <div>
      <div className="flex items-center justify-between mb-1.5">
        <span style={{ fontSize: '12px', fontWeight: 600, color: '#374151' }}>{label}</span>
        <span style={{ fontSize: '12px', fontWeight: 700, color }}>{value}%</span>
      </div>
      <div className="h-2 rounded-full overflow-hidden" style={{ background: '#f3f4f6' }}>
        <motion.div
          className="h-full rounded-full"
          initial={{ width: 0 }}
          animate={{ width: `${value}%` }}
          transition={{ duration: 0.8, delay, ease: 'easeOut' }}
          style={{ background: color }}
        />
      </div>
    </div>
  );
}

export function GenomeResultScreen() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen pb-10" style={{ background: '#f8f9fc' }}>

      {/* Hero section */}
      <div
        className="px-4 pt-14 pb-8 relative overflow-hidden"
        style={{ background: `linear-gradient(145deg, #1a0533 0%, #2d1065 100%)` }}
      >
        {/* Decorative rings */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none" style={{ opacity: 0.06 }}>
          <div className="w-80 h-80 rounded-full border-2 border-white" />
        </div>
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none" style={{ opacity: 0.04 }}>
          <div className="w-56 h-56 rounded-full border-2 border-white" />
        </div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center relative z-10"
        >
          {/* Score ring */}
          <div className="relative w-28 h-28 mx-auto mb-5">
            <svg viewBox="0 0 100 100" className="w-full h-full -rotate-90">
              <circle cx="50" cy="50" r="42" fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth="8" />
              <motion.circle
                cx="50" cy="50" r="42"
                fill="none"
                stroke="url(#grad)"
                strokeWidth="8"
                strokeLinecap="round"
                strokeDasharray="264"
                initial={{ strokeDashoffset: 264 }}
                animate={{ strokeDashoffset: 264 - (264 * 92) / 100 }}
                transition={{ duration: 1.2, delay: 0.3, ease: 'easeOut' }}
              />
              <defs>
                <linearGradient id="grad" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#a78bfa" />
                  <stop offset="100%" stopColor="#6c47ff" />
                </linearGradient>
              </defs>
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span style={{ fontSize: '28px', fontWeight: 800, color: '#fff', lineHeight: 1 }}>92</span>
              <span style={{ fontSize: '10px', color: 'rgba(255,255,255,0.6)', fontWeight: 600 }}>IQ Score</span>
            </div>
          </div>

          <div
            className="inline-flex items-center gap-1.5 px-3 py-1.5 mb-3"
            style={{ background: 'rgba(108,71,255,0.3)', borderRadius: '20px', border: '1px solid rgba(167,139,250,0.3)' }}
          >
            <AutoAwesomeRounded sx={{ fontSize: 12, color: '#a78bfa' }} />
            <span style={{ fontSize: '11px', fontWeight: 700, color: '#c4b5fd', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
              IntelliSense Ready
            </span>
          </div>

          <p className="text-white mb-1" style={{ fontSize: '22px', fontWeight: 800 }}>
            Your IntelliSense
          </p>
          <p style={{ fontSize: '22px', fontWeight: 800, color: '#a78bfa' }}>is Ready!</p>
          <p className="mt-2" style={{ fontSize: '14px', color: 'rgba(255,255,255,0.6)' }}>
            You're a <span style={{ color: '#c4b5fd', fontWeight: 700 }}>Strategic Tech Shopper</span>
          </p>
        </motion.div>
      </div>

      <div className="px-4 py-5 space-y-4 pb-36">

        {/* Genome Traits */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-white rounded-xl p-4"
          style={{ border: '1px solid #f3f4f6' }}
        >
          <div className="flex items-center gap-2 mb-4">
            <EmojiEventsRounded sx={{ fontSize: 16, color: ACCENT }} />
            <p style={{ fontSize: '14px', fontWeight: 700, color: '#111827' }}>IntelliSense Traits</p>
          </div>
          <div className="space-y-3.5">
            {TRAITS.map((t, i) => (
              <TraitBar key={t.label} {...t} delay={0.4 + i * 0.1} />
            ))}
          </div>
        </motion.div>

        {/* Insight cards */}
        {INSIGHTS.map((ins, i) => (
          <motion.div
            key={ins.title}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35 + i * 0.1 }}
            className="bg-white rounded-xl p-4"
            style={{ border: '1px solid #f3f4f6' }}
          >
            <div className="flex items-start gap-3">
              <div
                className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0"
                style={{ background: ins.iconBg }}
              >
                <ins.Icon sx={{ fontSize: 20, color: ins.iconColor }} />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1 flex-wrap">
                  <p style={{ fontSize: '14px', fontWeight: 700, color: '#111827' }}>{ins.title}</p>
                  <span
                    className="px-2 py-0.5"
                    style={{
                      borderRadius: '20px',
                      background: ins.tagBg,
                      fontSize: '10px',
                      fontWeight: 700,
                      color: ins.tagColor,
                    }}
                  >
                    {ins.tag}
                  </span>
                </div>
                <p style={{ fontSize: '13px', color: '#6b7280', lineHeight: 1.6 }}>{ins.desc}</p>
              </div>
            </div>
          </motion.div>
        ))}

        {/* AI picks teaser */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.65 }}
          className="p-4"
          style={{
            borderRadius: '12px',
            background: 'linear-gradient(135deg, #f5f3ff 0%, #ede9fe 100%)',
            border: `1px solid #ddd6fe`,
          }}
        >
          <div className="flex items-center gap-2 mb-3">
            <CheckroomRounded sx={{ fontSize: 16, color: ACCENT }} />
            <p style={{ fontSize: '13px', fontWeight: 700, color: '#111827' }}>AI-Curated Picks Unlocked</p>
          </div>
          <p style={{ fontSize: '12px', color: '#6b7280', lineHeight: 1.6 }}>
            Your feed is now personalised. Expect smarter recommendations, exclusive deals, and AI outfit suggestions tailored to your IntelliSense.
          </p>
          <div className="flex gap-2 mt-3">
            {['Tech', 'Wireless', 'Premium', 'Minimalist'].map((tag) => (
              <span
                key={tag}
                className="px-2.5 py-1"
                style={{ borderRadius: '20px', background: '#fff', fontSize: '11px', fontWeight: 600, color: ACCENT, border: '1px solid #ddd6fe' }}
              >
                {tag}
              </span>
            ))}
          </div>
        </motion.div>

      </div>

      {/* Sticky CTAs — always visible */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-border px-4 py-4 pb-8" style={{ zIndex: 30 }}>
        <div className="space-y-2.5">
          <button
            onClick={() => navigate('/home')}
            className="w-full py-4 flex items-center justify-center gap-2"
            style={{
              borderRadius: '12px',
              background: `linear-gradient(135deg, ${ACCENT}, #8b5cf6)`,
              color: '#fff',
              fontSize: '15px',
              fontWeight: 700,
            }}
          >
            <ShoppingBagRounded sx={{ fontSize: 18 }} />
            Start Shopping
            <ArrowForwardRounded sx={{ fontSize: 16 }} />
          </button>
          <button
            onClick={() => navigate('/explore')}
            className="w-full py-3.5 flex items-center justify-center gap-2"
            style={{
              borderRadius: '12px',
              background: '#f8f9fc',
              border: '1.5px solid #e5e7eb',
              color: '#374151',
              fontSize: '14px',
              fontWeight: 600,
            }}
          >
            <AutoAwesomeRounded sx={{ fontSize: 16, color: ACCENT }} />
            Explore AI Trends
          </button>
        </div>
      </div>
    </div>
  );
}
