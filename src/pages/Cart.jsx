import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { ShoppingBag } from 'lucide-react';
import CartItem from '../components/cart/CartItem';
import { useCartStore } from '../store/useCartStore';
import { useAppStore } from '../store/useAppStore';
import { submitOrder } from '../api/menuService';

export default function Cart() {
  const { t } = useTranslation();
  const { items, getTotalPrice, clearCart } = useCartStore();
  const { setActiveTab, setOrderResult } = useAppStore();
  const [loading, setLoading] = useState(false);
  const total = getTotalPrice();

  const handleOrder = async () => {
    setLoading(true);
    const result = await submitOrder(items);
    clearCart();
    setOrderResult(result);
    setActiveTab('success');
    setLoading(false);
  };

  if (items.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[70vh] px-6 text-center">
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: 'spring', damping: 20 }}
          className="w-24 h-24 rounded-3xl flex items-center justify-center text-4xl mb-5"
          style={{ background: 'linear-gradient(135deg, #FEF3C7, #FED7AA)' }}>
          🛒
        </motion.div>
        <h2 className="text-xl font-bold text-gray-800 mb-2">{t('cart.empty')}</h2>
        <p className="text-sm text-gray-400 mb-6">{t('cart.emptyDesc')}</p>
        <motion.button
          whileTap={{ scale: 0.95 }}
          onClick={() => setActiveTab('menu')}
          className="px-6 py-3 rounded-2xl font-semibold text-white"
          style={{ background: 'linear-gradient(135deg, #EAB308, #EA580C)' }}>
          {t('tabs.menu')} →
        </motion.button>
      </div>
    );
  }

  return (
    <div className="px-4 py-4 space-y-3">
      <h1 className="text-xl font-bold text-gray-900 mb-4">{t('cart.title')}</h1>

      <AnimatePresence mode="popLayout">
        {items.map((item) => (
          <CartItem key={item.id} item={item} />
        ))}
      </AnimatePresence>

      {/* Summary */}
      <motion.div
        layout
        className="rounded-2xl p-4 mt-4 space-y-3"
        style={{ background: '#fff', boxShadow: '0 2px 16px rgba(0,0,0,0.06)', border: '1px solid #F3F4F6' }}>

        <div className="flex justify-between text-sm text-gray-500">
          <span>{t('cart.subtotal')}</span>
          <span className="font-semibold text-gray-800">{total.toLocaleString('uz-UZ')} so'm</span>
        </div>
        <div className="flex justify-between text-sm text-gray-500">
          <span>{t('cart.delivery')}</span>
          <span className="font-semibold" style={{ color: '#16A34A' }}>{t('cart.free')}</span>
        </div>
        <div className="h-px bg-gray-100" />
        <div className="flex justify-between font-bold text-base">
          <span className="text-gray-800">{t('cart.total')}</span>
          <span style={{ color: '#EA580C' }}>{total.toLocaleString('uz-UZ')} so'm</span>
        </div>
      </motion.div>

      {/* Order button */}
      <motion.button
        whileTap={{ scale: 0.97 }}
        onClick={handleOrder}
        disabled={loading}
        className="w-full py-4 rounded-2xl font-bold text-white text-base flex items-center justify-center gap-2 mt-2 shadow-lg disabled:opacity-70"
        style={{
          background: loading ? '#9CA3AF' : 'linear-gradient(135deg, #EAB308, #EA580C)',
          boxShadow: loading ? 'none' : '0 8px 24px rgba(234,179,8,0.35)',
        }}>
        {loading ? (
          <motion.div animate={{ rotate: 360 }} transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}>
            ⟳
          </motion.div>
        ) : (
          <>
            <ShoppingBag size={18} />
            {t('cart.order')} · {total.toLocaleString('uz-UZ')} so'm
          </>
        )}
      </motion.button>
    </div>
  );
}
