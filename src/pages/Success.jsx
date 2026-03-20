import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { CheckCircle2, Clock, Hash } from 'lucide-react';
import { useAppStore } from '../store/useAppStore';

function Confetti() {
  const colors = ['#EAB308', '#EA580C', '#16A34A', '#3B82F6', '#EC4899', '#8B5CF6'];
  const pieces = Array.from({ length: 40 }, (_, i) => ({
    id: i,
    color: colors[i % colors.length],
    x: Math.random() * 100,
    delay: Math.random() * 1.5,
    size: Math.random() * 8 + 6,
    rotate: Math.random() * 360,
  }));

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {pieces.map(p => (
        <motion.div
          key={p.id}
          className="absolute rounded-sm"
          style={{ left: `${p.x}%`, top: -20, width: p.size, height: p.size, background: p.color, rotate: p.rotate }}
          animate={{ y: ['0vh', '110vh'], rotate: [p.rotate, p.rotate + 360], opacity: [1, 1, 0] }}
          transition={{ duration: 2.5 + Math.random(), delay: p.delay, ease: 'easeIn' }}
        />
      ))}
    </div>
  );
}

export default function Success() {
  const { t } = useTranslation();
  const { orderResult, setActiveTab, setOrderResult } = useAppStore();

  const handleBack = () => {
    setOrderResult(null);
    setActiveTab('menu');
  };

  return (
    <div className="relative min-h-screen flex flex-col items-center justify-center px-6 text-center overflow-hidden"
      style={{ background: '#F8F9FA' }}>
      <Confetti />

      <motion.div
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: 'spring', damping: 15, delay: 0.2 }}
        className="w-24 h-24 rounded-3xl flex items-center justify-center mb-6 shadow-xl"
        style={{ background: 'linear-gradient(135deg, #EAB308, #EA580C)' }}>
        <CheckCircle2 size={48} className="text-white" strokeWidth={2} />
      </motion.div>

      <motion.h1
        initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.4 }}
        className="text-2xl font-extrabold text-gray-900 mb-2">
        {t('success.title')}
      </motion.h1>

      <motion.p
        initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.5 }}
        className="text-gray-400 text-sm mb-8">
        {t('success.thankYou')}
      </motion.p>

      {orderResult && (
        <motion.div
          initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.6 }}
          className="w-full max-w-xs rounded-2xl p-5 mb-8 space-y-4"
          style={{ background: '#fff', boxShadow: '0 4px 24px rgba(0,0,0,0.08)' }}>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-gray-500 text-sm">
              <Hash size={15} />
              <span>{t('success.orderNumber')}</span>
            </div>
            <span className="font-bold text-lg" style={{ color: '#EA580C' }}>
              #{orderResult.orderNumber}
            </span>
          </div>
          <div className="h-px bg-gray-100" />
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-gray-500 text-sm">
              <Clock size={15} />
              <span>{t('success.estimatedTime')}</span>
            </div>
            <span className="font-bold text-lg" style={{ color: '#16A34A' }}>
              {orderResult.estimatedTime} {t('success.minutes')}
            </span>
          </div>
        </motion.div>
      )}

      <motion.button
        initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.7 }}
        whileTap={{ scale: 0.96 }}
        onClick={handleBack}
        className="px-8 py-3.5 rounded-2xl font-bold text-white shadow-lg"
        style={{ background: 'linear-gradient(135deg, #EAB308, #EA580C)' }}>
        ← {t('success.backToMenu')}
      </motion.button>
    </div>
  );
}
