import { useState } from 'react';
import { useNavigate } from 'react-router';
import ArrowBackIosNewRounded from '@mui/icons-material/ArrowBackIosNewRounded';
import CreditCardRounded from '@mui/icons-material/CreditCardRounded';
import AddRounded from '@mui/icons-material/AddRounded';
import CheckCircleRounded from '@mui/icons-material/CheckCircleRounded';
import DeleteOutlineRounded from '@mui/icons-material/DeleteOutlineRounded';
import AccountBalanceWalletRounded from '@mui/icons-material/AccountBalanceWalletRounded';
import PhoneAndroidRounded from '@mui/icons-material/PhoneAndroidRounded';
import { motion, AnimatePresence } from 'motion/react';

const ACCENT = '#6c47ff';

const SAVED_CARDS = [
  { id: '1', type: 'Visa', last4: '4242', name: 'Priya Sharma', expiry: '08/27', color: '#1a1f71', isDefault: true },
  { id: '2', type: 'Mastercard', last4: '8765', name: 'Priya Sharma', expiry: '03/26', color: '#eb001b', isDefault: false },
];

const UPI_IDS = [
  { id: 'u1', handle: 'priya@okaxis', app: 'PhonePe', isDefault: true },
  { id: 'u2', handle: 'priya.sharma@upi', app: 'Google Pay', isDefault: false },
];

type Tab = 'cards' | 'upi' | 'wallet';

export function PaymentMethodsScreen() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<Tab>('cards');
  const [showAddCard, setShowAddCard] = useState(false);
  const [cards, setCards] = useState(SAVED_CARDS);

  const deleteCard = (id: string) => setCards((prev) => prev.filter((c) => c.id !== id));
  const setDefault = (id: string) => setCards((prev) => prev.map((c) => ({ ...c, isDefault: c.id === id })));

  return (
    <div className="min-h-screen" style={{ background: '#f8f9fc' }}>
      {/* Header */}
      <div className="bg-white border-b border-border px-4 pt-12 pb-4 sticky top-0 z-10">
        <div className="flex items-center gap-3">
          <button
            onClick={() => navigate(-1)}
            className="w-8 h-8 flex items-center justify-center rounded-full flex-shrink-0"
            style={{ background: '#f3f4f6' }}
          >
            <ArrowBackIosNewRounded sx={{ fontSize: 14, color: '#374151' }} />
          </button>
          <p style={{ fontSize: '16px', fontWeight: 700, color: '#111827' }}>Payment Methods</p>
        </div>

        {/* Tabs */}
        <div className="flex gap-2 mt-3">
          {(['cards', 'upi', 'wallet'] as Tab[]).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className="px-4 py-1.5 text-xs capitalize"
              style={{
                borderRadius: '20px',
                fontWeight: 600,
                background: activeTab === tab ? ACCENT : '#f3f4f6',
                color: activeTab === tab ? '#fff' : '#6b7280',
                border: 'none',
                outline: 'none',
                transition: 'all 0.2s',
              }}
            >
              {tab === 'upi' ? 'UPI' : tab.charAt(0).toUpperCase() + tab.slice(1)}
            </button>
          ))}
        </div>
      </div>

      <div className="px-4 py-5 space-y-3">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18 }}
          >

            {/* Cards tab */}
            {activeTab === 'cards' && (
              <div className="space-y-3">
                {cards.map((card) => (
                  <div
                    key={card.id}
                    className="relative overflow-hidden p-5"
                    style={{ borderRadius: '14px', background: card.color, minHeight: '120px' }}
                  >
                    {/* Pattern overlay */}
                    <div
                      className="absolute right-0 top-0 w-40 h-40 rounded-full opacity-10"
                      style={{ background: '#fff', transform: 'translate(30%, -30%)' }}
                    />
                    <div
                      className="absolute right-8 bottom-0 w-28 h-28 rounded-full opacity-10"
                      style={{ background: '#fff', transform: 'translateY(40%)' }}
                    />

                    <div className="relative z-10 flex items-start justify-between mb-6">
                      <div>
                        <p style={{ fontSize: '12px', color: 'rgba(255,255,255,0.6)', fontWeight: 600 }}>{card.type}</p>
                        {card.isDefault && (
                          <span
                            className="inline-flex items-center gap-1 mt-1 px-2 py-0.5"
                            style={{ background: 'rgba(255,255,255,0.2)', borderRadius: '20px', fontSize: '10px', color: '#fff', fontWeight: 600 }}
                          >
                            <CheckCircleRounded sx={{ fontSize: 10, color: '#fff' }} /> Default
                          </span>
                        )}
                      </div>
                      <CreditCardRounded sx={{ fontSize: 28, color: 'rgba(255,255,255,0.7)' }} />
                    </div>

                    <div className="relative z-10">
                      <p style={{ fontSize: '16px', fontWeight: 700, color: '#fff', letterSpacing: '2px' }}>
                        •••• •••• •••• {card.last4}
                      </p>
                      <div className="flex items-center justify-between mt-2">
                        <div>
                          <p style={{ fontSize: '10px', color: 'rgba(255,255,255,0.5)' }}>CARDHOLDER</p>
                          <p style={{ fontSize: '12px', color: '#fff', fontWeight: 600 }}>{card.name}</p>
                        </div>
                        <div>
                          <p style={{ fontSize: '10px', color: 'rgba(255,255,255,0.5)' }}>EXPIRES</p>
                          <p style={{ fontSize: '12px', color: '#fff', fontWeight: 600 }}>{card.expiry}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}

                {/* Card actions */}
                {cards.map((card) => (
                  <div
                    key={`actions-${card.id}`}
                    className="bg-white rounded-xl flex overflow-hidden"
                    style={{ border: '1px solid #f3f4f6' }}
                  >
                    {!card.isDefault && (
                      <button
                        onClick={() => setDefault(card.id)}
                        className="flex-1 py-3 text-xs flex items-center justify-center gap-1.5"
                        style={{ color: ACCENT, fontWeight: 600, borderRight: '1px solid #f3f4f6' }}
                      >
                        <CheckCircleRounded sx={{ fontSize: 14, color: ACCENT }} />
                        Set as Default
                      </button>
                    )}
                    <button
                      onClick={() => deleteCard(card.id)}
                      className="flex-1 py-3 text-xs flex items-center justify-center gap-1.5"
                      style={{ color: '#ef4444', fontWeight: 600 }}
                    >
                      <DeleteOutlineRounded sx={{ fontSize: 14, color: '#ef4444' }} />
                      Remove Card {card.last4}
                    </button>
                  </div>
                ))}

                {/* Add new card */}
                <button
                  onClick={() => setShowAddCard(true)}
                  className="w-full py-4 flex items-center justify-center gap-2"
                  style={{
                    borderRadius: '12px',
                    border: `2px dashed #d1d5db`,
                    background: 'transparent',
                    color: '#6b7280',
                    fontSize: '14px',
                    fontWeight: 600,
                  }}
                >
                  <AddRounded sx={{ fontSize: 18, color: '#6b7280' }} />
                  Add New Card
                </button>
              </div>
            )}

            {/* UPI tab */}
            {activeTab === 'upi' && (
              <div className="space-y-3">
                {UPI_IDS.map((upi) => (
                  <div
                    key={upi.id}
                    className="bg-white rounded-xl p-4 flex items-center gap-3"
                    style={{ border: '1px solid #f3f4f6' }}
                  >
                    <div
                      className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0"
                      style={{ background: '#f0fdf4' }}
                    >
                      <PhoneAndroidRounded sx={{ fontSize: 20, color: '#22c55e' }} />
                    </div>
                    <div className="flex-1">
                      <p style={{ fontSize: '14px', fontWeight: 600, color: '#111827' }}>{upi.handle}</p>
                      <p style={{ fontSize: '12px', color: '#6b7280' }}>{upi.app}</p>
                    </div>
                    {upi.isDefault && (
                      <span
                        className="px-2.5 py-1"
                        style={{ background: '#f0fdf4', borderRadius: '20px', fontSize: '11px', fontWeight: 700, color: '#16a34a' }}
                      >
                        Default
                      </span>
                    )}
                  </div>
                ))}
                <button
                  className="w-full py-4 flex items-center justify-center gap-2"
                  style={{
                    borderRadius: '12px',
                    border: `2px dashed #d1d5db`,
                    background: 'transparent',
                    color: '#6b7280',
                    fontSize: '14px',
                    fontWeight: 600,
                  }}
                >
                  <AddRounded sx={{ fontSize: 18, color: '#6b7280' }} />
                  Add UPI ID
                </button>
              </div>
            )}

            {/* Wallet tab */}
            {activeTab === 'wallet' && (
              <div>
                <div
                  className="bg-white rounded-xl p-5"
                  style={{ border: '1px solid #f3f4f6' }}
                >
                  <div className="flex items-center gap-3 mb-5">
                    <div
                      className="w-12 h-12 rounded-full flex items-center justify-center"
                      style={{ background: '#f5f3ff' }}
                    >
                      <AccountBalanceWalletRounded sx={{ fontSize: 24, color: ACCENT }} />
                    </div>
                    <div>
                      <p style={{ fontSize: '13px', color: '#6b7280' }}>IntelliCart Wallet</p>
                      <p style={{ fontSize: '26px', fontWeight: 800, color: '#111827', lineHeight: 1.1 }}>₹2,450</p>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <button
                      className="py-3 text-sm flex items-center justify-center gap-2"
                      style={{ borderRadius: '10px', background: ACCENT, color: '#fff', fontWeight: 700 }}
                    >
                      <AddRounded sx={{ fontSize: 16 }} /> Add Money
                    </button>
                    <button
                      className="py-3 text-sm"
                      style={{ borderRadius: '10px', background: '#f3f4f6', color: '#374151', fontWeight: 600 }}
                    >
                      View History
                    </button>
                  </div>
                </div>

                <div className="bg-white rounded-xl mt-3" style={{ border: '1px solid #f3f4f6' }}>
                  {[
                    { label: 'Added via UPI', amount: '+₹1,000', date: '10 Jun 2026', color: '#22c55e' },
                    { label: 'Refund · Order #4521', amount: '+₹450', date: '8 Jun 2026', color: '#22c55e' },
                    { label: 'Used at Checkout', amount: '-₹800', date: '5 Jun 2026', color: '#ef4444' },
                  ].map((tx, i) => (
                    <div
                      key={i}
                      className="flex items-center gap-3 px-4 py-3.5 border-b border-border last:border-0"
                    >
                      <div className="flex-1">
                        <p style={{ fontSize: '13px', fontWeight: 600, color: '#111827' }}>{tx.label}</p>
                        <p style={{ fontSize: '11px', color: '#9ca3af' }}>{tx.date}</p>
                      </div>
                      <p style={{ fontSize: '14px', fontWeight: 700, color: tx.color }}>{tx.amount}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

          </motion.div>
        </AnimatePresence>
      </div>

      {/* Add card sheet */}
      <AnimatePresence>
        {showAddCard && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-end"
            style={{ background: 'rgba(0,0,0,0.5)' }}
            onClick={() => setShowAddCard(false)}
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
              <p style={{ fontSize: '16px', fontWeight: 700, color: '#111827', marginBottom: '20px' }}>Add New Card</p>
              <div className="space-y-3">
                {[
                  { label: 'Card Number', placeholder: '1234 5678 9012 3456' },
                  { label: 'Cardholder Name', placeholder: 'Name on card' },
                ].map(({ label, placeholder }) => (
                  <div key={label}>
                    <p style={{ fontSize: '12px', fontWeight: 600, color: '#6b7280', marginBottom: '6px' }}>{label}</p>
                    <input
                      placeholder={placeholder}
                      className="w-full px-3 py-3 text-sm outline-none bg-white"
                      style={{ borderRadius: '8px', border: '1.5px solid #e5e7eb' }}
                    />
                  </div>
                ))}
                <div className="grid grid-cols-2 gap-3">
                  {[
                    { label: 'Expiry Date', placeholder: 'MM/YY' },
                    { label: 'CVV', placeholder: '•••' },
                  ].map(({ label, placeholder }) => (
                    <div key={label}>
                      <p style={{ fontSize: '12px', fontWeight: 600, color: '#6b7280', marginBottom: '6px' }}>{label}</p>
                      <input
                        placeholder={placeholder}
                        className="w-full px-3 py-3 text-sm outline-none bg-white"
                        style={{ borderRadius: '8px', border: '1.5px solid #e5e7eb' }}
                      />
                    </div>
                  ))}
                </div>
              </div>
              <button
                onClick={() => setShowAddCard(false)}
                className="w-full mt-5 py-4 text-white flex items-center justify-center gap-2"
                style={{ borderRadius: '12px', background: `linear-gradient(135deg, ${ACCENT}, #8b5cf6)`, fontWeight: 700, fontSize: '15px' }}
              >
                Save Card
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
