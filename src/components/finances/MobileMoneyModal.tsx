import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { TransactionType, PaymentMethod } from '../../types';
import { X, Smartphone, CheckCircle, Wallet, ArrowRight, ShieldCheck, Lock } from 'lucide-react';

interface Props {
  onClose: () => void;
}

export const MobileMoneyModal: React.FC<Props> = ({ onClose }) => {
  const { addTransaction, addToast, activeChurch, t } = useApp();

  const currency = activeChurch?.currency || 'FCFA';
  const isMobileMoneyZone = currency === 'FCFA';

  const paymentOptions: { name: PaymentMethod; icon: string }[] = isMobileMoneyZone
    ? [
        { name: 'Orange Money', icon: '🍊' },
        { name: 'MTN MoMo', icon: '🟡' },
        { name: 'Wave', icon: '🌊' },
        { name: 'Visa', icon: '💳' },
        { name: 'Mastercard', icon: '💳' },
        { name: 'Espèces', icon: '💵' },
      ]
    : [
        { name: 'Visa', icon: '💳' },
        { name: 'Mastercard', icon: '💳' },
        { name: 'PayPal', icon: '🅿️' },
        { name: 'Stripe', icon: '💠' },
        { name: 'Espèces', icon: '💵' },
      ];

  const [step, setStep] = useState<'details' | 'confirm' | 'success'>('details');
  const [donorName, setDonorName] = useState('');
  const [type, setType] = useState<TransactionType>('tithe');
  const [amount, setAmount] = useState<number>(25000);
  const [method, setMethod] = useState<PaymentMethod>(isMobileMoneyZone ? 'Orange Money' : 'Visa');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [notes, setNotes] = useState('');

  const [simulatedRef, setSimulatedRef] = useState('');

  const handleSubmitDetails = (e: React.FormEvent) => {
    e.preventDefault();
    if (!amount || amount <= 0) {
      addToast(t('mobileMoney.toast.enterValidAmount'), 'error');
      return;
    }
    setStep('confirm');
  };

  const refPrefix = (m: PaymentMethod) =>
    m === 'Orange Money' ? 'OM' : m === 'MTN MoMo' ? 'MOMO' : m === 'Wave' ? 'WAVE' : m === 'PayPal' ? 'PP' : m === 'Stripe' ? 'STR' : 'PAY';

  const handleConfirmPayment = () => {
    const ref = `${refPrefix(method)}-${activeChurch?.countryCode || 'XX'}-${Math.floor(10000000 + Math.random() * 90000000)}`;
    setSimulatedRef(ref);

    addTransaction({
      churchId: '',
      type,
      amount: Number(amount),
      currency,
      date: new Date().toISOString().split('T')[0],
      paymentMethod: method,
      donorName: donorName || 'Anonyme',
      category: type === 'tithe' ? 'Dîme du mois' : type === 'offering' ? 'Offrande culte' : 'Don spécial',
      notes: notes || `Paiement effectué via ${method}`,
    });

    setStep('success');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/75 backdrop-blur-sm animate-fade-in">
      <div className="relative w-full max-w-lg bg-white dark:bg-slate-900 rounded-3xl shadow-2xl border border-slate-200 dark:border-slate-800 p-6 space-y-6">
        
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-4">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-amber-500 text-slate-950 flex items-center justify-center font-black">
              <Smartphone className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-extrabold text-slate-900 dark:text-white">
                {t('mobileMoney.title')}
              </h3>
              <p className="text-[11px] text-slate-500">{t('mobileMoney.subtitle')}</p>
            </div>
          </div>
          <button onClick={onClose} className="p-1.5 rounded-lg text-slate-400 hover:text-white">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* STEP 1: PAYMENT DETAILS */}
        {step === 'details' && (
          <form onSubmit={handleSubmitDetails} className="space-y-4">
            
            {/* Payment Method Selector */}
            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-2">
                {t('mobileMoney.choosePaymentMethod')}
              </label>
              <div className="grid grid-cols-3 gap-2">
                {paymentOptions.map(op => (
                  <button
                    key={op.name}
                    type="button"
                    onClick={() => setMethod(op.name)}
                    className={`p-2.5 rounded-xl border text-xs font-bold transition-all flex items-center justify-center gap-1.5 ${
                      method === op.name
                        ? 'border-2 border-amber-500 bg-amber-500/10 text-slate-900 dark:text-white shadow-sm'
                        : 'border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400'
                    }`}
                  >
                    <span>{op.icon}</span>
                    <span className="truncate">{op.name}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Type */}
            <div className="grid grid-cols-3 gap-2">
              {[
                { type: 'tithe', label: t('mobileMoney.tithe') },
                { type: 'offering', label: t('mobileMoney.offering') },
                { type: 'donation', label: t('mobileMoney.specialDonation') },
              ].map(t => (
                <button
                  key={t.type}
                  type="button"
                  onClick={() => setType(t.type as TransactionType)}
                  className={`py-2 px-3 text-xs font-bold rounded-xl transition-all ${
                    type === t.type
                      ? 'bg-blue-900 text-amber-400 shadow-sm'
                      : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400'
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </div>

            {/* Amount & Donor */}
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                  {t('mobileMoney.amount')} ({currency}) *
                </label>
                <input
                  type="number"
                  value={amount}
                  onChange={e => setAmount(Number(e.target.value))}
                  className="w-full px-3 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white font-black text-sm"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                  {t('mobileMoney.donorName')}
                </label>
                <input
                  type="text"
                  value={donorName}
                  onChange={e => setDonorName(e.target.value)}
                  placeholder="Emmanuel Kouadio"
                  className="w-full px-3 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white text-xs font-medium"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                {isMobileMoneyZone || ['Orange Money', 'MTN MoMo', 'Wave'].includes(method)
                  ? t('mobileMoney.phoneNumberFor').replace('{method}', method)
                  : t('mobileMoney.phoneNumberOptional')}
              </label>
              <input
                type="tel"
                value={phoneNumber}
                onChange={e => setPhoneNumber(e.target.value)}
                placeholder={isMobileMoneyZone ? '+225 07 11 22 33 44' : '+1 555 000 0000'}
                className="w-full px-3 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white text-xs font-medium"
                required={['Orange Money', 'MTN MoMo', 'Wave'].includes(method)}
              />
            </div>

            <button
              type="submit"
              className="w-full py-3 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 text-slate-950 font-black text-xs shadow-md hover:from-amber-600 hover:to-amber-700 transition-all flex items-center justify-center gap-2"
            >
              <span>{t('mobileMoney.continueToPayment')}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>
        )}

        {/* STEP 2: CONFIRMATION PROMPT */}
        {step === 'confirm' && (
          <div className="space-y-4 text-center py-2">
            <div className="w-16 h-16 rounded-full bg-amber-500/20 text-amber-500 mx-auto flex items-center justify-center">
              <Lock className="w-8 h-8" />
            </div>

            <h4 className="text-base font-black text-slate-900 dark:text-white">
              {['Orange Money', 'MTN MoMo', 'Wave'].includes(method) ? t('mobileMoney.ussdValidation') : t('mobileMoney.paymentConfirmationFor').replace('{method}', method)}
            </h4>

            <p className="text-xs text-slate-600 dark:text-slate-300 max-w-xs mx-auto">
              {['Orange Money', 'MTN MoMo', 'Wave'].includes(method) ? (
                <>{t('mobileMoney.ussdSentTo')} <span className="font-bold text-amber-500">{phoneNumber}</span>. {t('mobileMoney.enterPinToValidate')} <span className="font-bold text-slate-900 dark:text-white">{amount.toLocaleString('fr-FR')} {currency}</span>.</>
              ) : (
                <>{t('mobileMoney.confirmDebitOf')} <span className="font-bold text-slate-900 dark:text-white">{amount.toLocaleString('fr-FR')} {currency}</span> {t('mobileMoney.via')} {method}.</>
              )}
            </p>

            <button
              onClick={handleConfirmPayment}
              className="w-full py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-xs shadow-md transition-all flex items-center justify-center gap-2"
            >
              <CheckCircle className="w-4 h-4" />
              <span>{t('mobileMoney.simulateConfirmation')}</span>
            </button>
          </div>
        )}

        {/* STEP 3: DIGITAL RECEIPT */}
        {step === 'success' && (
          <div className="space-y-4 text-center py-2 animate-slide-up">
            <CheckCircle className="w-16 h-16 text-emerald-500 mx-auto" />

            <h4 className="text-base font-black text-slate-900 dark:text-white">
              {t('mobileMoney.paymentSuccess')}
            </h4>

            <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800 text-left text-xs space-y-2 border border-slate-200 dark:border-slate-700">
              <div className="flex justify-between text-slate-500">
                <span>{t('mobileMoney.transactionRef')}</span>
                <span className="font-mono font-bold text-slate-900 dark:text-white">{simulatedRef}</span>
              </div>
              <div className="flex justify-between text-slate-500">
                <span>{t('mobileMoney.amountPaid')}</span>
                <span className="font-bold text-emerald-600">{amount.toLocaleString('fr-FR')} {currency}</span>
              </div>
              <div className="flex justify-between text-slate-500">
                <span>{t('mobileMoney.paymentMethod')}</span>
                <span className="font-semibold text-slate-800 dark:text-slate-200">{method}</span>
              </div>
            </div>

            <button
              onClick={onClose}
              className="w-full py-3 rounded-xl bg-blue-900 text-amber-400 font-bold text-xs"
            >
              {t('mobileMoney.finishDownloadReceipt')}
            </button>
          </div>
        )}

      </div>
    </div>
  );
};
