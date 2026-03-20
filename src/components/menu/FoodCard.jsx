import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { ShoppingCart, Clock, Weight, X, Star, Plus, Minus, Check } from 'lucide-react';
import { useCartStore } from '../../store/useCartStore';
import { useAppStore } from '../../store/useAppStore';

function formatPrice(price) {
  return price.toLocaleString('uz-UZ') + " so'm";
}

function OutOfStockOverlay() {
  const { t } = useTranslation();
  return (
    <div className="absolute inset-0 rounded-2xl flex items-center justify-center z-10"
      style={{ background: 'rgba(15,15,15,0.55)', backdropFilter: 'blur(4px)' }}>
      <span className="text-white text-xs font-semibold px-3 py-1.5 rounded-full"
        style={{ background: 'rgba(255,255,255,0.15)', border: '1px solid rgba(255,255,255,0.3)' }}>
        {t('menu.outOfStock')}
      </span>
    </div>
  );
}

function QuickViewDrawer({ food, onClose }) {
  const { t } = useTranslation();
  const { language } = useAppStore();
  const { addItem, getItemQty, incrementItem, decrementItem } = useCartStore();
  const qty = getItemQty(food.id);

  return (
    <AnimatePresence>
      <motion.div className="fixed inset-0 z-50 flex items-end"
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
        {/* Backdrop */}
        <motion.div className="absolute inset-0 bg-black/50" onClick={onClose}
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} />

        {/* Drawer */}
        <motion.div className="relative w-full rounded-t-3xl overflow-hidden"
          style={{ background: '#fff', maxHeight: '85vh' }}
          initial={{ y: '100%' }} animate={{ y: 0 }} exit={{ y: '100%' }}
          transition={{ type: 'spring', damping: 28, stiffness: 300 }}>

          {/* Handle bar */}
          <div className="flex justify-center pt-3 pb-1">
            <div className="w-10 h-1 rounded-full bg-gray-200" />
          </div>

          {/* Close button */}
          <button onClick={onClose}
            className="absolute top-4 right-4 w-8 h-8 rounded-full flex items-center justify-center"
            style={{ background: '#F3F4F6' }}>
            <X size={16} className="text-gray-500" />
          </button>

          {/* Image */}
          <div className="relative h-52 mx-4 rounded-2xl overflow-hidden">
            <img src={food.image} alt={food.name[language]}
              className="w-full h-full object-cover" />
            {food.isPopular && (
              <div className="absolute top-3 left-3 flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold"
                style={{ background: '#EAB308', color: '#fff' }}>
                <Star size={11} fill="white" /> {t('menu.popular')}
              </div>
            )}
            {!food.isStock && <OutOfStockOverlay />}
          </div>

          {/* Content */}
          <div className="px-5 pt-4 pb-6">
            <h2 className="text-xl font-bold text-gray-900 mb-1">{food.name[language]}</h2>
            <p className="text-gray-500 text-sm leading-relaxed mb-4">{food.description[language]}</p>

            {/* Stats */}
            <div className="flex gap-3 mb-5">
              <div className="flex items-center gap-1.5 px-3 py-2 rounded-xl text-sm"
                style={{ background: '#F8F9FA' }}>
                <Weight size={14} className="text-gray-400" />
                <span className="font-medium text-gray-700">{food.weight}{t('menu.weight')}</span>
              </div>
              <div className="flex items-center gap-1.5 px-3 py-2 rounded-xl text-sm"
                style={{ background: '#F8F9FA' }}>
                <Clock size={14} className="text-gray-400" />
                <span className="font-medium text-gray-700">{food.prepTime} {t('menu.prepTime')}</span>
              </div>
            </div>

            {/* Price + Cart Controls */}
            <div className="flex items-center justify-between">
              <div>
                <div className="text-xs text-gray-400 mb-0.5">{t('menu.addToCart')}</div>
                <div className="text-2xl font-bold" style={{ color: '#EA580C' }}>
                  {formatPrice(food.price)}
                </div>
              </div>

              {food.isStock && (
                qty === 0 ? (
                  <motion.button
                    whileTap={{ scale: 0.92 }}
                    onClick={() => addItem(food)}
                    className="flex items-center gap-2 px-5 py-3 rounded-2xl font-semibold text-white shadow-lg"
                    style={{ background: 'linear-gradient(135deg, #EAB308, #EA580C)' }}>
                    <ShoppingCart size={18} />
                    {t('menu.addToCart')}
                  </motion.button>
                ) : (
                  <div className="flex items-center gap-3">
                    <motion.button whileTap={{ scale: 0.85 }}
                      onClick={() => decrementItem(food.id)}
                      className="w-10 h-10 rounded-2xl flex items-center justify-center font-bold text-white"
                      style={{ background: '#EA580C' }}>
                      <Minus size={16} />
                    </motion.button>
                    <span className="text-lg font-bold w-6 text-center">{qty}</span>
                    <motion.button whileTap={{ scale: 0.85 }}
                      onClick={() => incrementItem(food.id)}
                      className="w-10 h-10 rounded-2xl flex items-center justify-center font-bold text-white"
                      style={{ background: '#16A34A' }}>
                      <Plus size={16} />
                    </motion.button>
                  </div>
                )
              )}
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}

export default function FoodCard({ food }) {
  const { t } = useTranslation();
  const { language } = useAppStore();
  const { addItem, getItemQty, incrementItem, decrementItem } = useCartStore();
  const [showDrawer, setShowDrawer] = useState(false);
  const qty = getItemQty(food.id);

  return (
    <>
      <motion.div
        layout
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative rounded-2xl overflow-hidden bg-white"
        style={{ boxShadow: '0 2px 12px rgba(0,0,0,0.07)', border: '1px solid #F3F4F6' }}>

        {/* Image */}
        <div className="relative h-36 cursor-pointer" onClick={() => setShowDrawer(true)}>
          <img src={food.image} alt={food.name[language]}
            className="w-full h-full object-cover transition-transform duration-300 hover:scale-105" />

          {/* Popular badge */}
          {food.isPopular && (
            <div className="absolute top-2 left-2 flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-bold"
              style={{ background: '#EAB308', color: '#fff' }}>
              <Star size={9} fill="white" /> {t('menu.popular')}
            </div>
          )}

          {/* Out of stock overlay */}
          {!food.isStock && <OutOfStockOverlay />}

          {/* Cart qty badge */}
          {qty > 0 && (
            <motion.div
              initial={{ scale: 0 }} animate={{ scale: 1 }}
              className="absolute top-2 right-2 w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold text-white"
              style={{ background: '#16A34A' }}>
              {qty}
            </motion.div>
          )}
        </div>

        {/* Content */}
        <div className="p-3">
          <h3 className="font-bold text-gray-900 text-sm leading-tight mb-0.5 truncate">
            {food.name[language]}
          </h3>

          <div className="flex items-center gap-2 mb-2.5 text-xs text-gray-400">
            <span className="flex items-center gap-0.5">
              <Weight size={10} /> {food.weight}{t('menu.weight')}
            </span>
            <span>·</span>
            <span className="flex items-center gap-0.5">
              <Clock size={10} /> {food.prepTime} {t('menu.prepTime')}
            </span>
          </div>

          {/* Price + Action */}
          <div className="flex items-center justify-between">
            <span className="font-bold text-sm" style={{ color: '#EA580C' }}>
              {formatPrice(food.price)}
            </span>

            {food.isStock ? (
              qty === 0 ? (
                <motion.button
                  whileTap={{ scale: 0.88 }}
                  onClick={() => addItem(food)}
                  className="w-8 h-8 rounded-xl flex items-center justify-center text-white shadow-sm"
                  style={{ background: 'linear-gradient(135deg, #EAB308, #EA580C)' }}>
                  <Plus size={16} />
                </motion.button>
              ) : (
                <div className="flex items-center gap-1.5">
                  <motion.button whileTap={{ scale: 0.85 }}
                    onClick={() => decrementItem(food.id)}
                    className="w-7 h-7 rounded-xl flex items-center justify-center text-white"
                    style={{ background: '#EA580C' }}>
                    <Minus size={13} />
                  </motion.button>
                  <span className="text-sm font-bold w-4 text-center">{qty}</span>
                  <motion.button whileTap={{ scale: 0.85 }}
                    onClick={() => incrementItem(food.id)}
                    className="w-7 h-7 rounded-xl flex items-center justify-center text-white"
                    style={{ background: '#16A34A' }}>
                    <Plus size={13} />
                  </motion.button>
                </div>
              )
            ) : (
              <div className="w-8 h-8 rounded-xl flex items-center justify-center bg-gray-100">
                <X size={14} className="text-gray-400" />
              </div>
            )}
          </div>
        </div>
      </motion.div>

      {showDrawer && <QuickViewDrawer food={food} onClose={() => setShowDrawer(false)} />}
    </>
  );
}
