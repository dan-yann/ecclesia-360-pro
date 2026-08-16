import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { MobileMoneyModal } from './MobileMoneyModal';
import {
  Wallet,
  Smartphone,
  TrendingUp,
  TrendingDown,
  Plus,
  FileSpreadsheet,
  Printer,
  CreditCard,
  CheckCircle,
  Search,
  ArrowUpRight,
  ArrowDownRight,
} from 'lucide-react';

export const FinancesView: React.FC = () => {
  const { transactions, activeChurch, addToast, addTransaction, t } = useApp();

  const [isMobileMoneyModalOpen, setIsMobileMoneyModalOpen] = useState(false);
  const [filterType, setFilterType] = useState<'all' | 'tithe' | 'offering' | 'expense'>('all');
  const [searchQuery, setSearchQuery] = useState('');

  // Calculations
  const totalIncome = transactions
    .filter(t => t.type !== 'expense')
    .reduce((acc, t) => acc + t.amount, 0);

  const totalExpenses = transactions
    .filter(t => t.type === 'expense')
    .reduce((acc, t) => acc + t.amount, 0);

  const netBalance = totalIncome - totalExpenses;

  const filteredTransactions = transactions.filter(t => {
    const matchesSearch =
      (t.donorName || '').toLowerCase().includes(searchQuery.toLowerCase()) ||
      t.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
      t.reference.toLowerCase().includes(searchQuery.toLowerCase());

    if (filterType === 'all') return matchesSearch;
    return matchesSearch && t.type === filterType;
  });

  return (
    <div className="space-y-6 animate-fade-in">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-amber-500 text-slate-950 flex items-center justify-center font-bold shadow-md">
            <Wallet className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-xl font-black text-slate-900 dark:text-white">
              {t('finances.title')}
            </h1>
            <p className="text-xs text-slate-500">
              {t('finances.subtitle')}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            onClick={() => setIsMobileMoneyModalOpen(true)}
            className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-500 hover:to-amber-600 text-slate-950 font-black text-xs shadow-md transition-all flex items-center gap-2"
          >
            <Smartphone className="w-4 h-4" />
            <span>{t('finances.mobileMoneyCollect')}</span>
          </button>
          <button
            onClick={() => addToast(t('finances.toast.pdfGenerated'), 'success')}
            className="px-3.5 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 font-bold text-xs hover:bg-slate-200 transition-all flex items-center gap-1.5"
          >
            <Printer className="w-4 h-4 text-blue-900 dark:text-amber-400" />
            <span>{t('finances.pdfReport')}</span>
          </button>
        </div>
      </div>

      {/* Financial Overview KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">

        <div className="p-6 rounded-3xl bg-blue-900 text-white space-y-2 shadow-lg">
          <div className="flex justify-between items-center text-xs opacity-80">
            <span>{t('finances.totalIncome')}</span>
            <ArrowUpRight className="w-4 h-4 text-emerald-400" />
          </div>
          <p className="text-3xl font-black">{totalIncome.toLocaleString('fr-FR')} {activeChurch.currency}</p>
          <p className="text-[11px] text-amber-300">{t('finances.tithesOfferingsIncluded')}</p>
        </div>

        <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-2 shadow-sm">
          <div className="flex justify-between items-center text-xs text-slate-500">
            <span>{t('finances.totalExpenses')}</span>
            <ArrowDownRight className="w-4 h-4 text-rose-500" />
          </div>
          <p className="text-3xl font-black text-rose-600">{totalExpenses.toLocaleString('fr-FR')} {activeChurch.currency}</p>
          <p className="text-[11px] text-slate-400">{t('finances.maintenanceElectricity')}</p>
        </div>

        <div className="p-6 rounded-3xl bg-gradient-to-br from-amber-500 to-amber-600 text-slate-950 space-y-2 shadow-lg">
          <div className="flex justify-between items-center text-xs font-bold opacity-80">
            <span>{t('finances.netBalance')}</span>
            <Wallet className="w-4 h-4" />
          </div>
          <p className="text-3xl font-black">{netBalance.toLocaleString('fr-FR')} {activeChurch.currency}</p>
          <p className="text-[11px] font-bold text-slate-900">{t('finances.availableBankMobile')}</p>
        </div>

      </div>

      {/* Transactions Ledger Table */}
      <div className="rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden p-6 space-y-4">

        {/* Table Controls */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 border-b border-slate-100 dark:border-slate-800 pb-4">
          <div className="relative w-full sm:w-72">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
            <input
              type="text"
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              placeholder={t('finances.searchPlaceholder')}
              className="w-full pl-9 pr-4 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white text-xs font-medium focus:ring-2 focus:ring-amber-500 outline-none"
            />
          </div>

          <div className="flex items-center gap-1">
            {(['all', 'tithe', 'offering', 'expense'] as const).map(ft => (
              <button
                key={ft}
                onClick={() => setFilterType(ft)}
                className={`px-3 py-1.5 text-xs font-bold rounded-xl transition-all ${
                  filterType === ft
                    ? 'bg-blue-900 text-amber-400 shadow-sm'
                    : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
                }`}
              >
                {ft === 'all' ? t('finances.filterAll') : ft === 'tithe' ? t('finances.filterTithes') : ft === 'offering' ? t('finances.filterOfferings') : t('finances.filterExpenses')}
              </button>
            ))}
          </div>
        </div>

        {/* Ledger List */}
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 dark:bg-slate-800 text-slate-500 font-bold uppercase tracking-wider">
              <tr>
                <th className="p-3">{t('finances.colRefDate')}</th>
                <th className="p-3">{t('finances.colDonorCategory')}</th>
                <th className="p-3">{t('finances.colPaymentMethod')}</th>
                <th className="p-3 text-right">{t('finances.colAmount')}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {filteredTransactions.map(tx => (
                <tr key={tx.id} className="hover:bg-blue-50/50 dark:hover:bg-slate-800/50 transition-colors">
                  <td className="p-3">
                    <p className="font-mono font-bold text-slate-900 dark:text-white">{tx.reference}</p>
                    <p className="text-[10px] text-slate-400">{tx.date}</p>
                  </td>
                  <td className="p-3">
                    <p className="font-bold text-slate-800 dark:text-slate-200">{tx.donorName || tx.category}</p>
                    <p className="text-[10px] text-slate-500">{tx.category}</p>
                  </td>
                  <td className="p-3">
                    <span className="px-2 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 font-semibold text-slate-700 dark:text-slate-300">
                      {tx.paymentMethod}
                    </span>
                  </td>
                  <td className="p-3 text-right">
                    <span className={`font-black text-sm ${tx.type === 'expense' ? 'text-rose-600' : 'text-emerald-600'}`}>
                      {tx.type === 'expense' ? '-' : '+'}{tx.amount.toLocaleString('fr-FR')} {tx.currency}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

      </div>

      {/* Mobile Money Modal */}
      {isMobileMoneyModalOpen && (
        <MobileMoneyModal onClose={() => setIsMobileMoneyModalOpen(false)} />
      )}

    </div>
  );
};
