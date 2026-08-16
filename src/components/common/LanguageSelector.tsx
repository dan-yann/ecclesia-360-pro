import React from 'react';
import { useApp } from '../../context/AppContext';
import { Language } from '../../types';
import { Globe } from 'lucide-react';

export const LanguageSelector: React.FC = () => {
  const { language, setLanguage, addToast } = useApp();

  const languages: { code: Language; label: string; flag: string; ready: boolean }[] = [
    { code: 'fr', label: 'FR', flag: '🇫🇷', ready: true },
    { code: 'en', label: 'EN', flag: '🇬🇧', ready: true },
    { code: 'es', label: 'ES', flag: '🇪🇸', ready: true },
    { code: 'pt', label: 'PT', flag: '🇵🇹', ready: true },
  ];

  const handleClick = (lang: typeof languages[number]) => {
    setLanguage(lang.code);
  };

  return (
    <div className="flex items-center gap-1 bg-gray-100 dark:bg-gray-800 p-1 rounded-xl border border-gray-200 dark:border-gray-700">
      <Globe className="w-3.5 h-3.5 text-gray-500 ml-1.5" />
      {languages.map(lang => (
        <button
          key={lang.code}
          onClick={() => handleClick(lang)}
          title={lang.ready ? undefined : 'Bientôt disponible'}
          className={`px-2 py-1 text-xs font-semibold rounded-lg transition-all ${
            language === lang.code
              ? 'bg-blue-900 text-amber-400 shadow-sm'
              : lang.ready
              ? 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white'
              : 'text-gray-300 dark:text-gray-600 cursor-not-allowed opacity-50'
          }`}
        >
          {lang.flag} {lang.label}
        </button>
      ))}
    </div>
  );
};
