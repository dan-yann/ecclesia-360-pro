import React from 'react';
import { useApp } from '../../context/AppContext';
import { Church, Users, Wallet, Sparkles, X } from 'lucide-react';

const STORAGE_KEY = 'ecclesia360_welcome_intro_seen';

export const shouldShowWelcomeIntro = (): boolean => {
  return !localStorage.getItem(STORAGE_KEY);
};

export const WelcomeIntroModal: React.FC<{ onClose: () => void }> = ({ onClose }) => {
  const { t } = useApp();

  const handleClose = () => {
    localStorage.setItem(STORAGE_KEY, '1');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-[70] flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-fade-in">
      <div className="relative w-full max-w-md bg-white dark:bg-slate-900 rounded-3xl shadow-2xl border border-slate-200 dark:border-slate-800 overflow-hidden">
        <button
          onClick={handleClose}
          className="absolute top-4 right-4 z-10 p-1.5 rounded-full bg-white/10 hover:bg-white/20 text-white"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="p-6 bg-gradient-to-r from-blue-950 via-blue-900 to-slate-900 text-white">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-amber-400 text-slate-950 flex items-center justify-center shadow-lg">
              <Church className="w-6 h-6" />
            </div>
            <h2 className="text-lg font-black">{t('welcomeIntro.title')}</h2>
          </div>
        </div>

        <div className="p-6 space-y-5">
          <div>
            <p className="text-xs font-extrabold text-amber-600 dark:text-amber-400 uppercase tracking-wider mb-2">
              {t('welcomeIntro.roleTitle')}
            </p>
            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              {t('welcomeIntro.body')}
            </p>
          </div>

          <div className="grid grid-cols-3 gap-3">
            <div className="flex flex-col items-center gap-1.5 p-3 rounded-2xl bg-slate-50 dark:bg-slate-800">
              <Users className="w-5 h-5 text-blue-900 dark:text-amber-400" />
            </div>
            <div className="flex flex-col items-center gap-1.5 p-3 rounded-2xl bg-slate-50 dark:bg-slate-800">
              <Wallet className="w-5 h-5 text-blue-900 dark:text-amber-400" />
            </div>
            <div className="flex flex-col items-center gap-1.5 p-3 rounded-2xl bg-slate-50 dark:bg-slate-800">
              <Sparkles className="w-5 h-5 text-blue-900 dark:text-amber-400" />
            </div>
          </div>

          <button
            onClick={handleClose}
            className="w-full py-3 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-slate-950 font-black text-xs shadow-md transition-all"
          >
            {t('welcomeIntro.cta')}
          </button>
        </div>
      </div>
    </div>
  );
};
