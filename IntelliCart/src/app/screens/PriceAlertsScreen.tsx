import { useState } from 'react';
import { useNavigate } from 'react-router';
import ArrowBackIosNewRounded from '@mui/icons-material/ArrowBackIosNewRounded';
import TrendingDownRounded from '@mui/icons-material/TrendingDownRounded';
import NotificationsRounded from '@mui/icons-material/NotificationsRounded';
import NotificationsOffRounded from '@mui/icons-material/NotificationsOffRounded';
import AutoAwesomeRounded from '@mui/icons-material/AutoAwesomeRounded';
import { motion, AnimatePresence } from 'motion/react';
import { BottomNav } from '../components/BottomNav';
import { PRODUCTS } from '../components/ProductCard';

const ALERTS = [
  { product: PRODUCTS[0], targetPrice: 3999, currentDrop: 800, triggered: true },
  { product: PRODUCTS[1], targetPrice: 4500, currentDrop: 0, triggered: false },
  { product: PRODUCTS[3], targetPrice: 7000, currentDrop: 2000, triggered: true },
  { product: PRODUCTS[6], targetPrice: 1999, currentDrop: 0, triggered: false },
  { product: PRODUCTS[9], targetPrice: 7000, currentDrop: 500, triggered: false },
];

export function PriceAlertsScreen() {
  const navigate = useNavigate();
  const [alerts, setAlerts] = useState(ALERTS.map((a, i) => ({ ...a, active: true, id: i })));

  const toggle = (id: number) => {
    setAlerts((prev) => prev.map((a) => a.id === id ? { ...a, active: !a.active } : a));
  };

  const triggered = alerts.filter((a) => a.triggered && a.active);

  return (
    <div className="min-h-screen bg-background pb-24">
      <div className="bg-white border-b border-border px-4 py-3 flex items-center gap-3 sticky top-0 z-20">
        <button onClick={() => navigate('/profile')} className="text-foreground">
          <ArrowBackIosNewRounded sx={{ fontSize: 20 }} />
        </button>
        <div>
          <p style={{ fontSize: '16px', fontWeight: 700 }}>Price Alerts</p>
          <p className="text-xs text-text-secondary">{alerts.filter((a) => a.active).length} active alerts</p>
        </div>
      </div>

      {triggered.length > 0 && (
        <div className="px-4 pt-4">
          <div className="p-4" style={{ background: '#111827', borderRadius: '4px' }}>
            <div className="flex items-center gap-2 mb-2">
              <AutoAwesomeRounded sx={{ fontSize: 16, color: '#6c47ff' }} />
              <p className="text-white text-sm" style={{ fontWeight: 700 }}>🎉 Price Drop Alerts!</p>
            </div>
            <p className="text-white/60 text-xs mb-3">
              {triggered.length} item{triggered.length > 1 ? 's have' : ' has'} hit your target price
            </p>
            <div className="flex gap-2">
              {triggered.map((a) => (
                <div key={a.id} className="w-12 h-16 overflow-hidden flex-shrink-0" style={{ borderRadius: '2px' }}>
                  <img src={a.product.imageUrl} alt="" className="w-full h-full object-cover" />
                </div>
              ))}
              <button
                onClick={() => navigate('/search')}
                className="flex-shrink-0 px-4 py-2 text-xs self-end ml-auto"
                style={{ background: '#6c47ff', color: '#fff', borderRadius: '2px', fontWeight: 700 }}
              >
                Shop Now
              </button>
            </div>
          </div>
        </div>
      )}

      <div className="px-4 py-4 space-y-3">
        <p className="text-xs text-text-secondary uppercase tracking-wider" style={{ fontWeight: 600 }}>
          All Alerts
        </p>
        <AnimatePresence>
          {alerts.map((alert, i) => {
            const disc = Math.round((1 - alert.product.price / alert.product.originalPrice) * 100);
            return (
              <motion.div
                key={alert.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.06 }}
                className="bg-white flex gap-3 p-3"
                style={{
                  borderRadius: '4px',
                  border: `1px solid ${alert.triggered && alert.active ? '#BBF7D0' : '#F3F4F6'}`,
                  background: alert.triggered && alert.active ? '#F0FDF4' : '#FFFFFF',
                  opacity: alert.active ? 1 : 0.5,
                }}
              >
                <div
                  className="w-14 h-18 flex-shrink-0 overflow-hidden cursor-pointer"
                  style={{ height: '72px', borderRadius: '2px' }}
                  onClick={() => navigate('/product', { state: { productId: alert.product.id } })}
                >
                  <img src={alert.product.imageUrl} alt={alert.product.name} className="w-full h-full object-cover" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-xs text-text-secondary" style={{ fontWeight: 600, textTransform: 'uppercase', fontSize: '10px' }}>{alert.product.brand}</p>
                  <p className="text-sm truncate mt-0.5" style={{ fontWeight: 500 }}>{alert.product.name}</p>
                  <div className="flex items-center gap-2 mt-1">
                    <span className="text-xs text-text-secondary">Current: <span style={{ fontWeight: 700, color: '#111827' }}>₹{alert.product.price.toLocaleString('en-IN')}</span></span>
                  </div>
                  <div className="flex items-center gap-1.5 mt-1">
                    <TrendingDownRounded sx={{ fontSize: 12, color: alert.triggered ? '#22C55E' : '#6B7280' }} />
                    <span className="text-xs" style={{ color: alert.triggered ? '#22C55E' : '#6B7280', fontWeight: 600 }}>
                      Target: ₹{alert.targetPrice.toLocaleString('en-IN')}
                      {alert.triggered ? ' — REACHED!' : ` (₹${(alert.product.price - alert.targetPrice).toLocaleString('en-IN')} to go)`}
                    </span>
                  </div>
                </div>
                <button
                  onClick={() => toggle(alert.id)}
                  className="flex-shrink-0 self-start mt-0.5"
                >
                  {alert.active
                    ? <NotificationsRounded sx={{ fontSize: 16, color: '#6c47ff' }} />
                    : <NotificationsOffRounded sx={{ fontSize: 16, color: '#9CA3AF' }} />
                  }
                </button>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>

      <BottomNav />
    </div>
  );
}
