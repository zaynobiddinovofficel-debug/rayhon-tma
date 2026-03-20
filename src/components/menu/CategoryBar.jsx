import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { CATEGORIES } from '../../api/menuService';

export default function CategoryBar({ active, onChange }) {
  const { t } = useTranslation();

  return (
    <div className="flex gap-2 overflow-x-auto pb-1 px-4" style={{ scrollbarWidth: 'none' }}>
      {CATEGORIES.map((cat) => {
        const isActive = active === cat.id;
        return (
          <motion.button
            key={cat.id}
            whileTap={{ scale: 0.93 }}
            onClick={() => onChange(cat.id)}
            className="flex items-center gap-1.5 whitespace-nowrap px-4 py-2 rounded-2xl text-sm font-semibold transition-all duration-200 flex-shrink-0"
            style={{
              background: isActive ? '#EAB308' : '#F3F4F6',
              color: isActive ? '#fff' : '#6B7280',
              boxShadow: isActive ? '0 4px 12px rgba(234,179,8,0.35)' : 'none',
            }}>
            <span>{cat.icon}</span>
            <span>{t(`menu.categories.${cat.id}`)}</span>
          </motion.button>
        );
      })}
    </div>
  );
}
