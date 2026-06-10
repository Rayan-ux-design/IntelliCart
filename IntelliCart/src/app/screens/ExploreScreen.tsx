import { useState } from 'react';
import { useNavigate } from 'react-router';
import SearchRounded from '@mui/icons-material/SearchRounded';
import TrendingUpRounded from '@mui/icons-material/TrendingUpRounded';
import TrendingDownRounded from '@mui/icons-material/TrendingDownRounded';
import AutoAwesomeRounded from '@mui/icons-material/AutoAwesomeRounded';
import ChevronRightRounded from '@mui/icons-material/ChevronRightRounded';
import OpenInNewRounded from '@mui/icons-material/OpenInNewRounded';
import VisibilityRounded from '@mui/icons-material/VisibilityRounded';
import DiamondRounded from '@mui/icons-material/DiamondRounded';
import WorkRounded from '@mui/icons-material/WorkRounded';
import NightsStayRounded from '@mui/icons-material/NightsStayRounded';
import WbSunnyRounded from '@mui/icons-material/WbSunnyRounded';
import CelebrationRounded from '@mui/icons-material/CelebrationRounded';
import BeachAccessRounded from '@mui/icons-material/BeachAccessRounded';
import type { SvgIconComponent } from '@mui/icons-material';
import { motion, AnimatePresence } from 'motion/react';
import { BottomNav } from '../components/BottomNav';

const ACCENT = '#6c47ff';

const FILTER_CHIPS = ['All', 'Trending', 'New', 'Your Style', 'Offers'];

const AI_TRENDS = [
  { rank: 1, name: 'Linen Co-ords', category: 'Women', change: +34, hot: true, desc: 'Breathable sets dominating summer 2026' },
  { rank: 2, name: 'Gorpcore Sneakers', category: 'Footwear', change: +28, hot: true, desc: 'Trail-ready aesthetics going mainstream' },
  { rank: 3, name: 'Barrel Jeans', category: 'Denim', change: +22, hot: false, desc: 'Wide-leg relaxed fit overtaking skinny' },
  { rank: 4, name: 'Lace Details', category: 'Women', change: +19, hot: false, desc: 'Delicate trim on everyday basics' },
  { rank: 5, name: 'Utility Vests', category: 'Men', change: +15, hot: false, desc: 'Functional layering pieces in neutral tones' },
  { rank: 6, name: 'Kitten Heels', category: 'Footwear', change: -8, hot: false, desc: 'Comfort-heel revival slowing down' },
];

const OCCASIONS: { id: string; label: string; Icon: SvgIconComponent; iconColor: string; color: string; border: string }[] = [
  { id: 'wedding', label: 'Wedding Guest', Icon: DiamondRounded, iconColor: '#a855f7', color: '#fdf2ff', border: '#e9d5ff' },
  { id: 'office', label: 'Office Edit', Icon: WorkRounded, iconColor: '#3b82f6', color: '#eff6ff', border: '#bfdbfe' },
  { id: 'date', label: 'Date Night', Icon: NightsStayRounded, iconColor: '#f43f5e', color: '#fff1f2', border: '#fecdd3' },
  { id: 'weekend', label: 'Casual Weekend', Icon: WbSunnyRounded, iconColor: '#f59e0b', color: '#fffbeb', border: '#fde68a' },
  { id: 'festival', label: 'Festival', Icon: CelebrationRounded, iconColor: '#22c55e', color: '#f0fdf4', border: '#bbf7d0' },
  { id: 'beach', label: 'Beach Day', Icon: BeachAccessRounded, iconColor: '#0ea5e9', color: '#f0f9ff', border: '#bae6fd' },
];

const BUDGET_PRESETS = [2000, 5000, 10000, 15000];

const STYLIST_PROMPTS = [
  '👗 Wedding outfit',
  '💼 Office wear',
  '🏖️ Beach look',
  '💰 Under ₹3000',
];

export function ExploreScreen() {
  const navigate = useNavigate();
  const [activeFilter, setActiveFilter] = useState('All');
  const [selectedBudget, setSelectedBudget] = useState(5000);
  const [expandedTrend, setExpandedTrend] = useState<number | null>(null);

  return (
    <div className="min-h-screen bg-background pb-24">
      {/* Header */}
      <div className="bg-white border-b border-border px-4 py-3 sticky top-0 z-20">
        <div className="flex items-center justify-between mb-3">
          <p style={{ fontSize: '18px', fontWeight: 800, color: '#111827' }}>Explore</p>
          <div
            className="flex items-center gap-1 px-2 py-1"
            style={{ background: '#f0ebff', borderRadius: '20px' }}
          >
            <AutoAwesomeRounded sx={{ fontSize: 12, color: ACCENT }} />
            <span style={{ fontSize: '10px', fontWeight: 700, color: ACCENT }}>AI Powered</span>
          </div>
        </div>
        {/* Search bar */}
        <div
          className="flex items-center gap-2 px-3 py-2.5"
          style={{ background: '#F3F4F6', borderRadius: '8px', cursor: 'text' }}
          onClick={() => navigate('/search')}
        >
          <SearchRounded sx={{ fontSize: 16, color: '#9CA3AF' }} className="flex-shrink-0" />
          <span className="text-sm text-text-secondary">Search trends, styles, brands…</span>
        </div>
      </div>

      {/* Filter chips */}
      <div className="flex gap-2 px-4 py-3 overflow-x-auto scrollbar-none">
        {FILTER_CHIPS.map((chip) => (
          <button
            key={chip}
            onClick={() => setActiveFilter(chip)}
            className="flex-shrink-0 px-4 py-1.5 text-xs"
            style={{
              borderRadius: '20px',
              fontWeight: 600,
              background: activeFilter === chip ? ACCENT : '#F3F4F6',
              color: activeFilter === chip ? '#fff' : '#6B7280',
              border: 'none',
              transition: 'all 0.2s',
            }}
          >
            {chip}
          </button>
        ))}
      </div>

      {/* AI Trend Intelligence */}
      <section className="px-4 mb-5">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <TrendingUpRounded sx={{ fontSize: 16, color: ACCENT }} />
            <p style={{ fontSize: '14px', fontWeight: 700, color: '#111827' }}>AI Trend Intelligence</p>
          </div>
          <span style={{ fontSize: '10px', color: ACCENT, fontWeight: 600 }}>LIVE</span>
        </div>

        <div className="space-y-2">
          {AI_TRENDS.map((trend, i) => (
            <motion.div
              key={trend.rank}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.05 }}
              className="bg-white"
              style={{ borderRadius: '8px', border: '1px solid #F3F4F6', overflow: 'hidden' }}
            >
              <button
                className="w-full flex items-center gap-3 px-3 py-3 text-left"
                onClick={() => setExpandedTrend(expandedTrend === trend.rank ? null : trend.rank)}
              >
                <span
                  className="w-6 h-6 flex items-center justify-center flex-shrink-0"
                  style={{ fontSize: '11px', fontWeight: 800, color: '#9CA3AF' }}
                >
                  #{trend.rank}
                </span>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <p className="text-sm truncate" style={{ fontWeight: 600, color: '#111827' }}>
                      {trend.name}
                    </p>
                    {trend.hot && (
                      <span
                        className="flex-shrink-0 px-1.5 py-0.5"
                        style={{ background: '#fff1f0', borderRadius: '4px', fontSize: '9px', fontWeight: 700, color: '#ef4444' }}
                      >
                        🔥 HOT
                      </span>
                    )}
                  </div>
                  <p style={{ fontSize: '11px', color: '#9CA3AF' }}>{trend.category}</p>
                </div>
                <div className="flex items-center gap-1 flex-shrink-0">
                  {trend.change > 0 ? (
                    <TrendingUpRounded sx={{ fontSize: 12, color: '#22C55E' }} />
                  ) : (
                    <TrendingDownRounded sx={{ fontSize: 12, color: '#EF4444' }} />
                  )}
                  <span
                    style={{
                      fontSize: '12px',
                      fontWeight: 700,
                      color: trend.change > 0 ? '#22C55E' : '#EF4444',
                    }}
                  >
                    {trend.change > 0 ? '+' : ''}{trend.change}%
                  </span>
                </div>
              </button>
              <AnimatePresence>
                {expandedTrend === trend.rank && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                    style={{ overflow: 'hidden' }}
                  >
                    <div
                      className="px-3 pb-3 flex items-center justify-between"
                      style={{ borderTop: '1px solid #F3F4F6' }}
                    >
                      <p className="text-xs text-text-secondary flex-1 pt-2">{trend.desc}</p>
                      <button
                        onClick={() => navigate('/search')}
                        className="flex items-center gap-1 px-3 py-1.5 ml-3 flex-shrink-0"
                        style={{ background: ACCENT, borderRadius: '4px', color: '#fff', fontSize: '11px', fontWeight: 700 }}
                      >
                        Shop <OpenInNewRounded sx={{ fontSize: 12 }} />
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Occasion Shopping */}
      <section className="px-4 mb-5">
        <div className="flex items-center justify-between mb-3">
          <p style={{ fontSize: '14px', fontWeight: 700, color: '#111827' }}>Occasion Shopping</p>
          <button style={{ fontSize: '12px', color: ACCENT, fontWeight: 600 }}>See All</button>
        </div>
        <div className="grid grid-cols-3 gap-2">
          {OCCASIONS.map((occ, i) => (
            <motion.button
              key={occ.id}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.05 }}
              onClick={() => navigate('/search')}
              className="flex flex-col items-center justify-center py-4 gap-1"
              style={{
                background: occ.color,
                borderRadius: '8px',
                border: `1px solid ${occ.border}`,
              }}
            >
              <occ.Icon sx={{ fontSize: 24, color: occ.iconColor }} />
              <span style={{ fontSize: '10px', fontWeight: 600, color: '#374151', textAlign: 'center', lineHeight: '1.3' }}>
                {occ.label}
              </span>
            </motion.button>
          ))}
        </div>
      </section>

      {/* AI Budget Builder Widget */}
      <section className="px-4 mb-5">
        <div
          className="p-4"
          style={{ background: '#1a0533', borderRadius: '12px' }}
        >
          <div className="flex items-center gap-2 mb-1">
            <AutoAwesomeRounded sx={{ fontSize: 16, color: '#a78bfa' }} />
            <p className="text-white text-sm" style={{ fontWeight: 700 }}>AI Budget Builder</p>
          </div>
          <p className="text-white/60 text-xs mb-4">
            Build a complete outfit within your budget — AI picks the best combos
          </p>
          <div className="flex gap-2 mb-4 flex-wrap">
            {BUDGET_PRESETS.map((b) => (
              <button
                key={b}
                onClick={() => setSelectedBudget(b)}
                className="px-3 py-1.5 text-xs"
                style={{
                  borderRadius: '20px',
                  fontWeight: 700,
                  background: selectedBudget === b ? '#6c47ff' : 'rgba(255,255,255,0.1)',
                  color: '#fff',
                  border: selectedBudget === b ? 'none' : '1px solid rgba(255,255,255,0.2)',
                  transition: 'all 0.2s',
                }}
              >
                ₹{b.toLocaleString('en-IN')}
              </button>
            ))}
          </div>
          <button
            onClick={() => navigate('/budget-builder')}
            className="w-full py-3 text-sm"
            style={{ background: '#6c47ff', borderRadius: '8px', color: '#fff', fontWeight: 700 }}
          >
            Build My Outfit →
          </button>
        </div>
      </section>

      {/* AI Stylist Preview */}
      <section className="px-4 mb-5">
        <div
          className="p-4"
          style={{ background: '#f8f5ff', borderRadius: '12px', border: '1px solid #e9d5ff' }}
        >
          <div className="flex items-center gap-3 mb-3">
            <div
              className="w-10 h-10 rounded-full flex items-center justify-center text-white flex-shrink-0"
              style={{ background: ACCENT }}
            >
              <AutoAwesomeRounded sx={{ fontSize: 20, color: '#fff' }} />
            </div>
            <div>
              <p style={{ fontSize: '14px', fontWeight: 700, color: '#111827' }}>Aria · AI Stylist</p>
              <p className="flex items-center gap-1" style={{ fontSize: '11px', color: '#22C55E' }}>
                <span className="w-1.5 h-1.5 rounded-full bg-green-500 inline-block" />
                Online · Ready to style you
              </p>
            </div>
            <button
              onClick={() => navigate('/ai-assistant')}
              className="ml-auto px-3 py-1.5 text-xs flex-shrink-0"
              style={{ background: ACCENT, borderRadius: '6px', color: '#fff', fontWeight: 700 }}
            >
              Chat
            </button>
          </div>
          <div className="flex gap-2 overflow-x-auto scrollbar-none pb-1">
            {STYLIST_PROMPTS.map((prompt) => (
              <button
                key={prompt}
                onClick={() => navigate('/ai-assistant')}
                className="flex-shrink-0 px-3 py-1.5 text-xs bg-white"
                style={{
                  borderRadius: '20px',
                  border: '1px solid #e9d5ff',
                  fontWeight: 500,
                  color: '#374151',
                  whiteSpace: 'nowrap',
                }}
              >
                {prompt}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Virtual Try-On CTA */}
      <section className="px-4 mb-5">
        <motion.button
          whileTap={{ scale: 0.98 }}
          onClick={() => navigate('/try-on')}
          className="w-full flex items-center gap-4 p-4"
          style={{
            background: 'linear-gradient(135deg, #6c47ff 0%, #8b5cf6 100%)',
            borderRadius: '12px',
          }}
        >
          <div className="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center flex-shrink-0">
            <VisibilityRounded sx={{ fontSize: 24, color: '#fff' }} />
          </div>
          <div className="text-left flex-1">
            <p className="text-white text-sm" style={{ fontWeight: 700 }}>Virtual Try-On</p>
            <p className="text-white/70 text-xs mt-0.5">See clothes on you before buying</p>
          </div>
          <ChevronRightRounded sx={{ fontSize: 20, color: 'rgba(255,255,255,0.7)' }} className="flex-shrink-0" />
        </motion.button>
      </section>

      <BottomNav />
    </div>
  );
}
