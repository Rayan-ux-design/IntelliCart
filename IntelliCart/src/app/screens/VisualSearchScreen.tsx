import { useState } from 'react';
import { useNavigate, useLocation } from 'react-router';
import ArrowBackIosNewRounded from '@mui/icons-material/ArrowBackIosNewRounded';
import PhotoCameraRounded from '@mui/icons-material/PhotoCameraRounded';
import FileUploadRounded from '@mui/icons-material/FileUploadRounded';
import AutoAwesomeRounded from '@mui/icons-material/AutoAwesomeRounded';
import ReplayRounded from '@mui/icons-material/ReplayRounded';
import ShoppingBagRounded from '@mui/icons-material/ShoppingBagRounded';
import FavoriteRounded from '@mui/icons-material/FavoriteRounded';
import FavoriteBorderRounded from '@mui/icons-material/FavoriteBorderRounded';
import { motion, AnimatePresence } from 'motion/react';
import { BottomNav } from '../components/BottomNav';
import { PRODUCTS } from '../components/ProductCard';

type Phase = 'upload' | 'processing' | 'result';

const PROCESSING_STEPS = [
  'Detecting body outline...',
  'Mapping fit zones...',
  'Applying product...',
  'Finalizing preview...',
];

const COLORS = [
  { name: 'Original', hex: '#111827' },
  { name: 'Navy', hex: '#1E3A5F' },
  { name: 'Beige', hex: '#D4B896' },
  { name: 'Olive', hex: '#6B7C45' },
  { name: 'Cream', hex: '#F5F0E8' },
];

export function VisualSearchScreen() {
  const navigate = useNavigate();
  const location = useLocation();
  const productId = (location.state as { productId?: string })?.productId ?? 'w1';
  const product = PRODUCTS.find((p) => p.id === productId) ?? PRODUCTS[0];

  const [phase, setPhase] = useState<Phase>('upload');
  const [processingStep, setProcessingStep] = useState(0);
  const [selectedColor, setSelectedColor] = useState(0);
  const [selectedSize, setSelectedSize] = useState('M');
  const [saved, setSaved] = useState(false);

  const startProcessing = () => {
    setPhase('processing');
    setProcessingStep(0);
    PROCESSING_STEPS.forEach((_, i) => {
      setTimeout(() => {
        setProcessingStep(i);
        if (i === PROCESSING_STEPS.length - 1) {
          setTimeout(() => setPhase('result'), 600);
        }
      }, i * 550);
    });
  };

  return (
    <div className="min-h-screen bg-background pb-20">
      {/* Header */}
      <div className="bg-white border-b border-border px-4 py-3 flex items-center gap-3 sticky top-0 z-20">
        <button onClick={() => navigate(-1)} className="text-foreground">
          <ArrowBackIosNewRounded sx={{ fontSize: 20 }} />
        </button>
        <div className="flex-1">
          <p style={{ fontSize: '16px', fontWeight: 700, color: '#111827' }}>Virtual Try-On</p>
          <p className="text-xs text-text-secondary">Powered by AI · See it on you</p>
        </div>
        <div
          className="flex items-center gap-1 px-2 py-1"
          style={{ background: '#FFF5F0', borderRadius: '2px', border: '1px solid #FFD6C5' }}
        >
          <AutoAwesomeRounded sx={{ fontSize: 12, color: '#6c47ff' }} />
          <span className="text-xs" style={{ color: '#6c47ff', fontWeight: 700 }}>AI</span>
        </div>
      </div>

      <AnimatePresence mode="wait">
        {/* PHASE 1: Upload */}
        {phase === 'upload' && (
          <motion.div
            key="upload"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="px-4 pt-6"
          >
            {/* Product preview */}
            <div className="bg-white p-4 mb-4" style={{ borderRadius: '4px', border: '1px solid #F3F4F6' }}>
              <p className="text-xs text-text-secondary mb-2" style={{ fontWeight: 600 }}>
                TRYING ON
              </p>
              <div className="flex items-center gap-3">
                <div className="w-16 h-20 bg-muted overflow-hidden flex-shrink-0">
                  <img src={product.imageUrl} alt={product.name} className="w-full h-full object-cover" />
                </div>
                <div>
                  <p className="text-xs text-text-secondary uppercase tracking-wider" style={{ fontWeight: 600 }}>
                    {product.brand}
                  </p>
                  <p className="text-sm mt-0.5" style={{ fontWeight: 600 }}>{product.name}</p>
                  <p className="text-sm mt-1" style={{ fontWeight: 700, color: '#6c47ff' }}>
                    ₹{product.price.toLocaleString('en-IN')}
                  </p>
                </div>
              </div>
            </div>

            {/* How it works */}
            <div className="mb-5">
              <p className="text-sm mb-3" style={{ fontWeight: 700 }}>How it works</p>
              <div className="flex items-center gap-3">
                {['Upload photo', 'AI fits it', 'See result'].map((step, i) => (
                  <div key={step} className="flex items-center gap-2">
                    <div
                      className="w-6 h-6 rounded-full flex items-center justify-center text-white flex-shrink-0"
                      style={{ background: '#6c47ff', fontSize: '11px', fontWeight: 700 }}
                    >
                      {i + 1}
                    </div>
                    <span className="text-xs text-foreground">{step}</span>
                    {i < 2 && <div className="w-4 h-px bg-border flex-shrink-0" />}
                  </div>
                ))}
              </div>
            </div>

            {/* Upload options */}
            <div className="space-y-3">
              <button
                onClick={startProcessing}
                className="w-full flex items-center gap-4 p-4 border-2 transition-all"
                style={{ borderColor: '#6c47ff', borderRadius: '4px', background: '#FFF5F0' }}
              >
                <div
                  className="w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0"
                  style={{ background: '#6c47ff' }}
                >
                  <PhotoCameraRounded sx={{ fontSize: 24, color: '#fff' }} />
                </div>
                <div className="text-left">
                  <p className="text-sm" style={{ fontWeight: 700 }}>Take a Photo</p>
                  <p className="text-xs text-text-secondary mt-0.5">Use your front camera for best results</p>
                </div>
              </button>

              <button
                onClick={startProcessing}
                className="w-full flex items-center gap-4 p-4 border border-border bg-white"
                style={{ borderRadius: '4px' }}
              >
                <div
                  className="w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0 bg-muted"
                >
                  <FileUploadRounded sx={{ fontSize: 24 }} />
                </div>
                <div className="text-left">
                  <p className="text-sm" style={{ fontWeight: 700 }}>Upload from Gallery</p>
                  <p className="text-xs text-text-secondary mt-0.5">Choose a full-body photo from your library</p>
                </div>
              </button>

              <button
                onClick={startProcessing}
                className="w-full flex items-center gap-4 p-4 border border-border bg-white"
                style={{ borderRadius: '4px' }}
              >
                <div
                  className="w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0 bg-muted"
                >
                  <AutoAwesomeRounded sx={{ fontSize: 24, color: '#6c47ff' }} />
                </div>
                <div className="text-left">
                  <p className="text-sm" style={{ fontWeight: 700 }}>Use AI Model</p>
                  <p className="text-xs text-text-secondary mt-0.5">
                    See on our model · Select your body type
                  </p>
                </div>
              </button>
            </div>

            {/* Tips */}
            <div className="mt-5 p-4 bg-muted" style={{ borderRadius: '4px' }}>
              <p className="text-xs" style={{ fontWeight: 700 }}>📸 Tips for best results</p>
              <div className="mt-2 space-y-1.5 text-xs text-text-secondary">
                <p>• Stand in good lighting, facing the camera</p>
                <p>• Wear fitted clothes so AI can detect your shape</p>
                <p>• Capture full body from head to toe</p>
              </div>
            </div>
          </motion.div>
        )}

        {/* PHASE 2: Processing */}
        {phase === 'processing' && (
          <motion.div
            key="processing"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="flex flex-col items-center justify-center min-h-[60vh] px-8"
          >
            {/* Scanning animation */}
            <div className="relative mb-8">
              <div
                className="w-32 h-44 bg-muted overflow-hidden"
                style={{ borderRadius: '4px' }}
              >
                <img
                  src="https://images.unsplash.com/photo-1629726343583-d9718b3e8f3f?w=300&h=400&fit=crop&auto=format&q=80"
                  alt="Model"
                  className="w-full h-full object-cover opacity-50"
                />
                {/* Scan line */}
                <motion.div
                  className="absolute left-0 right-0 h-0.5"
                  style={{ background: '#6c47ff', boxShadow: '0 0 8px #6c47ff' }}
                  animate={{ top: ['0%', '100%', '0%'] }}
                  transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
                />
              </div>

              {/* Dot markers */}
              {[
                { top: '15%', left: '50%' },
                { top: '35%', left: '25%' },
                { top: '35%', left: '75%' },
                { top: '60%', left: '40%' },
                { top: '60%', left: '60%' },
              ].map((pos, i) => (
                <motion.div
                  key={i}
                  className="absolute w-2 h-2 rounded-full"
                  style={{ background: '#6c47ff', top: pos.top, left: pos.left, transform: 'translate(-50%, -50%)' }}
                  animate={{ scale: [1, 1.5, 1], opacity: [0.5, 1, 0.5] }}
                  transition={{ duration: 1, delay: i * 0.2, repeat: Infinity }}
                />
              ))}
            </div>

            <div className="text-center">
              <p className="text-sm mb-2" style={{ fontWeight: 700 }}>
                {PROCESSING_STEPS[processingStep]}
              </p>
              <div className="flex gap-1.5 justify-center">
                {PROCESSING_STEPS.map((_, i) => (
                  <div
                    key={i}
                    className="h-1 rounded-full transition-all duration-300"
                    style={{
                      width: i <= processingStep ? '20px' : '6px',
                      background: i <= processingStep ? '#6c47ff' : '#E5E7EB',
                    }}
                  />
                ))}
              </div>
            </div>
          </motion.div>
        )}

        {/* PHASE 3: Result */}
        {phase === 'result' && (
          <motion.div
            key="result"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="pb-4"
          >
            {/* Main comparison */}
            <div className="flex bg-white">
              {/* Original */}
              <div className="flex-1 relative">
                <div style={{ height: '360px' }}>
                  <img
                    src="https://images.unsplash.com/photo-1629726343583-d9718b3e8f3f?w=300&h=400&fit=crop&auto=format&q=80"
                    alt="Before"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div
                  className="absolute bottom-2 left-2 px-2 py-1 text-xs text-white"
                  style={{ background: 'rgba(0,0,0,0.6)', borderRadius: '2px', fontWeight: 600 }}
                >
                  Before
                </div>
              </div>

              {/* With product overlay */}
              <div className="flex-1 relative">
                <div style={{ height: '360px', position: 'relative' }}>
                  <img
                    src="https://images.unsplash.com/photo-1629726343583-d9718b3e8f3f?w=300&h=400&fit=crop&auto=format&q=80"
                    alt="After"
                    className="w-full h-full object-cover"
                  />
                  {/* Product overlay simulation */}
                  <div
                    className="absolute inset-0 flex items-center justify-center"
                    style={{ background: 'rgba(255,255,255,0.08)' }}
                  >
                    <img
                      src={product.imageUrl}
                      alt={product.name}
                      className="h-4/5 object-contain"
                      style={{
                        opacity: 0.75,
                        mixBlendMode: 'multiply',
                        filter: selectedColor > 0
                          ? `hue-rotate(${selectedColor * 40}deg) saturate(0.8)`
                          : 'none',
                      }}
                    />
                  </div>
                </div>
                <div
                  className="absolute bottom-2 left-2 flex items-center gap-1 px-2 py-1 text-xs text-white"
                  style={{ background: '#6c47ff', borderRadius: '2px', fontWeight: 600 }}
                >
                  <AutoAwesomeRounded sx={{ fontSize: 10 }} /> Try-On
                </div>
              </div>
            </div>

            {/* Product info */}
            <div className="bg-white mt-2 px-4 py-4">
              <div className="flex items-center gap-3">
                <div className="w-14 h-18 bg-muted overflow-hidden flex-shrink-0" style={{ height: '72px' }}>
                  <img src={product.imageUrl} alt={product.name} className="w-full h-full object-cover" />
                </div>
                <div className="flex-1">
                  <p className="text-xs text-text-secondary uppercase tracking-wider" style={{ fontWeight: 600 }}>
                    {product.brand}
                  </p>
                  <p className="text-sm mt-0.5" style={{ fontWeight: 600 }}>{product.name}</p>
                  <p className="text-sm mt-1" style={{ fontWeight: 700, color: '#6c47ff' }}>
                    ₹{product.price.toLocaleString('en-IN')}
                  </p>
                </div>
                <div
                  className="flex items-center gap-1 px-2 py-1 flex-shrink-0"
                  style={{ background: '#F0FDF4', borderRadius: '2px', border: '1px solid #BBF7D0' }}
                >
                  <span style={{ fontSize: '10px', fontWeight: 700, color: '#22C55E' }}>
                    Great Fit!
                  </span>
                </div>
              </div>
            </div>

            {/* Color picker */}
            <div className="bg-white mt-2 px-4 py-4">
              <p className="text-sm mb-3" style={{ fontWeight: 700 }}>Try Different Colors</p>
              <div className="flex gap-3">
                {COLORS.map((color, i) => (
                  <button
                    key={color.name}
                    onClick={() => setSelectedColor(i)}
                    className="flex flex-col items-center gap-1.5"
                  >
                    <div
                      className="w-8 h-8 rounded-full"
                      style={{
                        background: color.hex,
                        border: selectedColor === i ? '2px solid #6c47ff' : '2px solid transparent',
                        boxShadow: selectedColor === i ? '0 0 0 2px #FFF5F0' : 'none',
                      }}
                    />
                    <span style={{ fontSize: '9px', color: '#6B7280', fontWeight: selectedColor === i ? 700 : 400 }}>
                      {color.name}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* Size picker */}
            <div className="bg-white mt-2 px-4 py-4">
              <div className="flex items-center justify-between mb-2">
                <p className="text-sm" style={{ fontWeight: 700 }}>Size</p>
                <div
                  className="flex items-center gap-1 px-2 py-0.5"
                  style={{ background: '#FFF5F0', borderRadius: '2px' }}
                >
                  <AutoAwesomeRounded sx={{ fontSize: 12, color: '#6c47ff' }} />
                  <span className="text-xs" style={{ color: '#6c47ff', fontWeight: 600 }}>
                    AI recommends M
                  </span>
                </div>
              </div>
              <div className="flex gap-2">
                {(product.sizes ?? ['XS', 'S', 'M', 'L', 'XL']).map((size) => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className="px-3 py-2 text-sm"
                    style={{
                      border: selectedSize === size ? '2px solid #6c47ff' : '2px solid #E5E7EB',
                      borderRadius: '4px',
                      fontWeight: selectedSize === size ? 700 : 400,
                      color: selectedSize === size ? '#6c47ff' : '#111827',
                    }}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            {/* Action buttons */}
            <div className="px-4 mt-3 space-y-3">
              <button
                onClick={() => navigate('/cart')}
                className="w-full py-3.5 text-white text-sm"
                style={{ background: '#6c47ff', borderRadius: '4px', fontWeight: 700 }}
              >
                <ShoppingBagRounded sx={{ fontSize: 16 }} className="inline mr-2" />
                ADD TO BAG
              </button>
              <div className="flex gap-3">
                <motion.button
                  onClick={() => setSaved(!saved)}
                  className="flex-1 py-3 text-sm border-2 flex items-center justify-center gap-2"
                  style={{
                    borderColor: saved ? '#6c47ff' : '#E5E7EB',
                    borderRadius: '4px',
                    fontWeight: 700,
                    color: saved ? '#6c47ff' : '#111827',
                    background: saved ? '#FFF5F0' : '#FFFFFF',
                  }}
                  whileTap={{ scale: 0.97 }}
                >
                  {saved
                    ? <FavoriteRounded sx={{ fontSize: 16, color: '#6c47ff' }} />
                    : <FavoriteBorderRounded sx={{ fontSize: 16 }} />
                  }
                  {saved ? 'Saved' : 'Save Look'}
                </motion.button>
                <button
                  onClick={() => setPhase('upload')}
                  className="flex-1 py-3 text-sm border border-border flex items-center justify-center gap-2"
                  style={{ borderRadius: '4px', fontWeight: 600 }}
                >
                  <ReplayRounded sx={{ fontSize: 16 }} />
                  Try Again
                </button>
              </div>
            </div>

            {/* Similar products to try on */}
            <div className="bg-white mt-4 px-4 py-4">
              <p className="text-sm mb-3" style={{ fontWeight: 700 }}>Also Try These On</p>
              <div className="flex gap-3 overflow-x-auto pb-1" style={{ scrollbarWidth: 'none' }}>
                {PRODUCTS.filter((p) => p.id !== product.id && p.category === product.category)
                  .slice(0, 5)
                  .map((p) => (
                    <div
                      key={p.id}
                      className="flex-shrink-0 cursor-pointer"
                      style={{ width: '80px' }}
                      onClick={() => {
                        navigate('/visual-search', { state: { productId: p.id } });
                        setPhase('upload');
                      }}
                    >
                      <div className="aspect-[3/4] bg-muted overflow-hidden" style={{ borderRadius: '2px' }}>
                        <img src={p.imageUrl} alt={p.name} className="w-full h-full object-cover" />
                      </div>
                      <p className="text-xs mt-1 truncate text-text-secondary" style={{ fontSize: '10px' }}>
                        {p.brand}
                      </p>
                      <p className="text-xs" style={{ fontWeight: 600, fontSize: '10px' }}>
                        ₹{p.price.toLocaleString('en-IN')}
                      </p>
                    </div>
                  ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <BottomNav />
    </div>
  );
}
