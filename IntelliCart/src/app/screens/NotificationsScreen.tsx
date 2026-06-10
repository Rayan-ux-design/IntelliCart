import { useState } from 'react';
import { useNavigate } from 'react-router';
import ArrowBackIosNewRounded from '@mui/icons-material/ArrowBackIosNewRounded';
import AutoAwesomeRounded from '@mui/icons-material/AutoAwesomeRounded';
import LocalOfferRounded from '@mui/icons-material/LocalOfferRounded';
import Inventory2Rounded from '@mui/icons-material/Inventory2Rounded';
import TrendingDownRounded from '@mui/icons-material/TrendingDownRounded';
import FavoriteRounded from '@mui/icons-material/FavoriteRounded';
import { motion } from 'motion/react';
import { BottomNav } from '../components/BottomNav';

const NOTIFS = [
  { id: 1, icon: TrendingDownRounded, color: '#22C55E', bg: '#F0FDF4', title: 'Price Drop!', body: 'Zara Oversized Trench Coat dropped to ₹3,999 (was ₹4,999)', time: '2h ago', unread: true },
  { id: 2, icon: Inventory2Rounded, color: '#6c47ff', bg: '#FFF5F0', title: 'Order Out for Delivery', body: 'ORD-4821 is on its way — expected today by 8 PM', time: '4h ago', unread: true },
  { id: 3, icon: AutoAwesomeRounded, color: '#6366F1', bg: '#EEF2FF', title: 'New AI Recommendation', body: 'Based on your recent views, we found 3 perfect matches for your IntelliSense', time: '1d ago', unread: false },
  { id: 4, icon: LocalOfferRounded, color: '#F59E0B', bg: '#FFFBEB', title: 'Flash Sale — 40% Off', body: 'Selected styles from Mango, H&M & Uniqlo. Ends in 3 hours!', time: '1d ago', unread: false },
  { id: 5, icon: FavoriteRounded, color: '#EF4444', bg: '#FEF2F2', title: 'Wishlist Item Low on Stock', body: 'Massimo Dutti Wide-Leg Trousers — only 3 left in size M', time: '2d ago', unread: false },
  { id: 6, icon: AutoAwesomeRounded, color: '#6c47ff', bg: '#FFF5F0', title: 'IntelliSense Updated', body: 'Your AI stylist refined your IntelliSense based on recent activity', time: '3d ago', unread: false },
];

export function NotificationsScreen() {
  const navigate = useNavigate();
  const [notifs, setNotifs] = useState(NOTIFS);

  const markAllRead = () => setNotifs((prev) => prev.map((n) => ({ ...n, unread: false })));
  const unreadCount = notifs.filter((n) => n.unread).length;

  return (
    <div className="min-h-screen bg-background pb-24">
      <div className="bg-white border-b border-border px-4 py-3 flex items-center gap-3 sticky top-0 z-20">
        <button onClick={() => navigate('/profile')} className="text-foreground">
          <ArrowBackIosNewRounded sx={{ fontSize: 20 }} />
        </button>
        <div className="flex-1">
          <p style={{ fontSize: '16px', fontWeight: 700 }}>Notifications</p>
          {unreadCount > 0 && (
            <p className="text-xs text-text-secondary">{unreadCount} unread</p>
          )}
        </div>
        {unreadCount > 0 && (
          <button onClick={markAllRead} className="text-xs" style={{ color: '#6c47ff', fontWeight: 600 }}>
            Mark all read
          </button>
        )}
      </div>

      <div className="px-4 py-3 space-y-2">
        {notifs.map((notif, i) => {
          const Icon = notif.icon;
          return (
            <motion.div
              key={notif.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.06 }}
              className="bg-white flex gap-3 px-4 py-3.5 cursor-pointer"
              style={{
                borderRadius: '4px',
                border: `1px solid ${notif.unread ? '#FFD6C5' : '#F3F4F6'}`,
                background: notif.unread ? '#FFFBF9' : '#FFFFFF',
              }}
              onClick={() => setNotifs((prev) => prev.map((n) => n.id === notif.id ? { ...n, unread: false } : n))}
            >
              <div
                className="w-9 h-9 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5"
                style={{ background: notif.bg }}
              >
                <Icon sx={{ fontSize: 16, color: notif.color }} />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between gap-2">
                  <p className="text-sm" style={{ fontWeight: notif.unread ? 700 : 600, color: '#111827' }}>
                    {notif.title}
                  </p>
                  <span className="text-xs text-text-secondary flex-shrink-0">{notif.time}</span>
                </div>
                <p className="text-xs text-text-secondary mt-0.5" style={{ lineHeight: 1.5 }}>{notif.body}</p>
              </div>
              {notif.unread && (
                <div className="w-2 h-2 rounded-full flex-shrink-0 mt-1.5" style={{ background: '#6c47ff' }} />
              )}
            </motion.div>
          );
        })}
      </div>

      <BottomNav />
    </div>
  );
}
