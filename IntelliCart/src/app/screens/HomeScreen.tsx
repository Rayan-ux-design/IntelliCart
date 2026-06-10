import { useState, useRef, useCallback } from 'react';
import { useNavigate } from 'react-router';
import SearchRounded from '@mui/icons-material/SearchRounded';
import FavoriteBorderRounded from '@mui/icons-material/FavoriteBorderRounded';
import ShoppingBagRounded from '@mui/icons-material/ShoppingBagRounded';
import MicRounded from '@mui/icons-material/MicRounded';
import PhotoCameraRounded from '@mui/icons-material/PhotoCameraRounded';
import ChevronRightRounded from '@mui/icons-material/ChevronRightRounded';
import AutoAwesomeRounded from '@mui/icons-material/AutoAwesomeRounded';
import VisibilityRounded from '@mui/icons-material/VisibilityRounded';
import BoltRounded from '@mui/icons-material/BoltRounded';
import CheckroomRounded from '@mui/icons-material/CheckroomRounded';
import type { SvgIconComponent } from '@mui/icons-material';
import { motion, AnimatePresence } from 'motion/react';
import { BottomNav } from '../components/BottomNav';
import { ProductCard, PRODUCTS } from '../components/ProductCard';
import { useCart } from '../context/CartContext';

const CATEGORIES = ['Women', 'Men', 'Kids', 'Beauty', 'Sports', 'Home', 'Electronics'];

const COLLECTIONS = [
  {
    id: 'summer',
    title: 'Summer Essentials',
    subtitle: '300+ styles',
    imageUrl:
      'https://images.unsplash.com/photo-1623288516140-47a0a17cec7c?w=300&h=420&fit=crop&auto=format&q=80',
  },
  {
    id: 'office',
    title: 'Office Edit',
    subtitle: 'Work in style',
    imageUrl:
      'https://images.unsplash.com/photo-1629726343583-d9718b3e8f3f?w=300&h=420&fit=crop&auto=format&q=80',
  },
  {
    id: 'street',
    title: 'Street Style',
    subtitle: 'Bold & expressive',
    imageUrl:
      'https://images.unsplash.com/photo-1769703078407-e5a6d56cbd62?w=300&h=420&fit=crop&auto=format&q=80',
  },
  {
    id: 'festival',
    title: 'Festival Looks',
    subtitle: 'Make a statement',
    imageUrl:
      'https://images.unsplash.com/photo-1767884045466-eb93355316e5?w=300&h=420&fit=crop&auto=format&q=80',
  },
];

const RECENTLY_VIEWED = PRODUCTS.slice(4, 8);

export function HomeScreen() {
  const navigate = useNavigate();
  const { totalItems } = useCart();
  const [activeCategory, setActiveCategory] = useState('Women');
  const [refreshing, setRefreshing] = useState(false);
  const [refreshPhase, setRefreshPhase] = useState<'idle' | 'pulling' | 'loading' | 'done'>('idle');
  const touchStartY = useRef(0);
  const scrollRef = useRef<HTMLDivElement>(null);

  const handleTouchStart = useCallback((e: React.TouchEvent) => {
    touchStartY.current = e.touches[0].clientY;
  }, []);

  const handleTouchMove = useCallback((e: React.TouchEvent) => {
    const scrollTop = scrollRef.current?.scrollTop ?? 0;
    if (scrollTop > 0) return;
    const dy = e.touches[0].clientY - touchStartY.current;
    if (dy > 60 && refreshPhase === 'idle') {
      setRefreshPhase('pulling');
    }
  }, [refreshPhase]);

  const handleTouchEnd = useCallback(() => {
    if (refreshPhase === 'pulling') {
      setRefreshPhase('loading');
      setRefreshing(true);
      setTimeout(() => {
        setRefreshPhase('done');
        setTimeout(() => {
          setRefreshing(false);
          setRefreshPhase('idle');
        }, 600);
      }, 1600);
    }
  }, [refreshPhase]);

  const aiRecommended = PRODUCTS.filter((p) => p.aiConfidence && p.aiConfidence >= 85).slice(0, 6);
  const trending = PRODUCTS.filter((p) => p.tags?.includes('Trending') || p.tags?.includes('Bestseller')).slice(0, 4);
  const newArrivals = PRODUCTS.filter((p) => p.tags?.includes('New')).slice(0, 4);

  return (
    <div
      className="min-h-screen bg-background pb-20"
      ref={scrollRef}
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
    >
      {/* Pull-to-refresh indicator */}
      <AnimatePresence>
        {refreshing && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 56, opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden flex items-center justify-center gap-2.5 bg-white border-b border-border"
            style={{ zIndex: 50 }}
          >
            <motion.div
              animate={refreshPhase === 'loading' ? { rotate: 360 } : {}}
              transition={{ duration: 0.9, repeat: Infinity, ease: 'linear' }}
            >
              <AutoAwesomeRounded sx={{ fontSize: 16, color: '#6c47ff' }} />
            </motion.div>
            <p className="text-xs" style={{ fontWeight: 700, color: '#6c47ff' }}>
              {refreshPhase === 'done' ? '✓ Updated for you' : 'Refreshing your feed…'}
            </p>
            {refreshPhase === 'loading' && (
              <div className="flex gap-1">
                {[0, 1, 2].map((i) => (
                  <motion.div
                    key={i}
                    className="w-1 h-1 rounded-full"
                    style={{ background: '#6c47ff' }}
                    animate={{ opacity: [0.3, 1, 0.3] }}
                    transition={{ duration: 0.7, delay: i * 0.15, repeat: Infinity }}
                  />
                ))}
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Header */}
      <header className="bg-white sticky top-0 z-20 border-b border-border">
        <div className="flex items-center justify-between px-4 py-3">
          <div className="flex items-center">
            <span style={{ fontWeight: 800, color: '#6c47ff', fontSize: '20px', letterSpacing: '-0.5px' }}>
              intelli
            </span>
            <span style={{ fontWeight: 800, color: '#111827', fontSize: '20px', letterSpacing: '-0.5px' }}>
              cart
            </span>
          </div>
          <div className="flex items-center gap-4">
            <button onClick={() => navigate('/wishlist')} className="text-foreground">
              <FavoriteBorderRounded sx={{ fontSize: 20 }} />
            </button>
            <button onClick={() => navigate('/cart')} className="relative text-foreground">
              <ShoppingBagRounded sx={{ fontSize: 20 }} />
              {totalItems > 0 && (
                <span
                  className="absolute -top-1.5 -right-1.5 w-4 h-4 rounded-full flex items-center justify-center text-white"
                  style={{ background: '#6c47ff', fontSize: '9px', fontWeight: 700 }}
                >
                  {totalItems > 9 ? '9+' : totalItems}
                </span>
              )}
            </button>
          </div>
        </div>

        {/* Search bar */}
        <div className="px-4 pb-3">
          <div
            className="flex items-center gap-2 px-3 py-2.5"
            style={{ background: '#F3F4F6', borderRadius: '8px', cursor: 'text' }}
            onClick={() => navigate('/search')}
          >
            <SearchRounded sx={{ fontSize: 16, color: '#9CA3AF' }} className="flex-shrink-0" />
            <span className="text-sm text-text-secondary">Search clothes, brands, styles…</span>
            <div className="ml-auto flex items-center gap-2">
              <button
                onClick={(e) => { e.stopPropagation(); navigate('/search'); }}
                className="flex items-center justify-center"
              >
                <MicRounded sx={{ fontSize: 16, color: '#9CA3AF' }} />
              </button>
              <button
                onClick={(e) => { e.stopPropagation(); navigate('/try-on'); }}
                className="flex items-center justify-center"
              >
                <PhotoCameraRounded sx={{ fontSize: 16, color: '#9CA3AF' }} />
              </button>
            </div>
          </div>
        </div>

        {/* Category pill chips */}
        <div className="flex gap-2 px-4 pb-3 overflow-x-auto" style={{ scrollbarWidth: 'none' }}>
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className="flex-shrink-0 px-4 py-1.5 text-xs"
              style={{
                borderRadius: '20px',
                fontWeight: 600,
                background: activeCategory === cat ? '#6c47ff' : '#F3F4F6',
                color: activeCategory === cat ? '#fff' : '#6B7280',
                border: 'none',
                outline: 'none',
                transition: 'all 0.2s',
              }}
            >
              {cat}
            </button>
          ))}
        </div>
      </header>

      {/* Smart AI Search Bar */}
      <div className="bg-white px-4 pt-3 pb-3 border-b border-border">
        <div
          onClick={() => navigate('/search')}
          className="w-full flex items-center gap-3 px-4 py-3 bg-muted cursor-pointer"
          style={{ borderRadius: '4px' }}
        >
          <SearchRounded sx={{ fontSize: 16, color: '#9CA3AF' }} className="flex-shrink-0" />
          <span className="flex-1 text-sm text-text-secondary text-left">
            Ask AI or search brands, styles...
          </span>
          <div className="flex items-center gap-3">
            <div
              onClick={(e) => { e.stopPropagation(); navigate('/search'); }}
              className="text-text-secondary cursor-pointer"
            >
              <MicRounded sx={{ fontSize: 16, color: '#9CA3AF' }} />
            </div>
            <div className="w-px h-4 bg-border" />
            <div
              onClick={(e) => { e.stopPropagation(); navigate('/try-on'); }}
              className="text-text-secondary cursor-pointer"
            >
              <PhotoCameraRounded sx={{ fontSize: 16, color: '#9CA3AF' }} />
            </div>
          </div>
        </div>
      </div>

      {/* Hero Banner */}
      <div
        className="relative overflow-hidden cursor-pointer"
        onClick={() => navigate('/search')}
      >
        <img
          src="https://images.unsplash.com/photo-1777828828769-c8fe6bc61c8d?w=800&h=380&fit=crop&auto=format&q=80"
          alt="Fashion collection"
          className="w-full object-cover"
          style={{ height: '240px' }}
        />
        <div
          className="absolute inset-0 flex flex-col justify-end px-5 pb-6"
          style={{ background: 'linear-gradient(to top, rgba(0,0,0,0.72) 0%, rgba(0,0,0,0) 60%)' }}
        >
          <p className="text-white text-xs uppercase tracking-widest mb-1" style={{ fontWeight: 600 }}>
            New Season
          </p>
          <p className="text-white mb-3" style={{ fontSize: '26px', fontWeight: 800, lineHeight: 1.1 }}>
            Summer '26 Collection
          </p>
          <div className="flex items-center gap-3">
            <button
              className="px-5 py-2 bg-white text-xs tracking-widest"
              style={{ fontWeight: 700, color: '#111827', borderRadius: '2px' }}
            >
              SHOP WOMEN
            </button>
            <button
              className="px-5 py-2 border border-white text-white text-xs tracking-widest"
              style={{ fontWeight: 600, borderRadius: '2px' }}
            >
              SHOP MEN
            </button>
          </div>
        </div>
      </div>

      {/* AI Recommended For You — PROMINENT */}
      <section className="bg-white mt-2 px-4 pt-5 pb-4">
        <div className="flex items-start justify-between mb-1">
          <div>
            <div className="flex items-center gap-2 mb-0.5">
              <AutoAwesomeRounded sx={{ fontSize: 16, color: '#6c47ff' }} />
              <p style={{ fontSize: '17px', fontWeight: 800, color: '#111827' }}>
                AI Recommended For You
              </p>
            </div>
            <p className="text-xs text-text-secondary">Matched to your unique IntelliSense</p>
          </div>
          <button
            onClick={() => navigate('/ai-assistant')}
            className="flex items-center gap-0.5 text-xs mt-1"
            style={{ color: '#6c47ff', fontWeight: 600 }}
          >
            See All <ChevronRightRounded sx={{ fontSize: 14 }} />
          </button>
        </div>

        {/* AI product cards with match score */}
        <div className="flex gap-3 overflow-x-auto pt-3 pb-1" style={{ scrollbarWidth: 'none' }}>
          {aiRecommended.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.08, duration: 0.3 }}
              className="flex-shrink-0 w-40 cursor-pointer"
              onClick={() => navigate('/product', { state: { productId: product.id } })}
            >
              <div className="relative aspect-[3/4] bg-muted overflow-hidden">
                <img
                  src={product.imageUrl}
                  alt={product.name}
                  className="w-full h-full object-cover"
                />
                {/* AI Match Badge */}
                <div
                  className="absolute top-2 left-2 px-2 py-1 flex items-center gap-1"
                  style={{ background: '#6c47ff', borderRadius: '2px' }}
                >
                  <AutoAwesomeRounded sx={{ fontSize: 10, color: '#fff' }} />
                  <span className="text-white text-xs" style={{ fontWeight: 700, fontSize: '10px' }}>
                    {product.aiConfidence}% match
                  </span>
                </div>
                <button
                  className="absolute top-2 right-2 w-7 h-7 bg-white rounded-full flex items-center justify-center"
                  style={{ boxShadow: '0 1px 4px rgba(0,0,0,0.15)' }}
                  onClick={(e) => e.stopPropagation()}
                >
                  <FavoriteBorderRounded sx={{ fontSize: 14, color: '#9CA3AF' }} />
                </button>
              </div>
              <div className="pt-2">
                <p className="text-xs text-text-secondary uppercase tracking-wider" style={{ fontSize: '10px', fontWeight: 600 }}>
                  {product.brand}
                </p>
                <p className="text-sm truncate mt-0.5" style={{ fontWeight: 500 }}>
                  {product.name}
                </p>
                <div className="flex items-center gap-1 mt-1 flex-wrap">
                  <span className="text-sm" style={{ fontWeight: 700 }}>
                    ₹{product.price.toLocaleString('en-IN')}
                  </span>
                  <span className="text-xs text-text-secondary line-through">
                    ₹{product.originalPrice.toLocaleString('en-IN')}
                  </span>
                </div>
                {/* AI reason */}
                <p className="text-xs text-text-secondary mt-1 flex items-center gap-0.5" style={{ fontSize: '10px' }}>
                  <AutoAwesomeRounded sx={{ fontSize: 10, color: '#9CA3AF' }} /> {product.category === 'women' ? 'Matches your summer style' : 'Based on your preferences'}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Trending Products */}
      <section className="bg-white mt-2 px-4 pt-4 pb-4">
        <div className="flex items-center justify-between mb-3">
          <p style={{ fontSize: '16px', fontWeight: 800, color: '#111827' }}>Trending This Week</p>
          <button
            onClick={() => navigate('/search')}
            className="flex items-center gap-0.5 text-xs"
            style={{ color: '#6c47ff', fontWeight: 600 }}
          >
            See All <ChevronRightRounded sx={{ fontSize: 14 }} />
          </button>
        </div>
        <div className="grid grid-cols-2 gap-3">
          {trending.map((product) => (
            <ProductCard
              key={product.id}
              brand={product.brand}
              name={product.name}
              price={product.price}
              originalPrice={product.originalPrice}
              imageUrl={product.imageUrl}
              onClick={() => navigate('/product', { state: { productId: product.id } })}
            />
          ))}
        </div>
      </section>

      {/* Fashion Collections */}
      <section className="mt-2 bg-white px-4 pt-4 pb-4">
        <div className="flex items-center justify-between mb-3">
          <p style={{ fontSize: '16px', fontWeight: 800, color: '#111827' }}>Fashion Collections</p>
        </div>
        <div className="flex gap-3 overflow-x-auto pb-1" style={{ scrollbarWidth: 'none' }}>
          {COLLECTIONS.map((col) => (
            <div
              key={col.id}
              className="relative flex-shrink-0 overflow-hidden cursor-pointer"
              style={{ width: '140px', height: '200px' }}
              onClick={() => navigate('/search')}
            >
              <img
                src={col.imageUrl}
                alt={col.title}
                className="w-full h-full object-cover"
              />
              <div
                className="absolute inset-0 flex flex-col justify-end px-3 pb-3"
                style={{
                  background: 'linear-gradient(to top, rgba(0,0,0,0.75) 0%, rgba(0,0,0,0) 60%)',
                }}
              >
                <p className="text-white text-sm" style={{ fontWeight: 700, lineHeight: 1.2 }}>
                  {col.title}
                </p>
                <p className="text-white/70 text-xs mt-0.5">{col.subtitle}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Recently Viewed */}
      <section className="bg-white mt-2 px-4 pt-4 pb-4">
        <div className="flex items-center justify-between mb-3">
          <p style={{ fontSize: '16px', fontWeight: 800, color: '#111827' }}>Recently Viewed</p>
          <button
            onClick={() => navigate('/search')}
            className="text-xs"
            style={{ color: '#6c47ff', fontWeight: 600 }}
          >
            Clear
          </button>
        </div>
        <div className="flex gap-3 overflow-x-auto pb-1" style={{ scrollbarWidth: 'none' }}>
          {RECENTLY_VIEWED.map((product) => (
            <div key={product.id} className="flex-shrink-0 w-28">
              <div
                className="aspect-[3/4] bg-muted overflow-hidden cursor-pointer"
                onClick={() => navigate('/product', { state: { productId: product.id } })}
              >
                <img src={product.imageUrl} alt={product.name} className="w-full h-full object-cover" />
              </div>
              <p className="text-xs mt-1 truncate text-text-secondary">{product.brand}</p>
              <p className="text-xs truncate" style={{ fontWeight: 600 }}>
                ₹{product.price.toLocaleString('en-IN')}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* ── AI FEATURES HUB ── */}
      <section className="bg-white mt-2 px-4 pt-5 pb-4">
        <div className="flex items-center gap-2 mb-4">
          <div className="w-6 h-6 rounded-full flex items-center justify-center" style={{ background: '#6c47ff' }}>
            <AutoAwesomeRounded sx={{ fontSize: 14, color: '#fff' }} />
          </div>
          <p style={{ fontSize: '17px', fontWeight: 800, color: '#111827' }}>AI-Powered Features</p>
        </div>

        {/* Budget Builder — hero card */}
        <div
          className="w-full overflow-hidden cursor-pointer mb-3"
          style={{ borderRadius: '10px', background: '#1a0533' }}
          onClick={() => navigate('/budget-builder')}
        >
          <div className="px-5 py-4 flex items-center justify-between">
            <div>
              <p className="text-xs text-white/60 uppercase tracking-widest mb-1" style={{ fontWeight: 600 }}>
                AI Budget Builder
              </p>
              <p className="text-white" style={{ fontSize: '18px', fontWeight: 800, lineHeight: 1.2 }}>
                Build a complete look<br />under any budget
              </p>
              <p className="text-white/50 text-xs mt-2">6 occasions · AI-allocated outfit plan</p>
            </div>
            <div
              className="w-14 h-14 rounded-full flex items-center justify-center flex-shrink-0"
              style={{ background: '#6c47ff' }}
            >
              <AutoAwesomeRounded sx={{ fontSize: 28, color: '#fff' }} />
            </div>
          </div>
          <div className="px-5 pb-4">
            <div
              className="inline-block px-4 py-2 text-xs"
              style={{ background: '#6c47ff', borderRadius: '6px', color: '#fff', fontWeight: 700, letterSpacing: '0.5px' }}
            >
              BUILD MY LOOK →
            </div>
          </div>
        </div>

        {/* 2×2 AI feature grid */}
        <div className="grid grid-cols-2 gap-3">
          {(
            [
              { Icon: AutoAwesomeRounded, iconColor: '#6c47ff', title: 'AI Stylist', sub: 'Chat with Aria', path: '/ai-assistant', color: '#f8f5ff', border: '#e9d5ff' },
              { Icon: VisibilityRounded, iconColor: '#6366f1', title: 'Virtual Try-On', sub: 'See it on you', path: '/try-on', color: '#EEF2FF', border: '#C7D2FE' },
              { Icon: BoltRounded, iconColor: '#22c55e', title: 'Shopping Copilot', sub: 'Price & deal insights', path: '/ai-assistant', color: '#F0FDF4', border: '#BBF7D0' },
              { Icon: CheckroomRounded, iconColor: '#f59e0b', title: 'AI Wardrobe', sub: 'Manage your closet', path: '/profile', color: '#FFFBEB', border: '#FDE68A' },
            ] as { Icon: SvgIconComponent; iconColor: string; title: string; sub: string; path: string; color: string; border: string }[]
          ).map((feat) => (
            <div
              key={feat.title}
              className="cursor-pointer px-3 py-3.5"
              style={{ borderRadius: '4px', background: feat.color, border: `1px solid ${feat.border}` }}
              onClick={() => navigate(feat.path)}
            >
              <feat.Icon sx={{ fontSize: 24, color: feat.iconColor }} />
              <p className="text-sm mt-2" style={{ fontWeight: 700, color: '#111827' }}>{feat.title}</p>
              <p className="text-xs text-text-secondary mt-0.5">{feat.sub}</p>
            </div>
          ))}
        </div>
      </section>

      {/* AI Budget Builder Strip (kept as subtle promo) */}
      <div
        className="mx-4 my-2 overflow-hidden cursor-pointer"
        style={{ borderRadius: '4px' }}
        onClick={() => navigate('/ai-assistant')}
      >
        <div className="relative">
          <img
            src="https://images.unsplash.com/photo-1775333344412-9f6d9cc008f0?w=800&h=180&fit=crop&auto=format&q=80"
            alt="AI Stylist"
            className="w-full object-cover"
            style={{ height: '120px' }}
          />
          <div
            className="absolute inset-0 flex items-center justify-between px-5"
            style={{ background: 'rgba(0,0,0,0.55)' }}
          >
            <div>
              <div className="flex items-center gap-1.5 mb-1">
                <AutoAwesomeRounded sx={{ fontSize: 14, color: '#fff' }} />
                <p className="text-white text-xs uppercase tracking-widest" style={{ fontWeight: 600 }}>
                  AI Personal Stylist
                </p>
              </div>
              <p className="text-white text-sm" style={{ fontWeight: 700 }}>
                "Build an outfit under ₹5,000"
              </p>
            </div>
            <div
              className="px-4 py-2 bg-white text-xs"
              style={{ fontWeight: 700, color: '#6c47ff', borderRadius: '2px', whiteSpace: 'nowrap' }}
            >
              TRY NOW
            </div>
          </div>
        </div>
      </div>

      {/* New Arrivals */}
      <section className="bg-white mt-2 px-4 pt-4 pb-4">
        <div className="flex items-center justify-between mb-3">
          <p style={{ fontSize: '16px', fontWeight: 800, color: '#111827' }}>New Arrivals</p>
          <button
            onClick={() => navigate('/search')}
            className="flex items-center gap-0.5 text-xs"
            style={{ color: '#6c47ff', fontWeight: 600 }}
          >
            See All <ChevronRightRounded sx={{ fontSize: 14 }} />
          </button>
        </div>
        <div className="grid grid-cols-2 gap-3">
          {newArrivals.map((product) => (
            <ProductCard
              key={product.id}
              brand={product.brand}
              name={product.name}
              price={product.price}
              originalPrice={product.originalPrice}
              imageUrl={product.imageUrl}
              aiConfidence={product.aiConfidence}
              onClick={() => navigate('/product', { state: { productId: product.id } })}
            />
          ))}
        </div>
      </section>

      <div className="h-4" />
      <BottomNav />
    </div>
  );
}
