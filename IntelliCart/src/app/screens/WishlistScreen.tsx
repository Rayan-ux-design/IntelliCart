import { useState } from 'react';
import { useNavigate } from 'react-router';
import FavoriteRounded from '@mui/icons-material/FavoriteRounded';
import DeleteOutlineRounded from '@mui/icons-material/DeleteOutlineRounded';
import ShoppingBagRounded from '@mui/icons-material/ShoppingBagRounded';
import AutoAwesomeRounded from '@mui/icons-material/AutoAwesomeRounded';
import { motion, AnimatePresence } from 'motion/react';
import { BottomNav } from '../components/BottomNav';
import { PRODUCTS } from '../components/ProductCard';
import { useCart } from '../context/CartContext';

const INITIAL_WISHLIST = PRODUCTS.slice(0, 6);

export function WishlistScreen() {
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const [items, setItems] = useState(INITIAL_WISHLIST);
  const [addedId, setAddedId] = useState<string | null>(null);

  const remove = (id: string) => setItems((prev) => prev.filter((p) => p.id !== id));

  const handleAdd = (product: typeof PRODUCTS[0]) => {
    addToCart(product.id, product.imageUrl);
    setAddedId(product.id);
    setTimeout(() => setAddedId(null), 1800);
  };

  return (
    <div className="min-h-screen bg-background pb-24">
      {/* Header */}
      <div className="bg-white border-b border-border px-4 py-3 sticky top-0 z-20 flex items-center justify-between">
        <div>
          <p style={{ fontSize: '17px', fontWeight: 800, color: '#111827' }}>Wishlist</p>
          <p className="text-xs text-text-secondary mt-0.5">{items.length} saved items</p>
        </div>
        <button
          onClick={() => setItems([])}
          className="text-xs text-text-secondary"
          style={{ fontWeight: 500 }}
        >
          Clear All
        </button>
      </div>

      {items.length === 0 ? (
        <div className="flex flex-col items-center justify-center px-8 py-24 gap-4">
          <div
            className="w-20 h-20 rounded-full flex items-center justify-center"
            style={{ background: '#FFF5F0' }}
          >
            <FavoriteRounded sx={{ fontSize: 36, color: '#6c47ff' }} />
          </div>
          <p style={{ fontSize: '18px', fontWeight: 700, color: '#111827' }}>Your wishlist is empty</p>
          <p className="text-sm text-text-secondary text-center">
            Save items you love and come back to them anytime
          </p>
          <button
            onClick={() => navigate('/search')}
            className="mt-2 px-8 py-3 text-white text-sm"
            style={{ background: '#6c47ff', borderRadius: '4px', fontWeight: 700 }}
          >
            Start Shopping
          </button>
        </div>
      ) : (
        <>
          {/* AI insight strip */}
          <div
            className="mx-4 mt-3 px-4 py-3 flex items-center gap-3"
            style={{ background: '#FFF5F0', borderRadius: '4px', border: '1px solid #FFD6C5' }}
          >
            <AutoAwesomeRounded sx={{ fontSize: 16, color: '#6c47ff' }} className="flex-shrink-0" />
            <p className="text-xs flex-1" style={{ color: '#111827' }}>
              <span style={{ fontWeight: 700 }}>2 items</span> in your wishlist dropped in price · Save ₹1,200 total
            </p>
            <span className="text-xs flex-shrink-0" style={{ color: '#6c47ff', fontWeight: 700 }}>
              VIEW
            </span>
          </div>

          <div className="grid grid-cols-2 gap-3 px-4 pt-3">
            <AnimatePresence>
              {items.map((product) => {
                const discount = Math.round((1 - product.price / product.originalPrice) * 100);
                const isAdded = addedId === product.id;
                return (
                  <motion.div
                    key={product.id}
                    layout
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    className="bg-white relative cursor-pointer"
                    style={{ borderRadius: '4px', border: '1px solid #F3F4F6', overflow: 'hidden' }}
                    onClick={() => navigate('/product', { state: { productId: product.id } })}
                  >
                    <div className="relative aspect-[3/4]">
                      <img src={product.imageUrl} alt={product.name} className="w-full h-full object-cover" />
                      {discount >= 10 && (
                        <div
                          className="absolute top-2 left-2 px-1.5 py-0.5 text-white"
                          style={{ background: '#6c47ff', borderRadius: '2px', fontSize: '9px', fontWeight: 700 }}
                        >
                          {discount}% OFF
                        </div>
                      )}
                      <button
                        onClick={(e) => { e.stopPropagation(); remove(product.id); }}
                        className="absolute top-2 right-2 w-7 h-7 bg-white rounded-full flex items-center justify-center"
                        style={{ boxShadow: '0 1px 4px rgba(0,0,0,0.15)' }}
                      >
                        <DeleteOutlineRounded sx={{ fontSize: 14, color: '#EF4444' }} />
                      </button>
                    </div>
                    <div className="p-2.5">
                      <p className="text-xs text-text-secondary uppercase" style={{ fontSize: '9px', fontWeight: 700, letterSpacing: '0.5px' }}>
                        {product.brand}
                      </p>
                      <p className="text-sm truncate mt-0.5" style={{ fontWeight: 500 }}>{product.name}</p>
                      <div className="flex items-center gap-1 mt-1">
                        <span className="text-sm" style={{ fontWeight: 700 }}>₹{product.price.toLocaleString('en-IN')}</span>
                        <span className="text-xs text-text-secondary line-through">₹{product.originalPrice.toLocaleString('en-IN')}</span>
                      </div>
                      <button
                        onClick={(e) => { e.stopPropagation(); handleAdd(product); }}
                        className="w-full mt-2 py-1.5 text-xs flex items-center justify-center gap-1.5 border border-border"
                        style={{
                          borderRadius: '2px',
                          fontWeight: 700,
                          background: isAdded ? '#22C55E' : '#FFFFFF',
                          color: isAdded ? '#fff' : '#111827',
                          border: isAdded ? 'none' : undefined,
                          transition: 'all 0.25s',
                        }}
                      >
                        {isAdded ? (
                          '✓ Added to Bag'
                        ) : (
                          <><ShoppingBagRounded sx={{ fontSize: 12 }} /> Add to Bag</>
                        )}
                      </button>
                    </div>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </div>
        </>
      )}

      <BottomNav />
    </div>
  );
}
