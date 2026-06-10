import { useState, useEffect, useRef } from 'react';
import { useNavigate, useLocation } from 'react-router';
import SearchRounded from '@mui/icons-material/SearchRounded';
import CloseRounded from '@mui/icons-material/CloseRounded';
import MicRounded from '@mui/icons-material/MicRounded';
import PhotoCameraRounded from '@mui/icons-material/PhotoCameraRounded';
import AutoAwesomeRounded from '@mui/icons-material/AutoAwesomeRounded';
import TuneRounded from '@mui/icons-material/TuneRounded';
import KeyboardArrowDownRounded from '@mui/icons-material/KeyboardArrowDownRounded';
import { motion, AnimatePresence } from 'motion/react';
import { BottomNav } from '../components/BottomNav';
import { ProductCard, PRODUCTS } from '../components/ProductCard';

const CATEGORY_TABS = ['All', 'Women', 'Men', 'Kids', 'Beauty', 'Sports'];
const SORT_OPTIONS = ['Relevance', 'Price: Low to High', 'Price: High to Low', 'Newest First', 'Top Rated'];
const TRENDING_SEARCHES = [
  'Summer dresses under ₹2000',
  'Office blazers',
  'White sneakers men',
  'Linen co-ords',
  'Gym wear women',
];
const VOICE_PROMPTS = [
  'Show me dresses under ₹3000',
  'Find office wear for women',
  'Suggest gym clothes',
  'Build an outfit under ₹5000',
];

type SearchMode = 'default' | 'voice' | 'camera' | 'ai-processing';

export function SearchScreen() {
  const navigate = useNavigate();
  const location = useLocation();
  const inputRef = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');
  const [sortBy, setSortBy] = useState('Relevance');
  const [showSort, setShowSort] = useState(false);
  const [searchMode, setSearchMode] = useState<SearchMode>('default');
  const [hasSearched, setHasSearched] = useState(false);
  const [aiProcessing, setAiProcessing] = useState(false);
  const [processingText, setProcessingText] = useState('Understanding your request...');

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    if (params.get('mode') === 'voice') {
      setSearchMode('voice');
    }
    inputRef.current?.focus();
  }, [location.search]);

  const handleSearch = (q: string) => {
    setQuery(q);
    if (q.trim()) {
      setAiProcessing(true);
      setProcessingText('Understanding your request...');
      setTimeout(() => setProcessingText('Finding best matches...'), 800);
      setTimeout(() => {
        setAiProcessing(false);
        setHasSearched(true);
        setSearchMode('default');
      }, 1800);
    }
  };

  const startVoiceSearch = (prompt: string) => {
    setSearchMode('default');
    handleSearch(prompt);
  };

  const filtered = PRODUCTS.filter((p) => {
    const catMatch = activeCategory === 'All' || p.category === activeCategory.toLowerCase();
    const queryMatch =
      !query ||
      p.name.toLowerCase().includes(query.toLowerCase()) ||
      p.brand.toLowerCase().includes(query.toLowerCase()) ||
      p.category.toLowerCase().includes(query.toLowerCase());
    return catMatch && queryMatch;
  }).sort((a, b) => {
    if (sortBy === 'Price: Low to High') return a.price - b.price;
    if (sortBy === 'Price: High to Low') return b.price - a.price;
    if (sortBy === 'Top Rated') return (b.rating ?? 0) - (a.rating ?? 0);
    return 0;
  });

  return (
    <div className="min-h-screen bg-background pb-20">
      {/* Search Header */}
      <div className="bg-white sticky top-0 z-20 border-b border-border">
        <div className="flex items-center gap-3 px-4 py-3">
          <button onClick={() => navigate(-1)} className="text-foreground flex-shrink-0">
            <CloseRounded sx={{ fontSize: 20 }} />
          </button>
          <div
            className="flex items-center gap-2 flex-1 px-3 py-2.5 bg-muted"
            style={{ borderRadius: '4px' }}
          >
            <SearchRounded sx={{ fontSize: 16, color: '#9CA3AF' }} className="flex-shrink-0" />
            <input
              ref={inputRef}
              className="flex-1 bg-transparent text-sm outline-none text-foreground placeholder:text-text-secondary"
              placeholder="Search or ask AI naturally..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSearch(query)}
            />
            {query ? (
              <button onClick={() => { setQuery(''); setHasSearched(false); }}>
                <CloseRounded sx={{ fontSize: 14, color: '#9CA3AF' }} />
              </button>
            ) : (
              <div className="flex items-center gap-2">
                <button onClick={() => setSearchMode('voice')}>
                  <MicRounded sx={{ fontSize: 16, color: '#9CA3AF' }} />
                </button>
                <button onClick={() => navigate('/visual-search')}>
                  <PhotoCameraRounded sx={{ fontSize: 16, color: '#9CA3AF' }} />
                </button>
              </div>
            )}
          </div>
          {query && (
            <button
              onClick={() => handleSearch(query)}
              className="text-sm px-3 py-2"
              style={{ color: '#6c47ff', fontWeight: 700 }}
            >
              Search
            </button>
          )}
        </div>

        {/* Category tabs — only shown after search */}
        {hasSearched && (
          <>
            <div className="flex overflow-x-auto border-t border-border" style={{ scrollbarWidth: 'none' }}>
              {CATEGORY_TABS.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className="flex-shrink-0 px-4 py-2.5 text-sm whitespace-nowrap"
                  style={{
                    fontWeight: activeCategory === cat ? 700 : 500,
                    color: activeCategory === cat ? '#6c47ff' : '#111827',
                    borderBottom: activeCategory === cat ? '2px solid #6c47ff' : '2px solid transparent',
                  }}
                >
                  {cat}
                </button>
              ))}
            </div>
            <div className="flex items-center justify-between px-4 py-2 border-t border-border">
              <p className="text-xs text-text-secondary">{filtered.length} items</p>
              <div className="flex items-center gap-4">
                <button className="flex items-center gap-1.5 text-xs" style={{ fontWeight: 600 }}>
                  <TuneRounded sx={{ fontSize: 14 }} /> Filter
                </button>
                <div className="relative">
                  <button
                    className="flex items-center gap-1.5 text-xs"
                    style={{ fontWeight: 600 }}
                    onClick={() => setShowSort(!showSort)}
                  >
                    <KeyboardArrowDownRounded sx={{ fontSize: 14 }} /> Sort
                  </button>
                  {showSort && (
                    <div
                      className="absolute right-0 top-full mt-1 bg-white border border-border z-30 py-1"
                      style={{ width: '180px', borderRadius: '4px', boxShadow: '0 4px 16px rgba(0,0,0,0.1)' }}
                    >
                      {SORT_OPTIONS.map((opt) => (
                        <button
                          key={opt}
                          className="w-full text-left px-4 py-2.5 text-sm hover:bg-muted"
                          style={{ fontWeight: sortBy === opt ? 600 : 400, color: sortBy === opt ? '#6c47ff' : '#111827' }}
                          onClick={() => { setSortBy(opt); setShowSort(false); }}
                        >
                          {opt}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>
          </>
        )}
      </div>

      <AnimatePresence mode="wait">
        {/* Voice Search Overlay */}
        {searchMode === 'voice' && (
          <motion.div
            key="voice"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-white z-30 flex flex-col items-center justify-center px-8"
            style={{ top: '60px' }}
          >
            <button
              className="absolute top-4 right-4 text-text-secondary"
              onClick={() => setSearchMode('default')}
            >
              <CloseRounded sx={{ fontSize: 24 }} />
            </button>

            {/* Animated mic rings */}
            <div className="relative mb-10">
              {[0, 1, 2].map((i) => (
                <motion.div
                  key={i}
                  className="absolute rounded-full border border-primary/20"
                  style={{ inset: `-${(i + 1) * 20}px` }}
                  animate={{ scale: [1, 1.1, 1], opacity: [0.5, 0.2, 0.5] }}
                  transition={{ duration: 1.5, delay: i * 0.3, repeat: Infinity }}
                />
              ))}
              <div
                className="w-20 h-20 rounded-full flex items-center justify-center"
                style={{ background: '#6c47ff' }}
              >
                <MicRounded sx={{ fontSize: 32, color: '#fff' }} />
              </div>
            </div>

            <p className="text-lg mb-1" style={{ fontWeight: 700 }}>
              Listening...
            </p>
            <p className="text-sm text-text-secondary mb-10">Speak naturally to search</p>

            <p className="text-xs text-text-secondary mb-3 uppercase tracking-widest" style={{ fontWeight: 600 }}>
              Try saying
            </p>
            <div className="space-y-2.5 w-full max-w-xs">
              {VOICE_PROMPTS.map((prompt) => (
                <button
                  key={prompt}
                  onClick={() => startVoiceSearch(prompt)}
                  className="w-full text-left px-4 py-3 bg-muted text-sm"
                  style={{ borderRadius: '4px', fontWeight: 500 }}
                >
                  "{prompt}"
                </button>
              ))}
            </div>
          </motion.div>
        )}

        {/* AI Processing State */}
        {aiProcessing && (
          <motion.div
            key="processing"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="flex flex-col items-center justify-center py-20 px-8 bg-white mt-2"
          >
            <div className="flex items-center gap-2 mb-4">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
              >
                <AutoAwesomeRounded sx={{ fontSize: 24, color: '#6c47ff' }} />
              </motion.div>
              <p className="text-sm" style={{ fontWeight: 700 }}>
                {processingText}
              </p>
            </div>
            <div className="flex gap-1.5">
              {[0, 1, 2].map((i) => (
                <motion.div
                  key={i}
                  className="w-2 h-2 rounded-full"
                  style={{ background: '#6c47ff' }}
                  animate={{ opacity: [0.3, 1, 0.3] }}
                  transition={{ duration: 0.9, delay: i * 0.2, repeat: Infinity }}
                />
              ))}
            </div>
          </motion.div>
        )}

        {/* Default state — suggestions */}
        {!hasSearched && !aiProcessing && searchMode === 'default' && (
          <motion.div
            key="default"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            {/* Image Search promo */}
            <div
              className="mx-4 mt-3 overflow-hidden cursor-pointer"
              style={{ borderRadius: '4px' }}
              onClick={() => navigate('/visual-search')}
            >
              <div className="relative">
                <img
                  src="https://images.unsplash.com/photo-1525562723836-dca67a71d5f1?w=800&h=160&fit=crop&auto=format&q=80"
                  alt="Search by image"
                  className="w-full object-cover"
                  style={{ height: '110px' }}
                />
                <div
                  className="absolute inset-0 flex items-center gap-3 px-5"
                  style={{ background: 'rgba(0,0,0,0.5)' }}
                >
                  <div
                    className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0"
                    style={{ background: '#6c47ff' }}
                  >
                    <PhotoCameraRounded sx={{ fontSize: 20, color: '#fff' }} />
                  </div>
                  <div>
                    <p className="text-white text-sm" style={{ fontWeight: 700 }}>
                      Search by Image
                    </p>
                    <p className="text-white/70 text-xs">Upload or take a photo to find similar styles</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Trending searches */}
            <div className="bg-white mt-2 px-4 py-4">
              <p className="text-sm mb-3" style={{ fontWeight: 700 }}>
                Trending Searches
              </p>
              <div className="space-y-0">
                {TRENDING_SEARCHES.map((s, i) => (
                  <button
                    key={i}
                    onClick={() => handleSearch(s)}
                    className="w-full flex items-center gap-3 py-3 border-b border-border last:border-0"
                  >
                    <SearchRounded sx={{ fontSize: 16, color: '#9CA3AF' }} className="flex-shrink-0" />
                    <span className="text-sm text-foreground">{s}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Browse All */}
            <div className="bg-white mt-2 px-4 py-4">
              <p className="text-sm mb-3" style={{ fontWeight: 700 }}>
                Browse All Products
              </p>
              <div className="grid grid-cols-2 gap-3">
                {PRODUCTS.slice(0, 6).map((product) => (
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
            </div>
          </motion.div>
        )}

        {/* Search Results */}
        {hasSearched && !aiProcessing && (
          <motion.div
            key="results"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            {/* AI understood */}
            <div
              className="mx-4 mt-3 mb-2 px-3 py-2.5 flex items-center gap-2"
              style={{ background: '#FFF5F0', borderRadius: '4px', border: '1px solid #FFD6C5' }}
            >
              <AutoAwesomeRounded sx={{ fontSize: 14, color: '#6c47ff' }} className="flex-shrink-0" />
              <p className="text-xs" style={{ color: '#6c47ff', fontWeight: 500 }}>
                AI found {filtered.length} matches for "{query}"
              </p>
            </div>

            <div className="bg-white px-3 pt-2 pb-4">
              {filtered.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-16 text-center">
                  <SearchRounded sx={{ fontSize: 40, color: '#9CA3AF' }} className="mb-3" />
                  <p style={{ fontWeight: 700 }}>No products found</p>
                  <p className="text-sm text-text-secondary mt-1">Try a different search</p>
                </div>
              ) : (
                <div className="grid grid-cols-2 gap-3">
                  {filtered.map((product, i) => (
                    <motion.div
                      key={product.id}
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.05 }}
                    >
                      <ProductCard
                        brand={product.brand}
                        name={product.name}
                        price={product.price}
                        originalPrice={product.originalPrice}
                        imageUrl={product.imageUrl}
                        aiConfidence={product.aiConfidence}
                        onClick={() => navigate('/product', { state: { productId: product.id } })}
                      />
                    </motion.div>
                  ))}
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <BottomNav />
    </div>
  );
}
