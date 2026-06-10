import { motion, AnimatePresence } from 'motion/react';
import { useCart } from '../context/CartContext';

export function FlyingCartOverlay() {
  const { flyingItems } = useCart();

  const destX = typeof window !== 'undefined' ? window.innerWidth * (3.5 / 5) : 280;
  const destY = typeof window !== 'undefined' ? window.innerHeight - 32 : 700;

  return (
    <div
      className="fixed inset-0 pointer-events-none"
      style={{ zIndex: 9999 }}
      aria-hidden
    >
      <AnimatePresence>
        {flyingItems.map((item) => (
          <motion.div
            key={item.id}
            className="absolute overflow-hidden border-2 border-white"
            style={{
              width: 48,
              height: 48,
              borderRadius: '50%',
              left: item.fromX - 24,
              top: item.fromY - 24,
              boxShadow: '0 4px 16px rgba(0,0,0,0.25)',
            }}
            initial={{ scale: 1, opacity: 1 }}
            animate={{
              x: [0, (destX - item.fromX) * 0.45, destX - item.fromX],
              y: [0, Math.min(item.fromY - 100, -60), destY - item.fromY],
              scale: [1, 0.85, 0.25],
              opacity: [1, 1, 0],
            }}
            transition={{ duration: 0.78, ease: [0.36, 0.07, 0.19, 0.97] }}
          >
            <img src={item.imageUrl} alt="" className="w-full h-full object-cover" />
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
