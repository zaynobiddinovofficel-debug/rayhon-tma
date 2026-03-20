import { motion } from 'framer-motion';
import { Minus, Plus, Trash2 } from 'lucide-react';
import { useCartStore } from '../../store/useCartStore';
import { useAppStore } from '../../store/useAppStore';

export default function CartItem({ item }) {
  const { language } = useAppStore();
  const { incrementItem, decrementItem, removeItem } = useCartStore();

  return (
    <motion.div
      layout
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: 20, height: 0 }}
      className="flex items-center gap-3 bg-white rounded-2xl p-3"
      style={{ boxShadow: '0 1px 8px rgba(0,0,0,0.06)', border: '1px solid #F3F4F6' }}>

      <img src={item.image} alt={item.name[language]}
        className="w-16 h-16 rounded-xl object-cover flex-shrink-0" />

      <div className="flex-1 min-w-0">
        <h4 className="font-semibold text-sm text-gray-900 truncate">{item.name[language]}</h4>
        <div className="text-xs text-gray-400 mt-0.5">{item.weight}g</div>
        <div className="font-bold text-sm mt-1" style={{ color: '#EA580C' }}>
          {(item.price * item.qty).toLocaleString("uz-UZ")} so'm
        </div>
      </div>

      <div className="flex flex-col items-end gap-2">
        <button onClick={() => removeItem(item.id)} className="text-gray-300 hover:text-red-400 transition-colors">
          <Trash2 size={14} />
        </button>

        <div className="flex items-center gap-2">
          <motion.button whileTap={{ scale: 0.85 }}
            onClick={() => decrementItem(item.id)}
            className="w-7 h-7 rounded-xl flex items-center justify-center"
            style={{ background: '#FEF3C7', color: '#EA580C' }}>
            <Minus size={13} />
          </motion.button>
          <span className="text-sm font-bold w-5 text-center">{item.qty}</span>
          <motion.button whileTap={{ scale: 0.85 }}
            onClick={() => incrementItem(item.id)}
            className="w-7 h-7 rounded-xl flex items-center justify-center"
            style={{ background: '#DCFCE7', color: '#16A34A' }}>
            <Plus size={13} />
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
}
