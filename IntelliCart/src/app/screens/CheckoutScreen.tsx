import { useState } from 'react';
import { useNavigate } from 'react-router';
import ArrowBackIosNewRounded from '@mui/icons-material/ArrowBackIosNewRounded';
import VerifiedUserRounded from '@mui/icons-material/VerifiedUserRounded';
import AutoAwesomeRounded from '@mui/icons-material/AutoAwesomeRounded';
import LocalShippingRounded from '@mui/icons-material/LocalShippingRounded';
import KeyboardArrowDownRounded from '@mui/icons-material/KeyboardArrowDownRounded';
import { motion } from 'motion/react';

const ACCENT = '#6c47ff';

type PaymentMethod = 'card' | 'upi' | 'cod';

export function CheckoutScreen() {
  const navigate = useNavigate();
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('card');
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [name, setName] = useState('');
  const [address, setAddress] = useState('');
  const [pincode, setPincode] = useState('');

  const handlePlaceOrder = () => {
    setOrderPlaced(true);
  };

  if (orderPlaced) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="min-h-screen bg-white flex flex-col items-center justify-center px-8 text-center"
      >
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: 'spring', stiffness: 200, damping: 15 }}
          className="w-20 h-20 rounded-full flex items-center justify-center mb-6"
          style={{ background: '#F0FDF4', border: '3px solid #22C55E' }}
        >
          <VerifiedUserRounded sx={{ fontSize: 40, color: '#22C55E' }} />
        </motion.div>
        <p style={{ fontSize: '22px', fontWeight: 800, color: '#111827' }} className="mb-2">
          Order Placed!
        </p>
        <p className="text-sm text-text-secondary mb-1">
          Estimated delivery by <span style={{ fontWeight: 700 }}>Thu, Jun 12</span>
        </p>
        <div
          className="flex items-center gap-2 mt-3 px-4 py-2 mb-8"
          style={{ background: '#f8f5ff', borderRadius: '6px' }}
        >
          <AutoAwesomeRounded sx={{ fontSize: 14, color: ACCENT }} />
          <p className="text-xs" style={{ color: ACCENT, fontWeight: 600 }}>
            AI predicts 96% satisfaction · Low return risk
          </p>
        </div>
        <button
          onClick={() => navigate('/home')}
          className="px-8 py-3.5 text-white text-sm"
          style={{ background: ACCENT, borderRadius: '8px', fontWeight: 700 }}
        >
          CONTINUE SHOPPING
        </button>
      </motion.div>
    );
  }

  return (
    <div className="min-h-screen bg-background pb-6">
      <div className="bg-white border-b border-border px-4 py-3 flex items-center gap-3 sticky top-0 z-20">
        <button onClick={() => navigate(-1)} className="text-foreground">
          <ArrowBackIosNewRounded sx={{ fontSize: 18 }} />
        </button>
        <p style={{ fontSize: '16px', fontWeight: 700 }}>Checkout</p>
      </div>

      {/* AI Confidence */}
      <div
        className="mx-4 mt-3 px-4 py-3 flex items-center justify-between"
        style={{ background: '#F0FDF4', borderRadius: '8px', border: '1px solid #BBF7D0' }}
      >
        <div className="flex items-center gap-2">
          <VerifiedUserRounded sx={{ fontSize: 20, color: '#22C55E' }} />
          <div>
            <p className="text-xs" style={{ fontWeight: 700, color: '#22C55E' }}>
              Great Purchase · 94% Confidence
            </p>
            <p className="text-xs text-text-secondary mt-0.5">
              Low return risk · High satisfaction predicted
            </p>
          </div>
        </div>
        <div
          className="flex-shrink-0 w-10 h-10 rounded-full flex flex-col items-center justify-center"
          style={{ background: '#22C55E' }}
        >
          <span style={{ fontSize: '12px', fontWeight: 800, color: '#fff', lineHeight: 1 }}>94</span>
          <span style={{ fontSize: '8px', color: '#fff', fontWeight: 600 }}>%</span>
        </div>
      </div>

      {/* Delivery Address */}
      <div className="bg-white mt-3 px-4 py-4">
        <div className="flex items-center justify-between mb-3">
          <p className="text-sm" style={{ fontWeight: 700 }}>Delivery Address</p>
          <button className="text-xs" style={{ color: ACCENT, fontWeight: 600 }}>
            + Add New
          </button>
        </div>

        <div
          className="flex items-start gap-3 p-3 mb-3"
          style={{ border: `2px solid ${ACCENT}`, borderRadius: '8px', background: '#f8f5ff' }}
        >
          <div
            className="w-5 h-5 rounded-full border-2 flex items-center justify-center flex-shrink-0 mt-0.5"
            style={{ borderColor: ACCENT }}
          >
            <div className="w-2 h-2 rounded-full" style={{ background: ACCENT }} />
          </div>
          <div>
            <p className="text-sm" style={{ fontWeight: 700 }}>Home</p>
            <p className="text-xs text-text-secondary mt-0.5">
              42, MG Road, Bandra West, Mumbai — 400050
            </p>
            <p className="text-xs text-text-secondary">+91 98765 43210</p>
          </div>
        </div>

        <div className="space-y-3">
          {[
            { label: 'FULL NAME', value: name, setter: setName, placeholder: 'John Doe' },
            { label: 'STREET ADDRESS', value: address, setter: setAddress, placeholder: 'Building, street, area' },
          ].map(({ label, value, setter, placeholder }) => (
            <div key={label}>
              <label className="text-xs text-text-secondary" style={{ fontWeight: 600 }}>{label}</label>
              <input
                value={value}
                onChange={(e) => setter(e.target.value)}
                placeholder={placeholder}
                className="w-full mt-1 px-3 py-2.5 border border-border text-sm outline-none"
                style={{ borderRadius: '6px' }}
              />
            </div>
          ))}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-xs text-text-secondary" style={{ fontWeight: 600 }}>CITY</label>
              <input
                placeholder="Mumbai"
                className="w-full mt-1 px-3 py-2.5 border border-border text-sm outline-none"
                style={{ borderRadius: '6px' }}
              />
            </div>
            <div>
              <label className="text-xs text-text-secondary" style={{ fontWeight: 600 }}>PINCODE</label>
              <input
                value={pincode}
                onChange={(e) => setPincode(e.target.value)}
                placeholder="400001"
                className="w-full mt-1 px-3 py-2.5 border border-border text-sm outline-none"
                style={{ borderRadius: '6px' }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Delivery info */}
      <div className="bg-white mt-2 px-4 py-3 flex items-center gap-3">
        <LocalShippingRounded sx={{ fontSize: 20, color: '#9CA3AF' }} />
        <div>
          <p className="text-sm" style={{ fontWeight: 600 }}>
            FREE delivery by <span style={{ fontWeight: 700 }}>Thu, Jun 12</span>
          </p>
          <p className="text-xs text-text-secondary">Express delivery also available at checkout</p>
        </div>
      </div>

      {/* Payment */}
      <div className="bg-white mt-2 px-4 py-4">
        <p className="text-sm mb-3" style={{ fontWeight: 700 }}>Payment Method</p>
        <div className="space-y-2">
          {(
            [
              { id: 'card', label: 'Credit / Debit Card', sub: '10% off with HDFC Card' },
              { id: 'upi', label: 'UPI', sub: 'Google Pay, PhonePe, Paytm' },
              { id: 'cod', label: 'Cash on Delivery', sub: '₹40 extra charge' },
            ] as { id: PaymentMethod; label: string; sub: string }[]
          ).map((method) => (
            <button
              key={method.id}
              onClick={() => setPaymentMethod(method.id)}
              className="w-full flex items-center gap-3 p-3 border text-left transition-all"
              style={{
                border: paymentMethod === method.id ? `2px solid ${ACCENT}` : '2px solid #E5E7EB',
                borderRadius: '8px',
                background: paymentMethod === method.id ? '#f8f5ff' : '#FFFFFF',
              }}
            >
              <div
                className="w-5 h-5 rounded-full border-2 flex items-center justify-center flex-shrink-0"
                style={{ borderColor: paymentMethod === method.id ? ACCENT : '#E5E7EB' }}
              >
                {paymentMethod === method.id && (
                  <div className="w-2.5 h-2.5 rounded-full" style={{ background: ACCENT }} />
                )}
              </div>
              <div>
                <p className="text-sm" style={{ fontWeight: 600 }}>{method.label}</p>
                <p className="text-xs text-text-secondary">{method.sub}</p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Order summary */}
      <div className="bg-white mt-2 px-4 py-4">
        <button className="w-full flex items-center justify-between">
          <p className="text-sm" style={{ fontWeight: 700 }}>Order Summary</p>
          <KeyboardArrowDownRounded sx={{ fontSize: 20, color: '#9CA3AF' }} />
        </button>
        <div className="mt-3 space-y-2.5">
          <div className="flex justify-between text-sm">
            <span className="text-text-secondary">Subtotal (2 items)</span>
            <span>₹7,498</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-text-secondary">Discount</span>
            <span style={{ color: '#22C55E', fontWeight: 500 }}>−₹3,499</span>
          </div>
          <div className="flex justify-between text-sm">
            <div className="flex items-center gap-1 text-text-secondary">
              AI Savings <AutoAwesomeRounded sx={{ fontSize: 12, color: ACCENT }} />
            </div>
            <span style={{ color: '#22C55E', fontWeight: 500 }}>−₹1,200</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-text-secondary">Delivery</span>
            <span style={{ color: '#22C55E', fontWeight: 500 }}>FREE</span>
          </div>
          <div className="border-t border-border pt-3 flex justify-between">
            <span style={{ fontWeight: 700 }}>Total</span>
            <span style={{ fontWeight: 800, fontSize: '18px', color: '#111827' }}>₹2,799</span>
          </div>
        </div>

        <button
          onClick={handlePlaceOrder}
          className="w-full mt-4 py-4 text-white text-sm"
          style={{ background: ACCENT, borderRadius: '8px', fontWeight: 700, letterSpacing: '0.5px' }}
        >
          PLACE ORDER · ₹2,799
        </button>

        <p className="text-xs text-text-secondary text-center mt-3">
          By placing this order you agree to our Terms & Conditions
        </p>
      </div>
    </div>
  );
}
