import { useEffect } from 'react';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';

export default function Splash({ onDone }) {
  const { t } = useTranslation();

  useEffect(() => {
    const timer = setTimeout(onDone, 2000);
    return () => clearTimeout(timer);
  }, [onDone]);

  return (
    <div className="fixed inset-0 flex flex-col items-center justify-center z-50"
      style={{ background: 'linear-gradient(160deg, #1a1a1a 0%, #2d2d2d 100%)' }}>

      {/* Decorative circles */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          animate={{ scale: [1, 1.15, 1], opacity: [0.15, 0.25, 0.15] }}
          transition={{ duration: 3, repeat: Infinity }}
          className="absolute -top-20 -right-20 w-64 h-64 rounded-full"
          style={{ background: 'radial-gradient(circle, #EAB308, transparent)' }} />
        <motion.div
          animate={{ scale: [1, 1.1, 1], opacity: [0.1, 0.2, 0.1] }}
          transition={{ duration: 4, repeat: Infinity, delay: 0.5 }}
          className="absolute -bottom-20 -left-20 w-64 h-64 rounded-full"
          style={{ background: 'radial-gradient(circle, #EA580C, transparent)' }} />
      </div>

      <motion.div
        initial={{ scale: 0.6, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: 'spring', damping: 15 }}
        className="relative flex flex-col items-center gap-4">

        <div className="w-24 h-24 rounded-3xl flex items-center justify-center text-5xl shadow-2xl"
          style={{ background: 'linear-gradient(135deg, #EAB308, #EA580C)' }}>
          🌿
        </div>

        <div className="text-center">
          <h1 className="text-4xl font-extrabold text-white tracking-wide">Rayhon</h1>
          <p className="text-yellow-400 text-sm font-medium mt-1 tracking-widest uppercase">Milliy Taomlar</p>
        </div>

        <motion.div
          animate={{ opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="mt-6 flex items-center gap-2 text-gray-400 text-sm">
          <div className="flex gap-1">
            {[0,1,2].map(i => (
              <motion.div key={i} className="w-1.5 h-1.5 rounded-full bg-yellow-400"
                animate={{ opacity: [0.3, 1, 0.3] }}
                transition={{ duration: 1, repeat: Infinity, delay: i * 0.3 }} />
            ))}
          </div>
          <span>{t('splash.loading')}</span>
        </motion.div>
      </motion.div>
    </div>
  );
}
