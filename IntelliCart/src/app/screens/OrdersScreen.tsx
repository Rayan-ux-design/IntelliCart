import { useNavigate } from 'react-router';
import ArrowBackIosNewRounded from '@mui/icons-material/ArrowBackIosNewRounded';
import AutoAwesomeRounded from '@mui/icons-material/AutoAwesomeRounded';
import ReplayRounded from '@mui/icons-material/ReplayRounded';
import { motion } from 'motion/react';
import { BottomNav } from '../components/BottomNav';
import { PRODUCTS } from '../components/ProductCard';

const ORDERS = [
  {
    id: 'ORD-4821',
    date: 'Jun 7, 2026',
    status: 'Out for Delivery',
    statusColor: '#6c47ff',
    eta: 'Today by 8 PM',
    items: [PRODUCTS[0], PRODUCTS[6]],
    total: PRODUCTS[0].price + PRODUCTS[6].price,
    aiNote: 'This order has a 97% on-time delivery probability',
  },
  {
    id: 'ORD-4756',
    date: 'May 28, 2026',
    status: 'Delivered',
    statusColor: '#22C55E',
    eta: 'Delivered May 30',
    items: [PRODUCTS[1]],
    total: PRODUCTS[1].price,
    aiNote: 'No return risk detected — great match!',
  },
  {
    id: 'ORD-4590',
    date: 'May 10, 2026',
    status: 'Delivered',
    statusColor: '#22C55E',
    eta: 'Delivered May 12',
    items: [PRODUCTS[3], PRODUCTS[4]],
    total: PRODUCTS[3].price + PRODUCTS[4].price,
    aiNote: null,
  },
];

export function OrdersScreen() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-background pb-24">
      <div className="bg-white border-b border-border px-4 py-3 flex items-center gap-3 sticky top-0 z-20">
        <button onClick={() => navigate('/profile')} className="text-foreground">
          <ArrowBackIosNewRounded sx={{ fontSize: 20 }} />
        </button>
        <p style={{ fontSize: '16px', fontWeight: 700 }}>My Orders</p>
      </div>

      <div className="px-4 py-4 space-y-3">
        {ORDERS.map((order, i) => (
          <motion.div
            key={order.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.08 }}
            className="bg-white"
            style={{ borderRadius: '4px', border: '1px solid #F3F4F6', overflow: 'hidden' }}
          >
            {/* Order header */}
            <div className="px-4 py-3 flex items-center justify-between border-b border-border">
              <div>
                <p className="text-xs text-text-secondary" style={{ fontWeight: 600 }}>{order.id}</p>
                <p className="text-xs text-text-secondary mt-0.5">{order.date}</p>
              </div>
              <div className="text-right">
                <p className="text-xs" style={{ fontWeight: 700, color: order.statusColor }}>{order.status}</p>
                <p className="text-xs text-text-secondary mt-0.5">{order.eta}</p>
              </div>
            </div>

            {/* Order items */}
            <div className="px-4 py-3 flex gap-3">
              {order.items.map((item) => (
                <div key={item.id} className="w-14 h-18 flex-shrink-0" style={{ height: '72px' }}>
                  <img src={item.imageUrl} alt={item.name} className="w-full h-full object-cover" style={{ borderRadius: '2px' }} />
                </div>
              ))}
              <div className="flex-1 min-w-0 py-0.5">
                <p className="text-sm truncate" style={{ fontWeight: 600 }}>
                  {order.items.map((i) => i.name).join(', ')}
                </p>
                <p className="text-sm mt-1" style={{ fontWeight: 700 }}>₹{order.total.toLocaleString('en-IN')}</p>
              </div>
            </div>

            {/* AI note */}
            {order.aiNote && (
              <div className="mx-4 mb-3 px-3 py-2 flex items-center gap-2" style={{ background: '#FFF5F0', borderRadius: '2px' }}>
                <AutoAwesomeRounded sx={{ fontSize: 12, color: '#6c47ff' }} className="flex-shrink-0" />
                <p className="text-xs" style={{ color: '#6c47ff', fontWeight: 500 }}>{order.aiNote}</p>
              </div>
            )}

            {/* Actions */}
            <div className="px-4 pb-3 flex gap-2">
              {order.status === 'Out for Delivery' ? (
                <button className="flex-1 py-2 text-xs border border-border" style={{ borderRadius: '2px', fontWeight: 600 }}>
                  Track Order
                </button>
              ) : (
                <>
                  <button
                    onClick={() => navigate('/product', { state: { productId: order.items[0].id } })}
                    className="flex-1 py-2 text-xs border border-border flex items-center justify-center gap-1"
                    style={{ borderRadius: '2px', fontWeight: 600 }}
                  >
                    <ReplayRounded sx={{ fontSize: 12 }} /> Return
                  </button>
                  <button
                    onClick={() => navigate('/product', { state: { productId: order.items[0].id } })}
                    className="flex-1 py-2 text-xs"
                    style={{ borderRadius: '2px', fontWeight: 700, background: '#6c47ff', color: '#fff' }}
                  >
                    Buy Again
                  </button>
                </>
              )}
            </div>
          </motion.div>
        ))}
      </div>

      <BottomNav />
    </div>
  );
}
