import { useState, useRef } from 'react';
import { useNavigate } from 'react-router';
import ArrowBackIosNewRounded from '@mui/icons-material/ArrowBackIosNewRounded';
import AutoAwesomeRounded from '@mui/icons-material/AutoAwesomeRounded';
import ChevronRightRounded from '@mui/icons-material/ChevronRightRounded';
import ShoppingBagRounded from '@mui/icons-material/ShoppingBagRounded';
import CheckRounded from '@mui/icons-material/CheckRounded';
import { motion, AnimatePresence } from 'motion/react';
import { BottomNav } from '../components/BottomNav';
import { useCart } from '../context/CartContext';

const OCCASIONS = [
  { label: 'Wedding Guest', emoji: '💍', budget: 8000 },
  { label: 'Office Look', emoji: '💼', budget: 5000 },
  { label: 'Date Night', emoji: '✨', budget: 6000 },
  { label: 'Casual Weekend', emoji: '🌿', budget: 3000 },
  { label: 'Festival', emoji: '🎉', budget: 4500 },
  { label: 'Gym & Active', emoji: '🏃', budget: 3500 },
];

const BUDGET_PRESETS = [3000, 5000, 8000, 12000, 20000];

interface Category {
  name: string;
  percent: number;
  color: string;
  product: {
    brand: string;
    name: string;
    price: number;
    imageUrl: string;
    id: string;
  };
}

function getBudgetPlan(occasion: string, budget: number): Category[] {
  const isActive = occasion.includes('Gym');
  const isOffice = occasion.includes('Office');

  if (isActive) {
    return [
      { name: 'Top / Tee', percent: 30, color: '#6c47ff',
        product: { id: 'm3', brand: 'Nike', name: 'Dri-FIT Training Top', price: Math.round(budget * 0.30), imageUrl: 'https://images.unsplash.com/photo-1618001789159-ffffe6f96ef2?w=400&h=533&fit=crop&auto=format&q=80' } },
      { name: 'Shorts / Tights', percent: 30, color: '#F59E0B',
        product: { id: 'm1', brand: 'Adidas', name: 'Running Shorts', price: Math.round(budget * 0.30), imageUrl: 'https://images.unsplash.com/photo-1617114919297-3c8ddb01f599?w=400&h=533&fit=crop&auto=format&q=80' } },
      { name: 'Footwear', percent: 35, color: '#22C55E',
        product: { id: 's2', brand: 'Adidas', name: 'Ultraboost Sneakers', price: Math.round(budget * 0.35), imageUrl: 'https://images.unsplash.com/photo-1544441893-675973e31985?w=400&h=533&fit=crop&auto=format&q=80' } },
      { name: 'Accessories', percent: 5, color: '#6366F1',
        product: { id: 'w5', brand: 'Nike', name: 'Sports Bag', price: Math.round(budget * 0.05), imageUrl: 'https://images.unsplash.com/photo-1618244965061-1d27b208d6e8?w=400&h=533&fit=crop&auto=format&q=80' } },
    ];
  }

  if (isOffice) {
    return [
      { name: 'Top / Shirt', percent: 28, color: '#6c47ff',
        product: { id: 'w2', brand: 'Mango', name: 'Linen Structured Blazer', price: Math.round(budget * 0.28), imageUrl: 'https://images.unsplash.com/photo-1653875842174-429c1b467548?w=400&h=533&fit=crop&auto=format&q=80' } },
      { name: 'Bottom', percent: 25, color: '#F59E0B',
        product: { id: 'w6', brand: 'Massimo Dutti', name: 'Wide-Leg Trousers', price: Math.round(budget * 0.25), imageUrl: 'https://images.unsplash.com/photo-1647218947427-d783309440d2?w=400&h=533&fit=crop&auto=format&q=80' } },
      { name: 'Footwear', percent: 30, color: '#22C55E',
        product: { id: 's1', brand: 'Clarks', name: 'Heritage Derby Shoes', price: Math.round(budget * 0.30), imageUrl: 'https://images.unsplash.com/photo-1479064555552-3ef4979f8908?w=400&h=533&fit=crop&auto=format&q=80' } },
      { name: 'Accessories', percent: 17, color: '#6366F1',
        product: { id: 'm2', brand: "Levi's", name: 'Leather Belt & Watch', price: Math.round(budget * 0.17), imageUrl: 'https://images.unsplash.com/photo-1617662408044-cda3ab7134c9?w=400&h=533&fit=crop&auto=format&q=80' } },
    ];
  }

  const topP = occasion.includes('Wedding') ? 35 : 30;
  const botP = occasion.includes('Wedding') ? 25 : 28;
  const shoeP = 25;
  const accP = 100 - topP - botP - shoeP;

  return [
    { name: 'Outfit / Top', percent: topP, color: '#6c47ff',
      product: { id: 'w1', brand: 'Zara', name: 'Oversized Trench Coat', price: Math.round(budget * topP / 100), imageUrl: 'https://images.unsplash.com/photo-1618244972963-dbee1a7edc95?w=400&h=533&fit=crop&auto=format&q=80' } },
    { name: 'Bottom', percent: botP, color: '#F59E0B',
      product: { id: 'w3', brand: 'H&M', name: 'Minimal Shirtdress', price: Math.round(budget * botP / 100), imageUrl: 'https://images.unsplash.com/photo-1627130697816-4d71dbfe6a5b?w=400&h=533&fit=crop&auto=format&q=80' } },
    { name: 'Footwear', percent: shoeP, color: '#22C55E',
      product: { id: 's1', brand: 'Clarks', name: 'Heritage Derby Shoes', price: Math.round(budget * shoeP / 100), imageUrl: 'https://images.unsplash.com/photo-1479064555552-3ef4979f8908?w=400&h=533&fit=crop&auto=format&q=80' } },
    { name: 'Accessories', percent: accP, color: '#6366F1',
      product: { id: 'w4', brand: '& Other Stories', name: 'Leather Clutch & Jewels', price: Math.round(budget * accP / 100), imageUrl: 'https://images.unsplash.com/photo-1618333452884-5c8d211ed2ad?w=400&h=533&fit=crop&auto=format&q=80' } },
  ];
}

export function BudgetBuilderScreen() {
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const [phase, setPhase] = useState<'setup' | 'generating' | 'result'>('setup');
  const [selectedOccasion, setSelectedOccasion] = useState<typeof OCCASIONS[0] | null>(null);
  const [budget, setBudget] = useState(5000);
  const [customBudget, setCustomBudget] = useState('');
  const [addedAll, setAddedAll] = useState(false);
  const addBtnRef = useRef<HTMLButtonElement>(null);

  const effectiveBudget = customBudget ? (parseInt(customBudget.replace(/\D/g, '')) || budget) : budget;
  const plan = selectedOccasion ? getBudgetPlan(selectedOccasion.label, effectiveBudget) : [];
  const totalPlanPrice = plan.reduce((s, c) => s + c.product.price, 0);

  const handleGenerate = () => {
    if (!selectedOccasion) return;
    setPhase('generating');
    setTimeout(() => setPhase('result'), 2000);
  };

  const handleShopAll = () => {
    plan.forEach((cat) => addToCart(cat.product.id, cat.product.imageUrl, addBtnRef.current));
    setAddedAll(true);
    setTimeout(() => setAddedAll(false), 2000);
  };

  return (
    <div className="min-h-screen bg-background pb-24">
      {/* Header */}
      <div className="bg-white border-b border-border px-4 py-3 flex items-center gap-3 sticky top-0 z-20">
        <button
          onClick={() => phase === 'result' ? setPhase('setup') : navigate('/home')}
          className="text-foreground"
        >
          <ArrowBackIosNewRounded sx={{ fontSize: 20 }} />
        </button>
        <div className="flex items-center gap-2">
          <AutoAwesomeRounded sx={{ fontSize: 16, color: '#6c47ff' }} />
          <p style={{ fontSize: '16px', fontWeight: 700 }}>AI Budget Builder</p>
        </div>
      </div>

      <AnimatePresence mode="wait">
        {phase === 'setup' && (
          <motion.div
            key="setup"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            className="px-4 py-5 space-y-6"
          >
            <div>
              <p style={{ fontSize: '20px', fontWeight: 800, color: '#111827' }}>
                Build your perfect look
              </p>
              <p className="text-sm text-text-secondary mt-1">
                AI allocates your budget across the ideal outfit pieces
              </p>
            </div>

            {/* Occasion Picker */}
            <div>
              <p className="text-sm mb-3" style={{ fontWeight: 700 }}>What's the occasion?</p>
              <div className="grid grid-cols-3 gap-2">
                {OCCASIONS.map((occ) => (
                  <button
                    key={occ.label}
                    onClick={() => { setSelectedOccasion(occ); setBudget(occ.budget); }}
                    className="py-3 px-2 flex flex-col items-center gap-1.5 border-2 transition-all"
                    style={{
                      borderRadius: '4px',
                      borderColor: selectedOccasion?.label === occ.label ? '#6c47ff' : '#E5E7EB',
                      background: selectedOccasion?.label === occ.label ? '#FFF5F0' : '#FFFFFF',
                    }}
                  >
                    <span style={{ fontSize: '22px' }}>{occ.emoji}</span>
                    <span
                      className="text-xs text-center leading-tight"
                      style={{
                        fontWeight: 600,
                        color: selectedOccasion?.label === occ.label ? '#6c47ff' : '#374151',
                      }}
                    >
                      {occ.label}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* Budget Picker */}
            <div>
              <p className="text-sm mb-3" style={{ fontWeight: 700 }}>Your budget</p>
              <div className="flex gap-2 flex-wrap mb-3">
                {BUDGET_PRESETS.map((preset) => (
                  <button
                    key={preset}
                    onClick={() => { setBudget(preset); setCustomBudget(''); }}
                    className="px-3 py-1.5 text-sm border-2 transition-all"
                    style={{
                      borderRadius: '20px',
                      borderColor: budget === preset && !customBudget ? '#6c47ff' : '#E5E7EB',
                      background: budget === preset && !customBudget ? '#FFF5F0' : '#FFFFFF',
                      color: budget === preset && !customBudget ? '#6c47ff' : '#374151',
                      fontWeight: budget === preset && !customBudget ? 700 : 500,
                    }}
                  >
                    ₹{preset.toLocaleString('en-IN')}
                  </button>
                ))}
              </div>
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-sm text-text-secondary" style={{ fontWeight: 600 }}>
                  ₹
                </span>
                <input
                  type="number"
                  placeholder="Enter custom amount"
                  value={customBudget}
                  onChange={(e) => setCustomBudget(e.target.value)}
                  className="w-full pl-8 pr-4 py-3 border-2 border-border text-sm bg-white outline-none"
                  style={{ borderRadius: '4px' }}
                />
              </div>
            </div>

            <motion.button
              onClick={handleGenerate}
              disabled={!selectedOccasion}
              className="w-full py-4 text-sm text-white flex items-center justify-center gap-2"
              style={{
                background: selectedOccasion ? '#6c47ff' : '#D1D5DB',
                borderRadius: '4px',
                fontWeight: 700,
                letterSpacing: '0.5px',
              }}
              whileTap={{ scale: 0.97 }}
            >
              <AutoAwesomeRounded sx={{ fontSize: 16 }} />
              BUILD MY LOOK · ₹{effectiveBudget.toLocaleString('en-IN')}
            </motion.button>
          </motion.div>
        )}

        {phase === 'generating' && (
          <motion.div
            key="generating"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="flex flex-col items-center justify-center px-4 py-24 gap-6"
          >
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 1.2, repeat: Infinity, ease: 'linear' }}
            >
              <AutoAwesomeRounded sx={{ fontSize: 40, color: '#6c47ff' }} />
            </motion.div>
            <div className="text-center">
              <p style={{ fontSize: '18px', fontWeight: 700, color: '#111827' }}>Building your look…</p>
              <p className="text-sm text-text-secondary mt-1">
                AI is allocating ₹{effectiveBudget.toLocaleString('en-IN')} for {selectedOccasion?.label}
              </p>
            </div>
            <div className="flex gap-1.5">
              {[0, 1, 2].map((i) => (
                <motion.div
                  key={i}
                  className="w-2 h-2 rounded-full"
                  style={{ background: '#6c47ff' }}
                  animate={{ opacity: [0.3, 1, 0.3] }}
                  transition={{ duration: 0.9, repeat: Infinity, delay: i * 0.2 }}
                />
              ))}
            </div>
          </motion.div>
        )}

        {phase === 'result' && selectedOccasion && (
          <motion.div
            key="result"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="px-4 py-5 space-y-4"
          >
            {/* AI result header */}
            <div className="p-4" style={{ background: '#111827', borderRadius: '4px' }}>
              <div className="flex items-center gap-2 mb-1">
                <AutoAwesomeRounded sx={{ fontSize: 16, color: '#6c47ff' }} />
                <p className="text-white text-sm" style={{ fontWeight: 700 }}>
                  {selectedOccasion.emoji} {selectedOccasion.label} Look
                </p>
                <span className="ml-auto px-2 py-0.5 text-xs text-white" style={{ background: '#6c47ff', borderRadius: '2px', fontWeight: 700 }}>
                  94% Match
                </span>
              </div>
              <p className="text-white/60 text-xs mt-1">
                AI split your ₹{effectiveBudget.toLocaleString('en-IN')} budget across {plan.length} essential pieces
              </p>
            </div>

            {/* Budget bar */}
            <div className="bg-white p-4" style={{ borderRadius: '4px' }}>
              <p className="text-sm mb-3" style={{ fontWeight: 700 }}>Budget Breakdown</p>
              <div className="h-3 overflow-hidden flex mb-3" style={{ borderRadius: '4px' }}>
                {plan.map((cat, i) => (
                  <motion.div
                    key={i}
                    initial={{ width: 0 }}
                    animate={{ width: `${cat.percent}%` }}
                    transition={{ duration: 0.6, delay: i * 0.12, ease: 'easeOut' }}
                    style={{ background: cat.color, height: '100%' }}
                  />
                ))}
              </div>
              <div className="grid grid-cols-2 gap-2">
                {plan.map((cat, i) => (
                  <div key={i} className="flex items-center gap-2">
                    <div className="w-2.5 h-2.5 rounded-full flex-shrink-0" style={{ background: cat.color }} />
                    <span className="text-xs text-text-secondary">{cat.name}</span>
                    <span className="text-xs ml-auto" style={{ fontWeight: 700 }}>{cat.percent}%</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Product recommendations */}
            <div className="space-y-3">
              {plan.map((cat, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.1 }}
                  className="bg-white flex gap-3 p-3 cursor-pointer"
                  style={{ borderRadius: '4px', border: '1px solid #F3F4F6' }}
                  onClick={() => navigate('/product', { state: { productId: cat.product.id } })}
                >
                  <div className="w-16 h-20 flex-shrink-0 overflow-hidden" style={{ borderRadius: '2px' }}>
                    <img src={cat.product.imageUrl} alt={cat.product.name} className="w-full h-full object-cover" />
                  </div>
                  <div className="flex-1 min-w-0 py-0.5">
                    <div
                      className="inline-block px-1.5 py-0.5 text-white mb-1"
                      style={{ background: cat.color, borderRadius: '2px', fontSize: '9px', fontWeight: 700 }}
                    >
                      {cat.name.toUpperCase()}
                    </div>
                    <p className="text-xs text-text-secondary uppercase tracking-wider" style={{ fontWeight: 600 }}>
                      {cat.product.brand}
                    </p>
                    <p className="text-sm truncate mt-0.5" style={{ fontWeight: 500 }}>{cat.product.name}</p>
                    <p className="text-sm mt-1" style={{ fontWeight: 700, color: '#6c47ff' }}>
                      ~₹{cat.product.price.toLocaleString('en-IN')}
                    </p>
                  </div>
                  <ChevronRightRounded sx={{ fontSize: 16, color: '#9CA3AF' }} className="flex-shrink-0 self-center" />
                </motion.div>
              ))}
            </div>

            {/* Total + Shop All */}
            <div
              className="p-4 flex items-center justify-between border border-border"
              style={{ borderRadius: '4px', background: '#F8F9FC' }}
            >
              <div>
                <p className="text-xs text-text-secondary">Total estimated</p>
                <p style={{ fontSize: '20px', fontWeight: 800, color: '#111827' }}>
                  ₹{totalPlanPrice.toLocaleString('en-IN')}
                </p>
                <p className="text-xs" style={{ color: '#22C55E', fontWeight: 600 }}>
                  ₹{(effectiveBudget - totalPlanPrice).toLocaleString('en-IN')} under budget
                </p>
              </div>
              <motion.button
                ref={addBtnRef}
                onClick={handleShopAll}
                className="px-5 py-3 text-sm text-white flex items-center gap-2"
                style={{
                  background: addedAll ? '#22C55E' : '#6c47ff',
                  borderRadius: '4px',
                  fontWeight: 700,
                  transition: 'background 0.3s',
                }}
                whileTap={{ scale: 0.96 }}
              >
                {addedAll ? <><CheckRounded sx={{ fontSize: 16 }} /> ADDED</> : <><ShoppingBagRounded sx={{ fontSize: 16 }} /> SHOP ALL</>}
              </motion.button>
            </div>

            <button
              onClick={() => setPhase('setup')}
              className="w-full py-3 text-sm border-2 border-border"
              style={{ borderRadius: '4px', fontWeight: 600, color: '#6B7280' }}
            >
              Try Another Occasion
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      <BottomNav />
    </div>
  );
}
