import { useState } from 'react';
import { useNavigate } from 'react-router';
import ArrowBackIosNewRounded from '@mui/icons-material/ArrowBackIosNewRounded';
import DeleteOutlineRounded from '@mui/icons-material/DeleteOutlineRounded';
import LocalOfferRounded from '@mui/icons-material/LocalOfferRounded';
import ChevronRightRounded from '@mui/icons-material/ChevronRightRounded';
import AutoAwesomeRounded from '@mui/icons-material/AutoAwesomeRounded';
import AddRounded from '@mui/icons-material/AddRounded';
import { motion, AnimatePresence } from 'motion/react';
import { BottomNav } from '../components/BottomNav';
import { ProductCard, PRODUCTS } from '../components/ProductCard';

interface CartItem {
  productId: string;
  size: string;
  qty: number;
}

const INITIAL_CART: CartItem[] = [
  { productId: 'w1', size: 'M', qty: 1 },
  { productId: 'm1', size: 'L', qty: 1 },
];

export function CartScreen() {
  const navigate = useNavigate();
  const [cartItems, setCartItems] = useState<CartItem[]>(INITIAL_CART);
  const [coupon, setCoupon] = useState('');
  const [bundleAdded, setBundleAdded] = useState(false);

  const cartProducts = cartItems
    .map((item) => ({ ...item, product: PRODUCTS.find((p) => p.id === item.productId)! }))
    .filter((item) => item.product);

  const subtotal = cartProducts.reduce((s, i) => s + i.product.price * i.qty, 0);
  const mrpTotal = cartProducts.reduce((s, i) => s + i.product.originalPrice * i.qty, 0);
  const mrpDiscount = mrpTotal - subtotal;
  const aiSavings = 1200;
  const total = subtotal - aiSavings;

  const updateQty = (productId: string, delta: number) => {
    setCartItems((prev) =>
      prev
        .map((item) =>
          item.productId === productId ? { ...item, qty: Math.max(0, item.qty + delta) } : item
        )
        .filter((item) => item.qty > 0)
    );
  };

  const removeItem = (productId: string) =>
    setCartItems((prev) => prev.filter((item) => item.productId !== productId));

  // Complementary items for "complete the look"
  const completeTheLook = PRODUCTS.filter((p) => !cartItems.find((ci) => ci.productId === p.id)).slice(0, 4);
  // Bundle suggestions
  const bundleItems = PRODUCTS.filter((p) => !cartItems.find((ci) => ci.productId === p.id)).slice(4, 6);
  // "You may also like"
  const suggestions = PRODUCTS.filter((p) => !cartItems.find((ci) => ci.productId === p.id)).slice(6, 12);

  return (
    <div className="min-h-screen bg-background pb-20">
      <div className="bg-white border-b border-border px-4 py-3 flex items-center gap-3 sticky top-0 z-20">
        <button onClick={() => navigate(-1)} className="text-foreground">
          <ArrowBackIosNewRounded sx={{ fontSize: 20 }} />
        </button>
        <div>
          <p style={{ fontSize: '16px', fontWeight: 700, color: '#111827' }}>My Bag</p>
          <p className="text-xs text-text-secondary">
            {cartProducts.length} {cartProducts.length === 1 ? 'item' : 'items'}
          </p>
        </div>
      </div>

      {cartProducts.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-24 px-6 text-center">
          <div className="text-5xl mb-4">🛍️</div>
          <p style={{ fontSize: '18px', fontWeight: 700 }}>Your bag is empty</p>
          <p className="text-sm text-text-secondary mt-2 mb-6">Add items you love to your bag</p>
          <button
            onClick={() => navigate('/home')}
            className="px-6 py-3 text-white text-sm"
            style={{ background: '#6c47ff', borderRadius: '4px', fontWeight: 700 }}
          >
            CONTINUE SHOPPING
          </button>
        </div>
      ) : (
        <>
          {/* Cart Items */}
          <div className="bg-white mt-2 divide-y divide-border">
            <AnimatePresence>
              {cartProducts.map(({ product, size, qty, productId }) => (
                <motion.div
                  key={productId}
                  layout
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.2 }}
                  className="flex gap-3 px-4 py-4"
                >
                  <div
                    className="flex-shrink-0 bg-muted overflow-hidden cursor-pointer"
                    style={{ width: '88px', height: '112px' }}
                    onClick={() => navigate('/product', { state: { productId } })}
                  >
                    <img src={product.imageUrl} alt={product.name} className="w-full h-full object-cover" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs text-text-secondary uppercase tracking-wider" style={{ fontWeight: 600 }}>
                      {product.brand}
                    </p>
                    <p className="text-sm mt-0.5 mb-1" style={{ fontWeight: 500, lineHeight: 1.3 }}>
                      {product.name}
                    </p>
                    <p className="text-xs text-text-secondary mb-2">Size: {size}</p>
                    <div className="flex items-baseline gap-1.5 mb-3">
                      <span className="text-sm" style={{ fontWeight: 700 }}>
                        ₹{product.price.toLocaleString('en-IN')}
                      </span>
                      <span className="text-xs text-text-secondary line-through">
                        ₹{product.originalPrice.toLocaleString('en-IN')}
                      </span>
                      <span className="text-xs" style={{ color: '#22C55E', fontWeight: 600 }}>
                        {Math.round((1 - product.price / product.originalPrice) * 100)}% off
                      </span>
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center border border-border" style={{ borderRadius: '4px' }}>
                        <button
                          onClick={() => updateQty(productId, -1)}
                          className="w-8 h-8 flex items-center justify-center text-foreground"
                          style={{ fontWeight: 600 }}
                        >
                          −
                        </button>
                        <span className="w-8 text-center text-sm" style={{ fontWeight: 600 }}>{qty}</span>
                        <button
                          onClick={() => updateQty(productId, 1)}
                          className="w-8 h-8 flex items-center justify-center text-foreground"
                          style={{ fontWeight: 600 }}
                        >
                          +
                        </button>
                      </div>
                      <button onClick={() => removeItem(productId)} className="text-text-secondary hover:text-destructive">
                        <DeleteOutlineRounded sx={{ fontSize: 16 }} />
                      </button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

          {/* Complete the Look */}
          <div className="bg-white mt-2 px-4 pt-4 pb-4">
            <div className="flex items-center gap-2 mb-1">
              <AutoAwesomeRounded sx={{ fontSize: 16, color: '#6c47ff' }} />
              <p style={{ fontSize: '15px', fontWeight: 700 }}>Complete Your Look</p>
            </div>
            <p className="text-xs text-text-secondary mb-3">AI-matched accessories & styling pieces</p>
            <div className="flex gap-3 overflow-x-auto pb-1" style={{ scrollbarWidth: 'none' }}>
              {completeTheLook.map((product) => (
                <div key={product.id} className="flex-shrink-0" style={{ width: '120px' }}>
                  <div className="relative">
                    <div
                      className="aspect-[3/4] bg-muted overflow-hidden cursor-pointer"
                      onClick={() => navigate('/product', { state: { productId: product.id } })}
                    >
                      <img src={product.imageUrl} alt={product.name} className="w-full h-full object-cover" />
                    </div>
                    <button
                      className="absolute bottom-2 right-2 w-7 h-7 rounded-full flex items-center justify-center text-white"
                      style={{ background: '#6c47ff', boxShadow: '0 2px 6px rgba(0,0,0,0.2)' }}
                      onClick={() => setCartItems((prev) => [...prev, { productId: product.id, size: 'M', qty: 1 }])}
                    >
                      <AddRounded sx={{ fontSize: 14 }} />
                    </button>
                  </div>
                  <p className="text-xs mt-1 truncate text-text-secondary" style={{ fontSize: '10px', fontWeight: 600 }}>
                    {product.brand}
                  </p>
                  <p className="text-xs truncate" style={{ fontWeight: 600 }}>
                    ₹{product.price.toLocaleString('en-IN')}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Frequently Bought Together Bundle */}
          <div className="bg-white mt-2 px-4 pt-4 pb-4">
            <p style={{ fontSize: '15px', fontWeight: 700 }} className="mb-1">
              Frequently Bought Together
            </p>
            <p className="text-xs text-text-secondary mb-3">Save 12% when bought as a bundle</p>
            <div className="flex gap-3 mb-3">
              {bundleItems.map((product, i) => (
                <div key={product.id} className="flex items-center gap-2">
                  {i > 0 && <span className="text-text-secondary text-sm">+</span>}
                  <div className="flex gap-2 items-center">
                    <div
                      className="bg-muted overflow-hidden flex-shrink-0"
                      style={{ width: '64px', height: '80px' }}
                    >
                      <img src={product.imageUrl} alt={product.name} className="w-full h-full object-cover" />
                    </div>
                    <div>
                      <p className="text-xs truncate text-text-secondary" style={{ maxWidth: '80px', fontWeight: 600 }}>
                        {product.brand}
                      </p>
                      <p className="text-xs" style={{ fontWeight: 700 }}>
                        ₹{product.price.toLocaleString('en-IN')}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <AnimatePresence mode="wait">
              {bundleAdded ? (
                <motion.div
                  key="added"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="w-full py-2.5 text-center text-sm"
                  style={{ background: '#22C55E', borderRadius: '4px', color: '#fff', fontWeight: 700 }}
                >
                  ✓ Bundle Added!
                </motion.div>
              ) : (
                <motion.button
                  key="btn"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  onClick={() => setBundleAdded(true)}
                  className="w-full py-2.5 text-sm border-2"
                  style={{ borderColor: '#6c47ff', borderRadius: '4px', color: '#6c47ff', fontWeight: 700 }}
                >
                  Add Bundle · Save ₹{Math.round(bundleItems.reduce((s, p) => s + p.price, 0) * 0.12).toLocaleString('en-IN')}
                </motion.button>
              )}
            </AnimatePresence>
          </div>

          {/* AI Savings */}
          <div
            className="mx-4 mt-2 px-4 py-3 flex items-center gap-3"
            style={{ background: '#FFF5F0', borderRadius: '4px', border: '1px solid #FFD6C5' }}
          >
            <AutoAwesomeRounded sx={{ fontSize: 16, color: '#6c47ff' }} className="flex-shrink-0" />
            <div>
              <p className="text-xs" style={{ fontWeight: 600, color: '#6c47ff' }}>
                AI saved you ₹{aiSavings.toLocaleString('en-IN')} on this order
              </p>
              <p className="text-xs text-text-secondary mt-0.5">Best price timing + coupon recommendations</p>
            </div>
          </div>

          {/* Coupon */}
          <div className="bg-white mt-2 px-4 py-4 flex items-center gap-3">
            <LocalOfferRounded sx={{ fontSize: 16, color: '#9CA3AF' }} className="flex-shrink-0" />
            <input
              value={coupon}
              onChange={(e) => setCoupon(e.target.value)}
              placeholder="Enter coupon code"
              className="flex-1 text-sm outline-none bg-transparent placeholder:text-text-secondary"
            />
            <button className="text-sm" style={{ color: '#6c47ff', fontWeight: 700 }}>APPLY</button>
          </div>

          {/* Price Details */}
          <div className="bg-white mt-2 px-4 py-4">
            <p className="text-sm mb-4" style={{ fontWeight: 700 }}>
              PRICE DETAILS ({cartProducts.length} items)
            </p>
            <div className="space-y-3">
              <div className="flex justify-between text-sm">
                <span className="text-text-secondary">Total MRP</span>
                <span>₹{mrpTotal.toLocaleString('en-IN')}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-text-secondary">Discount on MRP</span>
                <span style={{ color: '#22C55E', fontWeight: 500 }}>
                  −₹{mrpDiscount.toLocaleString('en-IN')}
                </span>
              </div>
              <div className="flex justify-between text-sm">
                <div className="flex items-center gap-1 text-text-secondary">
                  AI Savings <AutoAwesomeRounded sx={{ fontSize: 12, color: '#6c47ff' }} />
                </div>
                <span style={{ color: '#22C55E', fontWeight: 500 }}>
                  −₹{aiSavings.toLocaleString('en-IN')}
                </span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-text-secondary">Delivery</span>
                <span style={{ color: '#22C55E', fontWeight: 500 }}>FREE</span>
              </div>
              <div className="border-t border-border pt-3 flex justify-between">
                <span style={{ fontWeight: 700 }}>Total Amount</span>
                <span style={{ fontWeight: 700, fontSize: '16px' }}>₹{total.toLocaleString('en-IN')}</span>
              </div>
            </div>
            <button
              onClick={() => navigate('/checkout')}
              className="w-full mt-4 py-3.5 text-white text-sm"
              style={{ background: '#6c47ff', borderRadius: '4px', fontWeight: 700, letterSpacing: '0.5px' }}
            >
              PLACE ORDER
            </button>
          </div>

          {/* You May Also Like */}
          <div className="bg-white mt-2 px-4 py-4">
            <div className="flex items-center justify-between mb-3">
              <p style={{ fontSize: '15px', fontWeight: 700 }}>You May Also Like</p>
              <button
                className="flex items-center gap-0.5 text-xs"
                onClick={() => navigate('/search')}
                style={{ color: '#6c47ff', fontWeight: 600 }}
              >
                See All <ChevronRightRounded sx={{ fontSize: 14 }} />
              </button>
            </div>
            <div className="grid grid-cols-2 gap-3">
              {suggestions.slice(0, 4).map((product) => (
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
        </>
      )}

      <BottomNav />
    </div>
  );
}
