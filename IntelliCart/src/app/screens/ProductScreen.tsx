import { useState } from 'react';
import { useNavigate, useLocation } from 'react-router';
import ArrowBackIosNewRounded from '@mui/icons-material/ArrowBackIosNewRounded';
import FavoriteBorderRounded from '@mui/icons-material/FavoriteBorderRounded';
import FavoriteRounded from '@mui/icons-material/FavoriteRounded';
import StarRounded from '@mui/icons-material/StarRounded';
import ChevronRightRounded from '@mui/icons-material/ChevronRightRounded';
import AutoAwesomeRounded from '@mui/icons-material/AutoAwesomeRounded';
import PhotoCameraRounded from '@mui/icons-material/PhotoCameraRounded';
import ReplayRounded from '@mui/icons-material/ReplayRounded';
import LocalShippingRounded from '@mui/icons-material/LocalShippingRounded';
import VerifiedUserRounded from '@mui/icons-material/VerifiedUserRounded';
import ThumbUpRounded from '@mui/icons-material/ThumbUpRounded';
import ThumbDownRounded from '@mui/icons-material/ThumbDownRounded';
import InfoRounded from '@mui/icons-material/InfoRounded';
import { motion, AnimatePresence } from 'motion/react';
import { BottomNav } from '../components/BottomNav';
import { ProductCard, PRODUCTS } from '../components/ProductCard';

const SIZE_GUIDE = ['XS', 'S', 'M', 'L', 'XL', 'XXL'];

export function ProductScreen() {
  const navigate = useNavigate();
  const location = useLocation();
  const productId = (location.state as { productId?: string })?.productId ?? 'w1';
  const product = PRODUCTS.find((p) => p.id === productId) ?? PRODUCTS[0];

  const [selectedSize, setSelectedSize] = useState<string | null>(null);
  const [wishlisted, setWishlisted] = useState(false);
  const [selectedImage, setSelectedImage] = useState(0);
  const [addedToBag, setAddedToBag] = useState(false);

  const discount = Math.round((1 - product.price / product.originalPrice) * 100);
  const sizes = product.sizes ?? SIZE_GUIDE;
  const similar = PRODUCTS.filter((p) => p.id !== product.id && p.category === product.category).slice(0, 6);
  const outfitPairing = PRODUCTS.filter((p) => p.id !== product.id).slice(0, 4);

  const imageUrls = [product.imageUrl, product.imageUrl, product.imageUrl];

  const handleAddToBag = () => {
    setAddedToBag(true);
    setTimeout(() => setAddedToBag(false), 2000);
  };

  return (
    <div className="min-h-screen bg-white pb-28">
      {/* Floating header */}
      <div className="absolute top-0 left-0 right-0 z-10 flex items-center justify-between px-4 py-4">
        <button
          onClick={() => navigate(-1)}
          className="w-9 h-9 bg-white rounded-full flex items-center justify-center"
          style={{ boxShadow: '0 2px 8px rgba(0,0,0,0.15)' }}
        >
          <ArrowBackIosNewRounded sx={{ fontSize: 16 }} />
        </button>
        <div className="flex items-center gap-2">
          <button
            className="w-9 h-9 bg-white rounded-full flex items-center justify-center"
            style={{ boxShadow: '0 2px 8px rgba(0,0,0,0.15)' }}
          >
            <AutoAwesomeRounded sx={{ fontSize: 16 }} />
          </button>
          <motion.button
            onClick={() => setWishlisted(!wishlisted)}
            className="w-9 h-9 bg-white rounded-full flex items-center justify-center"
            style={{ boxShadow: '0 2px 8px rgba(0,0,0,0.15)' }}
            whileTap={{ scale: 1.3 }}
          >
            {wishlisted
              ? <FavoriteRounded sx={{ fontSize: 16, color: '#6c47ff' }} />
              : <FavoriteBorderRounded sx={{ fontSize: 16, color: '#111827' }} />
            }
          </motion.button>
        </div>
      </div>

      {/* Product Image */}
      <div className="relative bg-muted" style={{ aspectRatio: '4/5' }}>
        <img src={imageUrls[selectedImage]} alt={product.name} className="w-full h-full object-cover" />
        {discount > 0 && (
          <div
            className="absolute top-14 left-4 px-2 py-1 text-white text-xs"
            style={{ background: '#6c47ff', fontWeight: 700, borderRadius: '2px' }}
          >
            {discount}% OFF
          </div>
        )}
        <div className="absolute bottom-3 left-0 right-0 flex justify-center gap-1.5">
          {imageUrls.map((_, i) => (
            <button
              key={i}
              onClick={() => setSelectedImage(i)}
              className="rounded-full transition-all"
              style={{
                width: selectedImage === i ? '18px' : '6px',
                height: '6px',
                background: selectedImage === i ? '#6c47ff' : 'rgba(255,255,255,0.7)',
              }}
            />
          ))}
        </div>
      </div>

      {/* Thumbnail strip */}
      <div className="flex gap-2 px-4 py-3 border-b border-border">
        {imageUrls.map((img, i) => (
          <button
            key={i}
            onClick={() => setSelectedImage(i)}
            style={{
              width: '56px', height: '72px',
              border: selectedImage === i ? '2px solid #6c47ff' : '2px solid transparent',
            }}
          >
            <img src={img} alt="" className="w-full h-full object-cover" />
          </button>
        ))}
      </div>

      {/* Product Info */}
      <div className="px-4 pt-4">
        <p className="text-xs text-text-secondary uppercase tracking-wider" style={{ fontWeight: 600 }}>
          {product.brand}
        </p>
        <p className="text-foreground mt-1 mb-2" style={{ fontSize: '18px', fontWeight: 600, lineHeight: 1.3 }}>
          {product.name}
        </p>

        {/* Ratings */}
        {product.rating && (
          <div className="flex items-center gap-2 mb-3">
            <div
              className="flex items-center gap-1 px-2 py-0.5"
              style={{ background: '#22C55E', borderRadius: '2px' }}
            >
              <StarRounded sx={{ fontSize: 12, color: '#fff' }} />
              <span className="text-xs text-white" style={{ fontWeight: 700 }}>
                {product.rating}
              </span>
            </div>
            <span className="text-xs text-text-secondary">
              {product.reviewCount?.toLocaleString('en-IN')} ratings
            </span>
            <span className="text-xs text-text-secondary">|</span>
            <button className="text-xs" style={{ color: '#6c47ff', fontWeight: 600 }}>
              312 reviews
            </button>
          </div>
        )}

        {/* Price */}
        <div className="flex items-baseline gap-2 mb-3">
          <span style={{ fontSize: '22px', fontWeight: 700, color: '#111827' }}>
            ₹{product.price.toLocaleString('en-IN')}
          </span>
          <span className="text-sm text-text-secondary line-through">
            ₹{product.originalPrice.toLocaleString('en-IN')}
          </span>
          <span className="text-sm" style={{ color: '#6c47ff', fontWeight: 600 }}>
            {discount}% off
          </span>
        </div>

        {/* Offers */}
        <div
          className="flex items-center gap-2 px-3 py-2 mb-4"
          style={{ background: '#FFF5F0', borderRadius: '4px', border: '1px solid #FFD6C5' }}
        >
          <span className="text-xs" style={{ color: '#6c47ff', fontWeight: 600 }}>Bank offer:</span>
          <span className="text-xs text-foreground">Extra 10% off on HDFC Credit Card</span>
          <ChevronRightRounded sx={{ fontSize: 14, color: '#9CA3AF' }} className="ml-auto flex-shrink-0" />
        </div>
      </div>

      {/* Virtual Try-On */}
      <div className="px-4 mb-4">
        <button
          onClick={() => navigate('/visual-search', { state: { productId: product.id } })}
          className="w-full flex items-center justify-between px-4 py-3.5 border-2"
          style={{ borderColor: '#6c47ff', borderRadius: '4px', background: '#FFF5F0' }}
        >
          <div className="flex items-center gap-3">
            <div
              className="w-9 h-9 rounded-full flex items-center justify-center"
              style={{ background: '#6c47ff' }}
            >
              <PhotoCameraRounded sx={{ fontSize: 16, color: '#fff' }} />
            </div>
            <div className="text-left">
              <p className="text-sm" style={{ fontWeight: 700, color: '#6c47ff' }}>
                Try On Virtually
              </p>
              <p className="text-xs text-text-secondary mt-0.5">See how it looks on you</p>
            </div>
          </div>
          <ChevronRightRounded sx={{ fontSize: 16, color: '#6c47ff' }} />
        </button>
      </div>

      {/* Size Selection */}
      <div className="px-4 mb-4">
        <div className="flex items-center justify-between mb-2">
          <p className="text-sm" style={{ fontWeight: 700 }}>Select Size</p>
          <button className="text-xs" style={{ color: '#6c47ff', fontWeight: 600 }}>
            Size Guide
          </button>
        </div>

        {/* AI Size Recommendation */}
        <div
          className="flex items-center gap-2 px-3 py-2 mb-2.5"
          style={{ background: '#F8F9FC', borderRadius: '4px', border: '1px solid #E5E7EB' }}
        >
          <AutoAwesomeRounded sx={{ fontSize: 14, color: '#6c47ff' }} className="flex-shrink-0" />
          <p className="text-xs flex-1">
            <span style={{ fontWeight: 600 }}>Recommended: M</span>
            <span className="text-text-secondary"> · 94% confidence based on your measurements</span>
          </p>
          <InfoRounded sx={{ fontSize: 14, color: '#9CA3AF' }} />
        </div>

        <div className="flex gap-2 flex-wrap">
          {sizes.map((size) => (
            <button
              key={size}
              onClick={() => setSelectedSize(size)}
              className="px-4 py-2 text-sm transition-all relative"
              style={{
                border: selectedSize === size ? '2px solid #6c47ff' : '2px solid #E5E7EB',
                borderRadius: '4px',
                fontWeight: selectedSize === size ? 700 : 400,
                color: selectedSize === size ? '#6c47ff' : '#111827',
                background: selectedSize === size ? '#FFF5F0' : '#FFFFFF',
              }}
            >
              {size}
              {size === 'M' && (
                <span
                  className="absolute -top-1.5 left-1/2 -translate-x-1/2 px-1 text-white"
                  style={{ fontSize: '8px', fontWeight: 700, background: '#6c47ff', borderRadius: '2px', whiteSpace: 'nowrap' }}
                >
                  AI PICK
                </span>
              )}
            </button>
          ))}
        </div>
      </div>

      {/* AI Style Match */}
      {product.aiConfidence && (
        <div className="px-4 mb-4">
          <div
            className="px-4 py-3 flex items-center gap-3"
            style={{ background: '#F8F9FC', borderRadius: '4px', border: '1px solid #E5E7EB' }}
          >
            <div className="flex-shrink-0">
              <div
                className="w-12 h-12 rounded-full flex items-center justify-center"
                style={{ background: '#FFF5F0', border: '2px solid #6c47ff' }}
              >
                <span style={{ fontSize: '13px', fontWeight: 800, color: '#6c47ff' }}>
                  {product.aiConfidence}%
                </span>
              </div>
            </div>
            <div className="flex-1">
              <div className="flex items-center gap-1.5 mb-0.5">
                <AutoAwesomeRounded sx={{ fontSize: 14, color: '#6c47ff' }} />
                <p className="text-sm" style={{ fontWeight: 700 }}>
                  Style Match
                </p>
              </div>
              <p className="text-xs text-text-secondary">
                {product.category === 'women'
                  ? 'Matches your love for minimal outerwear & neutral tones'
                  : 'Aligns with your smart-casual style preference'}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Delivery & Returns */}
      <div className="px-4 mb-4 py-4 border-t border-border">
        <div className="space-y-3">
          <div className="flex items-center gap-3">
            <LocalShippingRounded sx={{ fontSize: 16, color: '#9CA3AF' }} className="flex-shrink-0" />
            <div>
              <p className="text-sm" style={{ fontWeight: 500 }}>
                Free Delivery by <span style={{ fontWeight: 700 }}>Thu, Jun 12</span>
              </p>
              <p className="text-xs text-text-secondary">Enter pincode to check delivery</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <ReplayRounded sx={{ fontSize: 16, color: '#9CA3AF' }} className="flex-shrink-0" />
            <p className="text-sm" style={{ fontWeight: 500 }}>30-day returns & exchanges</p>
          </div>
          <div className="flex items-center gap-3">
            <VerifiedUserRounded sx={{ fontSize: 16, color: '#9CA3AF' }} className="flex-shrink-0" />
            <p className="text-sm" style={{ fontWeight: 500 }}>
              <span style={{ color: '#22C55E', fontWeight: 700 }}>Low Return Risk</span> · 92% buyers kept this item
            </p>
          </div>
        </div>
      </div>

      {/* AI Review Summary */}
      <div className="px-4 mb-4 py-4 border-t border-border">
        <div className="flex items-center justify-between mb-3">
          <p className="text-sm" style={{ fontWeight: 700 }}>
            AI Review Summary
          </p>
          <span className="text-xs text-text-secondary">
            Based on {product.reviewCount?.toLocaleString('en-IN')} reviews
          </span>
        </div>
        <div className="space-y-2.5">
          <div>
            <div className="flex items-center gap-2 mb-1.5">
              <ThumbUpRounded sx={{ fontSize: 14, color: '#22C55E' }} />
              <p className="text-xs" style={{ fontWeight: 600, color: '#22C55E' }}>People Love</p>
            </div>
            <div className="flex flex-wrap gap-2">
              {['Great Fit', 'Premium Quality', 'True to Size', 'Comfortable'].map((tag) => (
                <span
                  key={tag}
                  className="px-2.5 py-1 text-xs"
                  style={{
                    background: '#F0FDF4',
                    color: '#22C55E',
                    border: '1px solid #BBF7D0',
                    borderRadius: '2px',
                    fontWeight: 500,
                  }}
                >
                  ✓ {tag}
                </span>
              ))}
            </div>
          </div>
          <div>
            <div className="flex items-center gap-2 mb-1.5">
              <ThumbDownRounded sx={{ fontSize: 14, color: '#9CA3AF' }} />
              <p className="text-xs text-text-secondary" style={{ fontWeight: 600 }}>Concerns</p>
            </div>
            <div className="flex flex-wrap gap-2">
              {['Slightly Expensive'].map((tag) => (
                <span
                  key={tag}
                  className="px-2.5 py-1 text-xs"
                  style={{
                    background: '#F9FAFB',
                    color: '#6B7280',
                    border: '1px solid #E5E7EB',
                    borderRadius: '2px',
                    fontWeight: 500,
                  }}
                >
                  ✗ {tag}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Style This With — Outfit Builder */}
      <div className="px-4 mb-4 pt-2 border-t border-border">
        <div className="flex items-center justify-between mb-3">
          <div>
            <p className="text-sm" style={{ fontWeight: 700 }}>Style This With</p>
            <p className="text-xs text-text-secondary mt-0.5">AI-curated complete outfit</p>
          </div>
          <button
            className="text-xs"
            style={{ color: '#6c47ff', fontWeight: 600 }}
            onClick={() => navigate('/ai-assistant')}
          >
            AI Stylist
          </button>
        </div>
        <div className="flex gap-3 overflow-x-auto pb-1" style={{ scrollbarWidth: 'none' }}>
          {outfitPairing.map((p, i) => {
            const labels = ['Top', 'Bottom', 'Shoes', 'Bag'];
            return (
              <div
                key={p.id}
                className="flex-shrink-0 cursor-pointer"
                style={{ width: '90px' }}
                onClick={() => navigate('/product', { state: { productId: p.id } })}
              >
                <div className="relative aspect-square bg-muted overflow-hidden">
                  <img src={p.imageUrl} alt={p.name} className="w-full h-full object-cover" />
                  <div
                    className="absolute bottom-0 left-0 right-0 text-center py-0.5 text-white"
                    style={{ background: 'rgba(0,0,0,0.5)', fontSize: '9px', fontWeight: 600 }}
                  >
                    {labels[i]}
                  </div>
                </div>
                <p className="text-xs mt-1 truncate text-text-secondary" style={{ fontSize: '10px' }}>
                  {p.brand}
                </p>
                <p className="text-xs" style={{ fontWeight: 600, fontSize: '10px' }}>
                  ₹{p.price.toLocaleString('en-IN')}
                </p>
              </div>
            );
          })}
        </div>
        <button
          className="w-full mt-3 py-2.5 text-sm border border-border"
          style={{ borderRadius: '4px', fontWeight: 700 }}
          onClick={() => navigate('/ai-assistant')}
        >
          Shop Complete Look · ₹{outfitPairing.reduce((s, p) => s + p.price, product.price).toLocaleString('en-IN')}
        </button>
      </div>

      {/* Product Details */}
      <div className="px-4 mb-4 pt-3 border-t border-border">
        <button
          className="w-full flex items-center justify-between py-2"
          onClick={() => {}}
        >
          <p className="text-sm" style={{ fontWeight: 700 }}>Product Details</p>
          <ChevronRightRounded sx={{ fontSize: 16, color: '#9CA3AF' }} />
        </button>
        <div className="space-y-1.5 text-sm text-text-secondary mt-1">
          <p>• Premium quality fabric with comfortable fit</p>
          <p>• Machine washable, easy to care for</p>
          <p>• Ideal for casual and semi-formal occasions</p>
          <p>• Country of Origin: India</p>
        </div>
      </div>

      {/* Similar Products */}
      {similar.length > 0 && (
        <div className="px-4 pb-4 pt-3 border-t border-border">
          <div className="flex items-center justify-between mb-3">
            <p className="text-sm" style={{ fontWeight: 700 }}>Similar Products</p>
            <button
              className="text-xs"
              style={{ color: '#6c47ff', fontWeight: 600 }}
              onClick={() => navigate('/search')}
            >
              See All
            </button>
          </div>
          <div className="flex gap-3 overflow-x-auto pb-1" style={{ scrollbarWidth: 'none' }}>
            {similar.map((p) => (
              <div key={p.id} className="flex-shrink-0 w-36">
                <ProductCard
                  brand={p.brand}
                  name={p.name}
                  price={p.price}
                  originalPrice={p.originalPrice}
                  imageUrl={p.imageUrl}
                  onClick={() => navigate('/product', { state: { productId: p.id } })}
                />
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Fixed CTA */}
      <div
        className="fixed bottom-16 left-0 right-0 bg-white border-t border-border px-4 py-3"
        style={{ zIndex: 30 }}
      >
        <AnimatePresence mode="wait">
          {addedToBag ? (
            <motion.div
              key="added"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              className="w-full py-3.5 text-center text-white text-sm"
              style={{ background: '#22C55E', borderRadius: '4px', fontWeight: 700 }}
            >
              ✓ Added to Bag!
            </motion.div>
          ) : (
            <motion.div
              key="cta"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex gap-3"
            >
              <motion.button
                onClick={() => setWishlisted(!wishlisted)}
                className="flex-1 py-3.5 border text-sm transition-all"
                style={{
                  border: wishlisted ? '2px solid #6c47ff' : '2px solid #E5E7EB',
                  borderRadius: '4px',
                  fontWeight: 700,
                  color: wishlisted ? '#6c47ff' : '#111827',
                  background: wishlisted ? '#FFF5F0' : '#FFFFFF',
                }}
                whileTap={{ scale: 0.97 }}
              >
                {wishlisted ? '♥ WISHLISTED' : '♡ WISHLIST'}
              </motion.button>
              <motion.button
                onClick={handleAddToBag}
                className="flex-1 py-3.5 text-white text-sm"
                style={{ background: '#6c47ff', borderRadius: '4px', fontWeight: 700, letterSpacing: '0.5px' }}
                whileTap={{ scale: 0.97 }}
              >
                ADD TO BAG
              </motion.button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <BottomNav />
    </div>
  );
}
