import { useTranslation } from 'react-i18next';
import { Search, X } from 'lucide-react';

export default function SearchBar({ value, onChange }) {
  const { t } = useTranslation();

  return (
    <div className="relative mx-4">
      <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={t('menu.search')}
        className="w-full pl-9 pr-9 py-3 rounded-2xl text-sm outline-none transition-all"
        style={{
          background: '#F3F4F6',
          border: '1.5px solid transparent',
          color: '#111',
        }}
        onFocus={(e) => (e.target.style.borderColor = '#EAB308')}
        onBlur={(e) => (e.target.style.borderColor = 'transparent')}
      />
      {value && (
        <button onClick={() => onChange('')}
          className="absolute right-3.5 top-1/2 -translate-y-1/2">
          <X size={16} className="text-gray-400" />
        </button>
      )}
    </div>
  );
}
