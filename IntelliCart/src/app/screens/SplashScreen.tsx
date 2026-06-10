import { motion } from 'motion/react';
import ShoppingBagRounded from '@mui/icons-material/ShoppingBagRounded';
import AutoAwesomeRounded from '@mui/icons-material/AutoAwesomeRounded';
import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router';

export function SplashScreen() {
  const navigate = useNavigate();
  const [loadingText, setLoadingText] = useState('Building your IntelliSense...');

  useEffect(() => {
    const texts = [
      'Building your IntelliSense...',
      'Analyzing preferences...',
      'Preparing your AI copilot...'
    ];
    let index = 0;

    const interval = setInterval(() => {
      index = (index + 1) % texts.length;
      setLoadingText(texts[index]);
    }, 1500);

    const timeout = setTimeout(() => {
      navigate('/onboarding');
    }, 4500);

    return () => {
      clearInterval(interval);
      clearTimeout(timeout);
    };
  }, [navigate]);

  return (
    <div className="h-screen flex flex-col items-center justify-center bg-gradient-to-br from-primary/10 via-background to-primary/5 px-6">
      <motion.div
        initial={{ scale: 0.5, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.5 }}
        className="relative"
      >
        <div className="relative">
          <ShoppingBagRounded sx={{ fontSize: 96, color: '#6c47ff' }} />
          <motion.div
            animate={{
              scale: [1, 1.2, 1],
              rotate: [0, 10, -10, 0]
            }}
            transition={{ duration: 2, repeat: Infinity }}
            className="absolute -top-2 -right-2"
          >
            <AutoAwesomeRounded sx={{ fontSize: 40, color: '#6c47ff' }} />
          </motion.div>
        </div>
      </motion.div>

      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.3 }}
        className="text-center mt-12"
      >
        <h1 className="text-5xl mb-3" style={{ fontWeight: 'var(--font-weight-bold)' }}>
          IntelliCart
        </h1>
        <p className="text-text-secondary text-lg">Shop Smarter. Buy With Confidence.</p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6 }}
        className="mt-16"
      >
        <div className="flex flex-col items-center gap-3">
          <div className="flex gap-2">
            {[0, 1, 2].map((i) => (
              <motion.div
                key={i}
                animate={{
                  scale: [1, 1.5, 1],
                  opacity: [0.3, 1, 0.3]
                }}
                transition={{
                  duration: 1.5,
                  repeat: Infinity,
                  delay: i * 0.2
                }}
                className="w-2 h-2 rounded-full bg-primary"
              />
            ))}
          </div>
          <p className="text-sm text-text-secondary mt-2">{loadingText}</p>
        </div>
      </motion.div>
    </div>
  );
}
