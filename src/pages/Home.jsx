import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { ShoppingCart } from 'lucide-react';
import { getMenuItems } from '../api/menuService';
import FoodCard from '../components/menu/FoodCard';
import CategoryBar from '../components/menu/CategoryBar';
import SearchBar from '../components/menu/SearchBar';
import { useCartStore } from '../store/useCartStore';
import { useAppStore } from '../store/useAppStore';

function FloatingCartButton() {
  const { t } = useTranslation();
  const { setActiveTab } = useAppStore();
  const items = useCartStore((s) => s.items);
  const getTotalItems = useCartStore((s) => s.getTotalItems);
  const getTotalPrice = useCartStore((s) => s.getTotalPrice);
  const total = getTotalItems();

  if (total === 0) return null;

  return (
    <AnimatePresence>
      <motion.button
        initial={{ y: 80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: 80, opacity: 0 }}
        whileTap={{ scale: 0.96 }}
        onClick={() => setActiveTab('cart')}
        className="fixed bottom-20 left-4 right-4 max-w-md mx-auto flex items-center justify-between px-5 py-3.5 rounded-2xl text-white z-30 shadow-2xl"
        style={{
          background: 'linear-gradient(135deg, #EAB308 0%, #EA580C 100%)',
          boxShadow: '0 8px 32px rgba(234,179,8,0.4)',
          maxWidth: 'calc(448px - 2rem)',
          left: '50%',
          transform: 'translateX(-50%)',
          width: 'calc(100% - 2rem)',
        }}>
        <div className="flex items-center gap-2.5">
          <div className="w-7 h-7 rounded-xl flex items-center justify-center font-bold text-sm"
            style={{ background: 'rgba(255,255,255,0.25)' }}>
            {total}
          </div>
          <span className="font-semibold">{t('cart.viewBasket')}</span>
        </div>
        <span className="font-bold text-sm">
          {getTotalPrice().toLocaleString('uz-UZ')} so'm
        </span>
      </motion.button>
    </AnimatePresence>
  );
}

export default function Home() {
  const { t } = useTranslation();
  const [category, setCategory] = useState('all');
  const [search, setSearch] = useState('');
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchItems = useCallback(async () => {
    setLoading(true);
    const data = await getMenuItems(category, search);
    setItems(data);
    setLoading(false);
  }, [category, search]);

  useEffect(() => { fetchItems(); }, [fetchItems]);

  return (
    <div className="pb-4">
      {/* Sticky filter area */}
      <div className="sticky top-0 z-20 pt-3 pb-3 space-y-3"
        style={{ background: 'rgba(248,249,250,0.95)', backdropFilter: 'blur(8px)' }}>
        <SearchBar value={search} onChange={setSearch} />
        <CategoryBar active={category} onChange={(c) => { setCategory(c); setSearch(''); }} />
      </div>

      {/* Grid */}
      <div className="px-4 mt-3">
        {loading ? (
          <div className="grid grid-cols-2 gap-3">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="rounded-2xl bg-gray-100 animate-pulse" style={{ height: 200 }} />
            ))}
          </div>
        ) : items.length === 0 ? (
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }}
            className="flex flex-col items-center justify-center py-16 text-gray-400">
            <span className="text-5xl mb-4">🍽️</span>
            <p className="text-sm">{t('cart.empty')}</p>
          </motion.div>
        ) : (
          <motion.div layout className="grid grid-cols-2 gap-3">
            <AnimatePresence mode="popLayout">
              {items.map((food) => (
                <FoodCard key={food.id} food={food} />
              ))}
            </AnimatePresence>
          </motion.div>
        )}
      </div>

      <FloatingCartButton />
    </div>
  );
}
