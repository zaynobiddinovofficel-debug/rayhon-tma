import { useTranslation } from 'react-i18next';
import LanguageSwitcher from '../common/LanguageSwitcher';

export default function Header() {
  const { t } = useTranslation();

  return (
    <header className="sticky top-0 z-30 px-4 py-3 flex items-center justify-between"
      style={{
        background: 'rgba(255,255,255,0.95)',
        backdropFilter: 'blur(16px)',
        borderBottom: '1px solid #F3F4F6',
      }}>
      <div className="flex items-center gap-2.5">
        <div className="w-9 h-9 rounded-xl flex items-center justify-center text-lg shadow-sm"
          style={{ background: 'linear-gradient(135deg, #EAB308, #EA580C)' }}>
          🌿
        </div>
        <div>
          <div className="font-extrabold text-base leading-tight text-gray-900">{t('app.name')}</div>
          <div className="text-xs text-gray-400 leading-tight">{t('app.tagline')}</div>
        </div>
      </div>
      <LanguageSwitcher />
    </header>
  );
}
