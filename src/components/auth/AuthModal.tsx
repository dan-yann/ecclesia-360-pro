import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { supabase } from '../../lib/supabaseClient';
import {
  X,
  Church,
  Mail,
  Lock,
  Sparkles,
  ArrowRight,
} from 'lucide-react';

export const AuthModal: React.FC = () => {
  const { isAuthModalOpen, setAuthModalOpen, signIn, signUp, addToast, t } = useApp();

  const [mode, setMode] = useState<'login' | 'signup' | 'forgot'>('login');
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Signup state — les valeurs restent en français : elles alimentent countryCodeFor()
  // et sont stockées telles quelles dans Supabase (colonne churches.country). Seul l'affichage change de langue.
  const [churchName, setChurchName] = useState('');
  const [pastorName, setPastorName] = useState('');
  const [city, setCity] = useState('');
  const [country, setCountry] = useState('Côte d\'Ivoire');
  const [currency, setCurrency] = useState('FCFA');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  if (!isAuthModalOpen) return null;

  const countryCodeFor = (c: string) =>
    c === 'Côte d\'Ivoire' ? 'CI' : c === 'Cameroun' ? 'CM' : c === 'RDC' ? 'CD' : c === 'Sénégal' ? 'SN' : c === 'Togo' ? 'TG' : c === 'Bénin' ? 'BJ' : c === 'France' ? 'FR' : c === 'Belgique' ? 'BE' : c === 'USA' ? 'US' : c === 'Canada' ? 'CA' : 'XX';

  const handleLoginSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) {
      addToast(t('auth.toast.fillAllFields'), 'error');
      return;
    }
    setIsSubmitting(true);
    const { error } = await signIn(email, password);
    setIsSubmitting(false);
    if (error) addToast(error, 'error');
  };

  const handleSignupSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!churchName || !pastorName || !email || !password) {
      addToast(t('auth.toast.fillRequiredInfo'), 'error');
      return;
    }
    if (password.length < 6) {
      addToast(t('auth.toast.passwordTooShort'), 'error');
      return;
    }
    setIsSubmitting(true);
    const { error } = await signUp({
      email,
      password,
      churchName,
      pastorName,
      city: city || 'Abidjan',
      country,
      countryCode: countryCodeFor(country),
      phone: phone || '+225 07 00 00 00',
      currency,
    });
    setIsSubmitting(false);
    if (error) addToast(error, 'error');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-sm animate-fade-in">
      <div className="relative w-full max-w-lg bg-white dark:bg-slate-900 rounded-3xl shadow-2xl border border-slate-200 dark:border-slate-800 overflow-hidden">

        {/* Modal Header */}
        <div className="p-6 bg-gradient-to-r from-blue-950 via-blue-900 to-slate-900 text-white flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-amber-500/20 flex items-center justify-center border border-amber-400/30">
              <Church className="w-6 h-6 text-amber-400" />
            </div>
            <div>
              <h3 className="text-lg font-black text-white">
                {mode === 'login' && t('auth.title.login')}
                {mode === 'signup' && t('auth.title.signup')}
                {mode === 'forgot' && t('auth.title.forgot')}
              </h3>
              <p className="text-[11px] text-amber-300 font-medium">
                {t('auth.subtitle')}
              </p>
            </div>
          </div>
          <button
            onClick={() => setAuthModalOpen(false)}
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-white/10 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 space-y-6">

          {/* LOGIN FORM */}
          {mode === 'login' && (
            <form onSubmit={handleLoginSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                  {t('auth.emailOrPhone')}
                </label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                  <input
                    type="email"
                    value={email}
                    onChange={e => setEmail(e.target.value)}
                    placeholder="pasteur@mon-eglise.org"
                    className="w-full pl-9 pr-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white text-xs font-medium focus:ring-2 focus:ring-amber-500 outline-none"
                    required
                  />
                </div>
              </div>

              <div>
                <div className="flex justify-between items-center mb-1">
                  <label className="text-xs font-bold text-slate-700 dark:text-slate-300">
                    {t('auth.password')}
                  </label>
                  <button
                    type="button"
                    onClick={() => setMode('forgot')}
                    className="text-[11px] text-blue-600 dark:text-amber-400 hover:underline"
                  >
                    {t('auth.forgotPassword')}
                  </button>
                </div>
                <div className="relative">
                  <Lock className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                  <input
                    type="password"
                    value={password}
                    onChange={e => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full pl-9 pr-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white text-xs font-medium focus:ring-2 focus:ring-amber-500 outline-none"
                    required
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-3 rounded-xl bg-gradient-to-r from-blue-900 to-blue-800 hover:from-blue-950 hover:to-blue-900 text-amber-400 font-extrabold text-xs shadow-md transition-all flex items-center justify-center gap-2 disabled:opacity-60"
              >
                <span>{isSubmitting ? t('auth.loggingIn') : t('auth.login')}</span>
                <ArrowRight className="w-4 h-4 text-amber-400" />
              </button>

              <div className="text-center pt-3 border-t border-slate-100 dark:border-slate-800">
                <p className="text-xs text-slate-600 dark:text-slate-400">
                  {t('auth.noChurchYet')}{' '}
                  <button
                    type="button"
                    onClick={() => setMode('signup')}
                    className="font-bold text-blue-900 dark:text-amber-400 hover:underline"
                  >
                    {t('auth.createChurchAccount')}
                  </button>
                </p>
              </div>
            </form>
          )}

          {/* SIGNUP FORM */}
          {mode === 'signup' && (
            <form onSubmit={handleSignupSubmit} className="space-y-3.5">
              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                  {t('auth.churchName')}
                </label>
                <input
                  type="text"
                  value={churchName}
                  onChange={e => setChurchName(e.target.value)}
                  placeholder={t('auth.churchNamePlaceholder')}
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white text-xs font-medium focus:ring-2 focus:ring-amber-500 outline-none"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                    {t('auth.pastorName')}
                  </label>
                  <input
                    type="text"
                    value={pastorName}
                    onChange={e => setPastorName(e.target.value)}
                    placeholder={t('auth.pastorNamePlaceholder')}
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white text-xs font-medium focus:ring-2 focus:ring-amber-500 outline-none"
                    required
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                    {t('auth.country')}
                  </label>
                  <select
                    value={country}
                    onChange={e => {
                      const c = e.target.value;
                      setCountry(c);
                      const suggested =
                        c === 'France' || c === 'Belgique' ? 'EUR' :
                        c === 'USA' || c === 'Canada' ? 'USD' :
                        'FCFA';
                      setCurrency(suggested);
                    }}
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white text-xs font-medium focus:ring-2 focus:ring-amber-500 outline-none"
                  >
                    <option value="Côte d'Ivoire">{t('auth.country.civ')} (CI)</option>
                    <option value="Cameroun">{t('auth.country.cameroon')} (CM)</option>
                    <option value="RDC">{t('auth.country.drc')} (CD)</option>
                    <option value="Sénégal">{t('auth.country.senegal')} (SN)</option>
                    <option value="Togo">{t('auth.country.togo')} (TG)</option>
                    <option value="Bénin">{t('auth.country.benin')} (BJ)</option>
                    <option value="France">{t('auth.country.france')} (FR)</option>
                    <option value="Belgique">{t('auth.country.belgium')} (BE)</option>
                    <option value="USA">{t('auth.country.usa')} (US)</option>
                    <option value="Canada">{t('auth.country.canada')} (CA)</option>
                    <option value="Autre">{t('auth.country.other')}</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                  {t('auth.currency')}
                </label>
                <select
                  value={currency}
                  onChange={e => setCurrency(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white text-xs font-medium focus:ring-2 focus:ring-amber-500 outline-none"
                >
                  <option value="FCFA">FCFA ({t('auth.currency.fcfa')})</option>
                  <option value="EUR">EUR ({t('auth.currency.eur')})</option>
                  <option value="USD">USD ({t('auth.currency.usd')})</option>
                  <option value="GBP">GBP ({t('auth.currency.gbp')})</option>
                  <option value="CAD">CAD ({t('auth.currency.cad')})</option>
                </select>
                <p className="text-[10px] text-slate-400 mt-1">
                  {t('auth.currencyHint')}
                </p>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                    {t('auth.city')}
                  </label>
                  <input
                    type="text"
                    value={city}
                    onChange={e => setCity(e.target.value)}
                    placeholder="Abidjan"
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white text-xs font-medium focus:ring-2 focus:ring-amber-500 outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                    {t('auth.phone')}
                  </label>
                  <input
                    type="tel"
                    value={phone}
                    onChange={e => setPhone(e.target.value)}
                    placeholder="+225 07 00 11 22"
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white text-xs font-medium focus:ring-2 focus:ring-amber-500 outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                  {t('auth.secretariatEmail')}
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  placeholder="secretariat@eglise.org"
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white text-xs font-medium focus:ring-2 focus:ring-amber-500 outline-none"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                  {t('auth.passwordMin')}
                </label>
                <input
                  type="password"
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white text-xs font-medium focus:ring-2 focus:ring-amber-500 outline-none"
                  required
                  minLength={6}
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-3 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-slate-950 font-black text-xs shadow-md transition-all flex items-center justify-center gap-2 disabled:opacity-60"
              >
                <Sparkles className="w-4 h-4" />
                <span>{isSubmitting ? t('auth.creating') : t('auth.createChurchSpace')}</span>
              </button>

              <div className="text-center pt-2">
                <button
                  type="button"
                  onClick={() => setMode('login')}
                  className="text-xs text-blue-900 dark:text-amber-400 font-bold hover:underline"
                >
                  {t('auth.alreadyHaveAccount')}
                </button>
              </div>
            </form>
          )}

          {/* OTP FORM */}
          {/* FORGOT PASSWORD */}
          {mode === 'forgot' && (
            <ForgotPasswordForm onBack={() => setMode('login')} addToast={addToast} t={t} />
          )}

        </div>
      </div>
    </div>
  );
};

const ForgotPasswordForm: React.FC<{
  onBack: () => void;
  addToast: (m: string, t?: 'success' | 'error' | 'info') => void;
  t: (key: string) => string;
}> = ({ onBack, addToast, t }) => {
  const [email, setEmail] = useState('');
  const [sending, setSending] = useState(false);

  const handleSend = async () => {
    if (!email) { addToast(t('auth.toast.enterEmail'), 'error'); return; }
    setSending(true);
    const { error } = await supabase.auth.resetPasswordForEmail(email);
    setSending(false);
    if (error) { addToast(error.message, 'error'); return; }
    addToast(t('auth.toast.resetLinkSent'), 'success');
    onBack();
  };

  return (
    <div className="space-y-4">
      <p className="text-xs text-slate-600 dark:text-slate-400">
        {t('auth.forgotIntro')}
      </p>
      <input
        type="email"
        value={email}
        onChange={e => setEmail(e.target.value)}
        placeholder="votre-email@eglise.org"
        className="w-full px-3 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white text-xs font-medium"
      />
      <button
        type="button"
        disabled={sending}
        onClick={handleSend}
        className="w-full py-3 rounded-xl bg-blue-900 text-white font-bold text-xs disabled:opacity-60"
      >
        {sending ? t('auth.sending') : t('auth.sendLink')}
      </button>
      <div className="text-center">
        <button type="button" onClick={onBack} className="text-xs text-amber-500 font-bold hover:underline">
          {t('auth.backToLogin')}
        </button>
      </div>
    </div>
  );
};
