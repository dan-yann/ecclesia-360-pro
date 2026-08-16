import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import {
  Church,
  Users,
  Music,
  Wallet,
  Calendar,
  Sparkles,
  ShieldCheck,
  ArrowRight,
  CheckCircle2,
} from 'lucide-react';

const ROLE_KEYS: Record<string, string> = {
  super_admin: 'super_admin',
  church_admin: 'church_admin',
  member: 'member',
};

const STEP_ICONS = [Users, Music, Wallet, Calendar, Sparkles];
const STEP_COLORS = [
  'bg-blue-50 text-blue-900 dark:bg-slate-800 dark:text-amber-400',
  'bg-purple-50 text-purple-600 dark:bg-slate-800 dark:text-purple-400',
  'bg-amber-50 text-amber-600 dark:bg-slate-800 dark:text-amber-400',
  'bg-rose-50 text-rose-600 dark:bg-slate-800 dark:text-rose-400',
  'bg-emerald-50 text-emerald-600 dark:bg-slate-800 dark:text-emerald-400',
];

export const OnboardingModal: React.FC = () => {
  const { activeChurch, role, markOnboardingSeen, t } = useApp();
  const [step, setStep] = useState(0);

  const roleKey = ROLE_KEYS[role] || 'church_admin';
  const roleTitle = t(`onboarding.role.${roleKey}.title`);
  const roleDescription = t(`onboarding.role.${roleKey}.description`);
  const isLastStep = step === STEP_ICONS.length;

  const handleClose = () => {
    markOnboardingSeen();
  };

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-fade-in">
      <div className="relative w-full max-w-lg bg-white dark:bg-slate-900 rounded-3xl shadow-2xl border border-slate-200 dark:border-slate-800 overflow-hidden">

        {/* Header */}
        <div className="p-6 bg-gradient-to-r from-blue-950 via-blue-900 to-slate-900 text-white relative">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-amber-400 text-slate-950 flex items-center justify-center shadow-lg">
              <Church className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-lg font-black">{t('onboarding.welcome')}</h2>
              <p className="text-xs text-slate-300">
                {activeChurch ? activeChurch.name : t('onboarding.defaultSubtitle')}
              </p>
            </div>
          </div>
        </div>

        <div className="p-6 space-y-5">
          {step === 0 ? (
            <>
              <p className="text-sm text-slate-600 dark:text-slate-300">
                {t('onboarding.intro')}
              </p>

              <div className="p-4 rounded-2xl bg-amber-50 dark:bg-slate-800 border border-amber-200 dark:border-slate-700 flex items-start gap-3">
                <ShieldCheck className="w-5 h-5 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
                <div>
                  <p className="text-xs font-extrabold text-slate-900 dark:text-white">
                    {t('onboarding.yourRole')} {roleTitle}
                  </p>
                  <p className="text-xs text-slate-600 dark:text-slate-300 mt-1">
                    {roleDescription}
                  </p>
                </div>
              </div>

              <p className="text-xs text-slate-500 dark:text-slate-400">
                {t('onboarding.tourIntro')}
              </p>
            </>
          ) : !isLastStep ? (
            <div className="flex items-start gap-4 py-4">
              <div className={`w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 ${STEP_COLORS[step - 1]}`}>
                {React.createElement(STEP_ICONS[step - 1], { className: 'w-6 h-6' })}
              </div>
              <div>
                <h3 className="text-sm font-extrabold text-slate-900 dark:text-white mb-1">
                  {t(`onboarding.step${step}.title`)}
                </h3>
                <p className="text-xs text-slate-600 dark:text-slate-300">
                  {t(`onboarding.step${step}.text`)}
                </p>
              </div>
            </div>
          ) : (
            <div className="flex flex-col items-center text-center gap-3 py-4">
              <CheckCircle2 className="w-14 h-14 text-emerald-500" />
              <h3 className="text-base font-black text-slate-900 dark:text-white">
                {t('onboarding.doneTitle')}
              </h3>
              <p className="text-xs text-slate-600 dark:text-slate-300 max-w-xs">
                {t('onboarding.doneText')}
              </p>
            </div>
          )}

          {/* Progress dots */}
          <div className="flex items-center justify-center gap-1.5">
            {Array.from({ length: STEP_ICONS.length + 1 }).map((_, i) => (
              <div
                key={i}
                className={`h-1.5 rounded-full transition-all ${
                  i === step ? 'w-6 bg-amber-500' : 'w-1.5 bg-slate-200 dark:bg-slate-700'
                }`}
              />
            ))}
          </div>

          {/* Actions */}
          <div className="flex items-center justify-between pt-2">
            <button
              onClick={handleClose}
              className="text-xs font-semibold text-slate-400 hover:text-slate-600 dark:hover:text-slate-300"
            >
              {t('onboarding.skip')}
            </button>
            <button
              onClick={() => (isLastStep ? handleClose() : setStep(s => s + 1))}
              className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-slate-950 font-black text-xs shadow-md transition-all flex items-center gap-2"
            >
              <span>{isLastStep ? t('onboarding.finish') : t('onboarding.next')}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
