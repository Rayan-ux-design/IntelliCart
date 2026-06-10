import { useState } from 'react';
import { useNavigate } from 'react-router';
import ArrowBackIosNewRounded from '@mui/icons-material/ArrowBackIosNewRounded';
import LocationOnRounded from '@mui/icons-material/LocationOnRounded';
import AddRounded from '@mui/icons-material/AddRounded';
import HomeRounded from '@mui/icons-material/HomeRounded';
import WorkRounded from '@mui/icons-material/WorkRounded';
import EditRounded from '@mui/icons-material/EditRounded';
import DeleteOutlineRounded from '@mui/icons-material/DeleteOutlineRounded';
import CheckCircleRounded from '@mui/icons-material/CheckCircleRounded';
import CloseRounded from '@mui/icons-material/CloseRounded';
import CheckRounded from '@mui/icons-material/CheckRounded';
import { motion, AnimatePresence } from 'motion/react';

const ACCENT = '#6c47ff';

type Address = {
  id: string;
  label: 'Home' | 'Work' | 'Other';
  name: string;
  line1: string;
  line2: string;
  city: string;
  pincode: string;
  phone: string;
  isDefault: boolean;
};

const INITIAL_ADDRESSES: Address[] = [
  {
    id: '1',
    label: 'Home',
    name: 'Priya Sharma',
    line1: 'Flat 4B, Sunrise Apartments',
    line2: 'MG Road, Koramangala',
    city: 'Bengaluru, Karnataka',
    pincode: '560034',
    phone: '+91 98765 43210',
    isDefault: true,
  },
  {
    id: '2',
    label: 'Work',
    name: 'Priya Sharma',
    line1: '14th Floor, Prestige Tower',
    line2: 'Outer Ring Road, Bellandur',
    city: 'Bengaluru, Karnataka',
    pincode: '560103',
    phone: '+91 98765 43210',
    isDefault: false,
  },
];

const LABEL_ICONS = {
  Home: HomeRounded,
  Work: WorkRounded,
  Other: LocationOnRounded,
};

const LABEL_COLORS = {
  Home: { color: '#3b82f6', bg: '#eff6ff' },
  Work: { color: '#f59e0b', bg: '#fffbeb' },
  Other: { color: '#6b7280', bg: '#f3f4f6' },
};

export function AddressesScreen() {
  const navigate = useNavigate();
  const [addresses, setAddresses] = useState<Address[]>(INITIAL_ADDRESSES);
  const [showAdd, setShowAdd] = useState(false);
  const [selectedLabel, setSelectedLabel] = useState<'Home' | 'Work' | 'Other'>('Home');

  const setDefault = (id: string) =>
    setAddresses((prev) => prev.map((a) => ({ ...a, isDefault: a.id === id })));
  const deleteAddress = (id: string) =>
    setAddresses((prev) => prev.filter((a) => a.id !== id));

  return (
    <div className="min-h-screen" style={{ background: '#f8f9fc' }}>
      {/* Header */}
      <div className="bg-white border-b border-border px-4 pt-12 pb-4 sticky top-0 z-10">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button
              onClick={() => navigate(-1)}
              className="w-8 h-8 flex items-center justify-center rounded-full flex-shrink-0"
              style={{ background: '#f3f4f6' }}
            >
              <ArrowBackIosNewRounded sx={{ fontSize: 14, color: '#374151' }} />
            </button>
            <p style={{ fontSize: '16px', fontWeight: 700, color: '#111827' }}>Saved Addresses</p>
          </div>
          <button
            onClick={() => setShowAdd(true)}
            className="flex items-center gap-1.5 px-3 py-2"
            style={{ borderRadius: '8px', background: '#f5f3ff', border: 'none', outline: 'none' }}
          >
            <AddRounded sx={{ fontSize: 16, color: ACCENT }} />
            <span style={{ fontSize: '13px', fontWeight: 600, color: ACCENT }}>Add</span>
          </button>
        </div>
      </div>

      <div className="px-4 py-5 space-y-3">
        {addresses.map((addr, i) => {
          const LabelIcon = LABEL_ICONS[addr.label];
          const labelStyle = LABEL_COLORS[addr.label];
          return (
            <motion.div
              key={addr.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.07 }}
              className="bg-white rounded-xl overflow-hidden"
              style={{ border: addr.isDefault ? `1.5px solid ${ACCENT}` : '1px solid #f3f4f6' }}
            >
              <div className="p-4">
                <div className="flex items-start gap-3">
                  <div
                    className="w-9 h-9 rounded-full flex items-center justify-center flex-shrink-0"
                    style={{ background: labelStyle.bg }}
                  >
                    <LabelIcon sx={{ fontSize: 18, color: labelStyle.color }} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <p style={{ fontSize: '14px', fontWeight: 700, color: '#111827' }}>{addr.label}</p>
                      {addr.isDefault && (
                        <span
                          className="flex items-center gap-0.5 px-2 py-0.5"
                          style={{ background: '#f0ebff', borderRadius: '20px', fontSize: '10px', fontWeight: 700, color: ACCENT }}
                        >
                          <CheckCircleRounded sx={{ fontSize: 10, color: ACCENT }} /> Default
                        </span>
                      )}
                    </div>
                    <p style={{ fontSize: '13px', fontWeight: 600, color: '#374151' }}>{addr.name}</p>
                    <p style={{ fontSize: '12px', color: '#6b7280', lineHeight: 1.6, marginTop: '2px' }}>
                      {addr.line1}, {addr.line2}<br />
                      {addr.city} — {addr.pincode}
                    </p>
                    <p style={{ fontSize: '12px', color: '#9ca3af', marginTop: '4px' }}>{addr.phone}</p>
                  </div>
                </div>
              </div>

              {/* Actions */}
              <div className="flex border-t border-border">
                <button
                  className="flex-1 py-3 text-xs flex items-center justify-center gap-1.5"
                  style={{ color: '#374151', fontWeight: 600, borderRight: '1px solid #f3f4f6' }}
                >
                  <EditRounded sx={{ fontSize: 13, color: '#9ca3af' }} /> Edit
                </button>
                {!addr.isDefault && (
                  <button
                    onClick={() => setDefault(addr.id)}
                    className="flex-1 py-3 text-xs flex items-center justify-center gap-1.5"
                    style={{ color: ACCENT, fontWeight: 600, borderRight: '1px solid #f3f4f6' }}
                  >
                    <CheckCircleRounded sx={{ fontSize: 13, color: ACCENT }} /> Set Default
                  </button>
                )}
                <button
                  onClick={() => deleteAddress(addr.id)}
                  className="flex-1 py-3 text-xs flex items-center justify-center gap-1.5"
                  style={{ color: '#ef4444', fontWeight: 600 }}
                >
                  <DeleteOutlineRounded sx={{ fontSize: 13, color: '#ef4444' }} /> Delete
                </button>
              </div>
            </motion.div>
          );
        })}

        {addresses.length === 0 && (
          <div className="text-center py-16">
            <LocationOnRounded sx={{ fontSize: 48, color: '#d1d5db' }} />
            <p style={{ fontSize: '16px', fontWeight: 700, color: '#374151', marginTop: '12px' }}>No addresses saved</p>
            <p style={{ fontSize: '13px', color: '#9ca3af', marginTop: '4px' }}>Add your home or work address</p>
            <button
              onClick={() => setShowAdd(true)}
              className="mt-5 px-6 py-3 flex items-center gap-2 mx-auto"
              style={{ borderRadius: '10px', background: ACCENT, color: '#fff', fontWeight: 700, fontSize: '14px' }}
            >
              <AddRounded sx={{ fontSize: 18 }} /> Add Address
            </button>
          </div>
        )}
      </div>

      {/* Add address sheet */}
      <AnimatePresence>
        {showAdd && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-end"
            style={{ background: 'rgba(0,0,0,0.5)' }}
            onClick={() => setShowAdd(false)}
          >
            <motion.div
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{ type: 'spring', damping: 28, stiffness: 300 }}
              className="w-full bg-white"
              style={{ borderRadius: '16px 16px 0 0', padding: '24px 16px 40px', maxHeight: '90vh', overflowY: 'auto' }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between mb-5">
                <p style={{ fontSize: '16px', fontWeight: 700, color: '#111827' }}>Add New Address</p>
                <button onClick={() => setShowAdd(false)}>
                  <CloseRounded sx={{ fontSize: 20, color: '#9ca3af' }} />
                </button>
              </div>

              {/* Label selector */}
              <div className="flex gap-2 mb-4">
                {(['Home', 'Work', 'Other'] as const).map((lbl) => {
                  const LI = LABEL_ICONS[lbl];
                  const ls = LABEL_COLORS[lbl];
                  return (
                    <button
                      key={lbl}
                      onClick={() => setSelectedLabel(lbl)}
                      className="flex items-center gap-1.5 px-3 py-2"
                      style={{
                        borderRadius: '20px',
                        background: selectedLabel === lbl ? ls.bg : '#f3f4f6',
                        border: selectedLabel === lbl ? `1.5px solid ${ls.color}` : '1.5px solid transparent',
                        fontWeight: 600,
                        fontSize: '12px',
                        color: selectedLabel === lbl ? ls.color : '#6b7280',
                        outline: 'none',
                        transition: 'all 0.2s',
                      }}
                    >
                      <LI sx={{ fontSize: 14, color: selectedLabel === lbl ? ls.color : '#9ca3af' }} />
                      {lbl}
                    </button>
                  );
                })}
              </div>

              <div className="space-y-3">
                {[
                  { label: 'Full Name', placeholder: 'Recipient name' },
                  { label: 'Phone Number', placeholder: '+91 XXXXX XXXXX' },
                  { label: 'Flat / House No., Building', placeholder: 'Flat 4B, Sunrise Apartments' },
                  { label: 'Area, Street, Locality', placeholder: 'MG Road, Koramangala' },
                  { label: 'City', placeholder: 'Bengaluru' },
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
                    { label: 'State', placeholder: 'Karnataka' },
                    { label: 'Pincode', placeholder: '560034' },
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
                onClick={() => setShowAdd(false)}
                className="w-full mt-5 py-4 text-white flex items-center justify-center gap-2"
                style={{ borderRadius: '12px', background: `linear-gradient(135deg, ${ACCENT}, #8b5cf6)`, fontWeight: 700, fontSize: '15px' }}
              >
                <CheckRounded sx={{ fontSize: 18 }} /> Save Address
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
