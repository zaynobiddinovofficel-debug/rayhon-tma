import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { UtensilsCrossed, ShoppingCart, MessageSquareHeart } from 'lucide-react';
import { useCartStore } from '../../store/useCartStore';
import { useAppStore } from '../../store/useAppStore';

const TABS = [
  { id: 'menu', icon: UtensilsCrossed },
  { id: 'cart', icon: ShoppingCart },
  { id: 'feedback', icon: MessageSquareHeart },
];

export default function TabBar() {
  const { t } = useTranslation();
  const { activeTab, setActiveTab } = useAppStore();
  const totalItems = useCartStore((s) => s.getTotalItems());

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-40 max-w-md mx-auto"
      style={{ background: 'rgba(255,255,255,0.95)', backdropFilter: 'blur(16px)', borderTop: '1px solid #F3F4F6' }}>
      <div className="flex">
        {TABS.map(({ id, icon: Icon }) => {
          const isActive = activeTab === id;
          return (
            <button
              key={id}
              onClick={() => setActiveTab(id)}
              className="flex-1 flex flex-col items-center gap-0.5 py-3 relative transition-colors">

              {/* Cart badge */}
              {id === 'cart' && totalItems > 0 && (
                <motion.span
                  key={totalItems}
                  initial={{ scale: 0.6 }}
                  animate={{ scale: 1 }}
                  className="absolute top-2 right-1/2 translate-x-3 -translate-y-1 w-4.5 h-4.5 text-white rounded-full flex items-center justify-center text-xs font-bold"
                  style={{ background: '#EA580C', width: '18px', height: '18px', fontSize: '10px' }}>
                  {totalItems > 9 ? '9+' : totalItems}
                </motion.span>
              )}

              <motion.div
                animate={{ scale: isActive ? 1.1 : 1 }}
                transition={{ type: 'spring', stiffness: 400, damping: 20 }}>
                <Icon
                  size={22}
                  strokeWidth={isActive ? 2.5 : 1.8}
                  style={{ color: isActive ? '#EAB308' : '#9CA3AF' }}
                />
              </motion.div>

              <span className="text-xs font-medium"
                style={{ color: isActive ? '#EAB308' : '#9CA3AF' }}>
                {t(`tabs.${id}`)}
              </span>

              {isActive && (
                <motion.div
                  layoutId="tab-indicator"
                  className="absolute bottom-0 left-1/2 -translate-x-1/2 h-0.5 w-8 rounded-full"
                  style={{ background: '#EAB308' }}
                />
              )}
            </button>
          );
        })}
      </div>
      {/* iOS safe area */}
      <div style={{ height: 'env(safe-area-inset-bottom, 0px)' }} />
    </nav>
  );
}
