import { useState } from 'react';
import { useNavigate } from 'react-router';
import type { SvgIconComponent } from '@mui/icons-material';
import ChevronRightRounded from '@mui/icons-material/ChevronRightRounded';
import AutoAwesomeRounded from '@mui/icons-material/AutoAwesomeRounded';
import SettingsRounded from '@mui/icons-material/SettingsRounded';
import CloseRounded from '@mui/icons-material/CloseRounded';
import CheckRounded from '@mui/icons-material/CheckRounded';
import LogoutRounded from '@mui/icons-material/LogoutRounded';
import FavoriteBorderRounded from '@mui/icons-material/FavoriteBorderRounded';
import Inventory2Rounded from '@mui/icons-material/Inventory2Rounded';
import CreditCardRounded from '@mui/icons-material/CreditCardRounded';
import LocationOnRounded from '@mui/icons-material/LocationOnRounded';
import NotificationsRounded from '@mui/icons-material/NotificationsRounded';
import HelpOutlineRounded from '@mui/icons-material/HelpOutlineRounded';
import CheckroomRounded from '@mui/icons-material/CheckroomRounded';
import AddRounded from '@mui/icons-material/AddRounded';
import CheckCircleRounded from '@mui/icons-material/CheckCircleRounded';
import { motion, AnimatePresence } from 'motion/react';
import { BottomNav } from '../components/BottomNav';
import { PRODUCTS } from '../components/ProductCard';

const ACCENT = '#6c47ff';
const WARDROBE_ITEMS = PRODUCTS.slice(0, 4);
const STYLE_TAGS = ['Minimal', 'Casual', 'Contemporary', 'Neutral Tones', 'Earth Tones'];
const BRANDS = ['Zara', 'H&M', 'Mango', 'Uniqlo', 'Nike', "Levi's"];

export function ProfileScreen() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<'overview' | 'genome' | 'wardrobe'>('overview');
  const [showEdit, setShowEdit] = useState(false);
  const [editName, setEditName] = useState('Priya Sharma');
  const [editEmail, setEditEmail] = useState('priya@gmail.com');
  const [editPhone, setEditPhone] = useState('+91 98765 43210');
  const [savedName, setSavedName] = useState('Priya Sharma');

  const handleSaveEdit = () => {
    setSavedName(editName);
    setShowEdit(false);
  };

  return (
    <div className="min-h-screen bg-background pb-24">
      {/* Edit Profile Modal */}
      <AnimatePresence>
        {showEdit && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-end"
            style={{ background: 'rgba(0,0,0,0.5)' }}
            onClick={() => setShowEdit(false)}
          >
            <motion.div
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{ type: 'spring', damping: 28, stiffness: 300 }}
              className="w-full bg-white"
              style={{ borderRadius: '16px 16px 0 0', padding: '24px 16px 40px' }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between mb-6">
                <p style={{ fontSize: '17px', fontWeight: 700 }}>Edit Profile</p>
                <button onClick={() => setShowEdit(false)}>
                  <CloseRounded sx={{ fontSize: 20, color: '#9CA3AF' }} />
                </button>
              </div>
              <div className="space-y-4">
                {[
                  { label: 'Full Name', value: editName, setter: setEditName },
                  { label: 'Email', value: editEmail, setter: setEditEmail },
                  { label: 'Phone', value: editPhone, setter: setEditPhone },
                ].map(({ label, value, setter }) => (
                  <div key={label}>
                    <p className="text-xs text-text-secondary mb-1.5" style={{ fontWeight: 600 }}>{label}</p>
                    <input
                      value={value}
                      onChange={(e) => setter(e.target.value)}
                      className="w-full px-3 py-3 border-2 border-border text-sm outline-none bg-white"
                      style={{ borderRadius: '6px' }}
                    />
                  </div>
                ))}
              </div>
              <button
                onClick={handleSaveEdit}
                className="w-full mt-6 py-3.5 text-white text-sm flex items-center justify-center gap-2"
                style={{ background: ACCENT, borderRadius: '8px', fontWeight: 700 }}
              >
                <CheckRounded sx={{ fontSize: 16 }} /> Save Changes
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Header */}
      <div className="bg-white border-b border-border px-4 py-3 sticky top-0 z-20 flex items-center justify-between">
        <p style={{ fontSize: '16px', fontWeight: 700 }}>My Profile</p>
        <button className="text-text-secondary" onClick={() => setShowEdit(true)}>
          <SettingsRounded sx={{ fontSize: 20 }} />
        </button>
      </div>

      {/* Profile Hero */}
      <div className="bg-white px-4 pt-5 pb-4">
        <div className="flex flex-col items-center text-center">
          <div
            className="w-16 h-16 rounded-full flex items-center justify-center flex-shrink-0 mb-3"
            style={{ background: ACCENT, fontSize: '24px', color: '#fff', fontWeight: 800 }}
          >
            P
          </div>
          <p style={{ fontSize: '18px', fontWeight: 700, color: '#111827' }}>{savedName}</p>
          <p className="text-xs text-text-secondary mt-0.5">Member since 2023 · IntelliCart Pro</p>
          <div className="flex items-center gap-2 mt-2">
            <span
              className="px-2.5 py-1 text-xs flex items-center gap-1"
              style={{ background: '#f0ebff', borderRadius: '20px', color: ACCENT, fontWeight: 700 }}
            >
              <AutoAwesomeRounded sx={{ fontSize: 12, color: ACCENT }} /> Style IQ: Advanced
            </span>
            <span
              className="px-2.5 py-1 text-xs flex items-center gap-1"
              style={{ background: '#f0fdf4', borderRadius: '20px', color: '#16a34a', fontWeight: 700 }}
            >
              <CheckCircleRounded sx={{ fontSize: 12, color: '#16a34a' }} /> Verified
            </span>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="bg-white mt-0 flex border-b border-border sticky top-14 z-10">
        {(['overview', 'genome', 'wardrobe'] as const).map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className="flex-1 py-3 text-sm capitalize"
            style={{
              fontWeight: activeTab === tab ? 700 : 500,
              color: activeTab === tab ? ACCENT : '#6B7280',
              borderBottom: activeTab === tab ? `2px solid ${ACCENT}` : '2px solid transparent',
            }}
          >
            {tab === 'genome' ? 'IntelliSense' : tab.charAt(0).toUpperCase() + tab.slice(1)}
          </button>
        ))}
      </div>

      {activeTab === 'overview' && (
        <>
          {/* Style IQ Card */}
          <div className="bg-white mt-2 px-4 py-4 flex items-center gap-4">
            {/* Ring */}
            <div className="relative flex-shrink-0">
              <svg width="72" height="72" viewBox="0 0 72 72">
                <circle cx="36" cy="36" r="28" fill="none" stroke="#f0ebff" strokeWidth="7" />
                <circle
                  cx="36" cy="36" r="28"
                  fill="none"
                  stroke={ACCENT}
                  strokeWidth="7"
                  strokeLinecap="round"
                  strokeDasharray={`${2 * Math.PI * 28 * 0.87} ${2 * Math.PI * 28}`}
                  transform="rotate(-90 36 36)"
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span style={{ fontSize: '18px', fontWeight: 800, color: '#111827', lineHeight: 1 }}>87</span>
                <span style={{ fontSize: '9px', color: '#9CA3AF', fontWeight: 600 }}>Style IQ</span>
              </div>
            </div>
            <div>
              <p style={{ fontSize: '14px', fontWeight: 700, color: '#111827' }}>Your Style Profile</p>
              <p className="text-xs text-text-secondary mt-1 leading-5">
                Minimal · Casual · Contemporary<br />
                Preferred: Neutrals, Earth tones<br />
                AI understands your taste deeply
              </p>
            </div>
            <button
              onClick={() => setShowEdit(true)}
              className="ml-auto flex-shrink-0 px-3 py-1.5 text-xs border border-border"
              style={{ borderRadius: '6px', fontWeight: 600 }}
            >
              Edit
            </button>
          </div>

          {/* Stats grid */}
          <div className="bg-white mt-2 px-4 py-4">
            <div className="grid grid-cols-4 gap-2">
              {[
                { label: 'Orders', value: '47' },
                { label: 'Wishlist', value: '23' },
                { label: 'Saved Looks', value: '8' },
                { label: 'Return Rate', value: '2%' },
              ].map(({ label, value }) => (
                <div key={label} className="text-center">
                  <p style={{ fontSize: '20px', fontWeight: 800, color: '#111827' }}>{value}</p>
                  <p className="text-xs text-text-secondary mt-0.5 leading-tight">{label}</p>
                </div>
              ))}
            </div>
          </div>

          {/* AI Wardrobe widget */}
          <div className="mx-4 mt-2">
            <div
              className="p-4"
              style={{ background: '#f8f5ff', borderRadius: '10px', border: '1px solid #e9d5ff' }}
            >
              <div className="flex items-center gap-2 mb-2">
                <CheckroomRounded sx={{ fontSize: 20, color: ACCENT }} />
                <p className="flex items-center gap-1.5" style={{ fontSize: '13px', fontWeight: 700, color: '#111827' }}>
                  <AutoAwesomeRounded sx={{ fontSize: 13, color: ACCENT }} />AI Wardrobe Assistant
                </p>
              </div>
              <p className="text-xs text-text-secondary mb-3 leading-5">
                You have <strong>42 items</strong> in your digital wardrobe. AI has identified{' '}
                <strong>18 complete outfit combinations.</strong>
              </p>
              <div
                className="px-3 py-2 text-xs"
                style={{ background: '#f0ebff', borderRadius: '6px', color: ACCENT, fontWeight: 500 }}
              >
                <span className="inline-flex items-center gap-1"><AutoAwesomeRounded sx={{ fontSize: 12, color: ACCENT }} /> "This new shirt matches 5 items already in your wardrobe"</span>
              </div>
              <button
                onClick={() => setActiveTab('wardrobe')}
                className="w-full mt-3 py-2 text-xs"
                style={{ background: ACCENT, borderRadius: '6px', color: '#fff', fontWeight: 700 }}
              >
                View My Wardrobe
              </button>
            </div>
          </div>

          {/* Quick actions */}
          <div className="bg-white mt-2">
            {([
              { Icon: FavoriteBorderRounded, iconColor: '#ec4899', label: 'My Wishlist', sub: '23 items', path: '/wishlist' },
              { Icon: AutoAwesomeRounded, iconColor: ACCENT, label: 'AI Personal Stylist', sub: 'Chat with Aria', path: '/ai-assistant', badge: 'Chat' },
              { Icon: Inventory2Rounded, iconColor: '#6B7280', label: 'My Orders', sub: '47 orders', path: '/orders' },
              { Icon: CreditCardRounded, iconColor: '#6B7280', label: 'Payment Methods', sub: 'Manage cards & UPI', path: '/payment-methods' },
              { Icon: LocationOnRounded, iconColor: '#6B7280', label: 'Addresses', sub: 'Saved addresses', path: '/addresses' },
              { Icon: NotificationsRounded, iconColor: '#6B7280', label: 'Notifications', sub: 'Manage preferences', path: '/notifications' },
              { Icon: HelpOutlineRounded, iconColor: '#6B7280', label: 'Help & Support', sub: '24/7 assistance', path: '/help' },
            ] as { Icon: SvgIconComponent; iconColor: string; label: string; sub: string; path: string; badge?: string }[]).map((item) => (
              <button
                key={item.label}
                onClick={() => navigate(item.path)}
                className="w-full flex items-center gap-4 px-4 py-3.5 border-b border-border last:border-0"
              >
                <div
                  className="w-9 h-9 rounded-full flex items-center justify-center flex-shrink-0"
                  style={{ background: '#F8F9FC' }}
                >
                  <item.Icon className="bg-[#93303000] bg-[#93303000] bg-[#95313100] bg-[#b12d2d00] bg-[#c3282800] bg-[#c5272700] bg-[#c8272700] bg-[#cb262600] bg-[#d1242400] bg-[#d7222200] bg-[#de1e1e00] bg-[#e01d1d00] bg-[#e11d1d00] bg-[#e11d1d00] bg-[#e11d1d00] bg-[#e11d1d00] bg-[#e01d1d00] bg-[#e01d1d00] bg-[#e01d1d00] bg-[#e01d1d00] bg-[#e01d1d00] bg-[#e01e1e00] bg-[#e01e1e00] bg-[#e01e1e00] bg-[#df1e1e00] bg-[#df1e1e00] bg-[#de1f1f00] bg-[#dd1f1f00] bg-[#db202000] bg-[#d5232300] bg-[#b02f2f00] bg-[#96343400] bg-[#7f343400] bg-[#6d323200] bg-[#5c303000] bg-[#512d2d00] bg-[#40292900] bg-[#39262600] bg-[#32242400] bg-[#2c212100] bg-[#221c1c00] bg-[#1b181800] bg-[#14131300] bg-[#12111100] bg-[#11111100] bg-[#10101000] bg-[#0f0f0f00] bg-[#0f0f0f00] bg-[#0f0f0f00] bg-[#10101000] bg-[#10101000] bg-[#10101000] bg-[#10101000] bg-[#10101000] bg-[#10101000]" sx={{ fontSize: 18, color: item.iconColor }} />
                </div>
                <div className="flex-1 text-left">
                  <p className="text-sm" style={{ fontWeight: 600 }}>{item.label}</p>
                  {item.sub && <p className="text-xs text-text-secondary mt-0.5">{item.sub}</p>}
                </div>
                {item.badge && (
                  <span
                    className="text-xs px-2 py-0.5 mr-1"
                    style={{ background: '#f0ebff', borderRadius: '20px', color: ACCENT, fontWeight: 700 }}
                  >
                    {item.badge}
                  </span>
                )}
                <ChevronRightRounded sx={{ fontSize: 16, color: '#9CA3AF' }} />
              </button>
            ))}
          </div>

          <button
            onClick={() => navigate('/')}
            className="w-full py-4 mt-2 bg-white text-sm flex items-center justify-center gap-2"
            style={{ color: '#EF4444' }}
          >
            <LogoutRounded sx={{ fontSize: 16 }} />
            Sign Out
          </button>
        </>
      )}

      {activeTab === 'genome' && (
        <div className="px-4 py-4 space-y-3">
          <div
            className="p-4"
            style={{ background: '#1a0533', borderRadius: '10px' }}
          >
            <div className="flex items-center gap-2 mb-2">
              <AutoAwesomeRounded sx={{ fontSize: 16, color: '#a78bfa' }} />
              <p className="text-white text-sm" style={{ fontWeight: 700 }}>IntelliSense</p>
              <span
                className="ml-auto px-2 py-0.5 text-xs"
                style={{ background: ACCENT, borderRadius: '4px', color: '#fff', fontWeight: 700 }}
              >
                Score: 92
              </span>
            </div>
            <p className="text-white/60 text-xs mb-4">
              Your AI-built taste profile. Improves with every purchase and browse.
            </p>
            <div className="h-1.5 bg-white/10 rounded-full overflow-hidden">
              <div className="h-full rounded-full" style={{ width: '92%', background: ACCENT }} />
            </div>
          </div>

          <div className="bg-white p-4" style={{ borderRadius: '10px' }}>
            <p className="text-sm mb-3" style={{ fontWeight: 700 }}>Your Style Tags</p>
            <div className="flex flex-wrap gap-2">
              {STYLE_TAGS.map((tag) => (
                <span
                  key={tag}
                  className="px-3 py-1.5 text-xs"
                  style={{
                    background: '#f0ebff',
                    border: `1px solid #e9d5ff`,
                    borderRadius: '20px',
                    color: ACCENT,
                    fontWeight: 600,
                  }}
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          <div className="bg-white p-4" style={{ borderRadius: '10px' }}>
            <p className="text-sm mb-3" style={{ fontWeight: 700 }}>Your Brands</p>
            <div className="flex flex-wrap gap-2">
              {BRANDS.map((brand) => (
                <span
                  key={brand}
                  className="px-3 py-1.5 text-xs bg-muted border border-border"
                  style={{ borderRadius: '4px', fontWeight: 600 }}
                >
                  {brand}
                </span>
              ))}
            </div>
          </div>

          <div className="bg-white p-4" style={{ borderRadius: '10px' }}>
            <p className="text-sm mb-3" style={{ fontWeight: 700 }}>Style Preferences</p>
            <div className="space-y-3">
              {[
                { label: 'Minimalism', value: 88 },
                { label: 'Comfort First', value: 82 },
                { label: 'Neutral Palette', value: 76 },
                { label: 'Quality over Quantity', value: 94 },
              ].map(({ label, value }) => (
                <div key={label}>
                  <div className="flex justify-between text-xs mb-1">
                    <span className="text-text-secondary">{label}</span>
                    <span style={{ fontWeight: 700 }}>{value}%</span>
                  </div>
                  <div className="h-1.5 bg-muted rounded-full overflow-hidden">
                    <div
                      className="h-full rounded-full"
                      style={{ width: `${value}%`, background: ACCENT }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {activeTab === 'wardrobe' && (
        <div className="px-4 py-4">
          <div
            className="p-3 mb-4 flex items-start gap-2"
            style={{ background: '#f8f5ff', borderRadius: '8px', border: '1px solid #e9d5ff' }}
          >
            <AutoAwesomeRounded sx={{ fontSize: 14, color: ACCENT }} className="flex-shrink-0 mt-0.5" />
            <p className="text-xs" style={{ color: ACCENT }}>
              42 items · <strong>18 outfit combinations</strong> detected · 3 items need styling partners
            </p>
          </div>
          <div className="grid grid-cols-2 gap-3">
            {WARDROBE_ITEMS.map((product) => (
              <div
                key={product.id}
                className="cursor-pointer"
                onClick={() => navigate('/product', { state: { productId: product.id } })}
              >
                <div className="aspect-[3/4] bg-muted overflow-hidden" style={{ borderRadius: '6px' }}>
                  <img
                    src={product.imageUrl}
                    alt={product.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <p className="text-xs text-text-secondary mt-1.5" style={{ fontWeight: 600, textTransform: 'uppercase', fontSize: '9px' }}>
                  {product.brand}
                </p>
                <p className="text-sm truncate mt-0.5" style={{ fontWeight: 500 }}>{product.name}</p>
                <p className="flex items-center gap-0.5 text-xs" style={{ color: '#22C55E', fontWeight: 600, fontSize: '10px' }}>
                  <CheckCircleRounded sx={{ fontSize: 11, color: '#22C55E' }} /> Purchased
                </p>
              </div>
            ))}
          </div>
          <button
            className="w-full mt-4 py-3 border-2 border-dashed border-border text-sm text-text-secondary flex items-center justify-center gap-1.5"
            style={{ borderRadius: '6px', fontWeight: 600 }}
            onClick={() => navigate('/search')}
          >
            <AddRounded sx={{ fontSize: 16, color: '#9CA3AF' }} /> Add More Items
          </button>
        </div>
      )}

      <BottomNav />
    </div>
  );
}
