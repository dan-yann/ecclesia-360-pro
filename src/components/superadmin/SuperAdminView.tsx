import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Church } from '../../types';
import {
  Crown,
  Building2,
  Users,
  Wallet,
  Globe,
  Plus,
  CheckCircle,
  XCircle,
  Shield,
  Search,
} from 'lucide-react';

export const SuperAdminView: React.FC = () => {
  const { churches, role, addChurch, addToast, t } = useApp();

  const [searchQuery, setSearchQuery] = useState('');
  const [isAddChurchModalOpen, setIsAddChurchModalOpen] = useState(false);

  // New Church Form State
  const [name, setName] = useState('');
  const [denomination, setDenomination] = useState('Pentecôtiste / Charismatique');
  const [city, setCity] = useState('');
  const [country, setCountry] = useState('Côte d\'Ivoire');
  const [pastorName, setPastorName] = useState('');
  const [email, setEmail] = useState('');

  const totalMembersAllChurches = churches.reduce((acc, c) => acc + c.membersCount, 0);
  const totalRevenueAllChurches = churches.reduce((acc, c) => acc + c.monthlyRevenue, 0);

  const filteredChurches = churches.filter(c =>
    c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    c.city.toLowerCase().includes(searchQuery.toLowerCase()) ||
    c.country.toLowerCase().includes(searchQuery.toLowerCase()) ||
    c.pastorName.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleCreateChurchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !pastorName || !email) return;

    addChurch({
      name,
      denomination,
      city: city || 'Abidjan',
      country,
      countryCode: country === 'Côte d\'Ivoire' ? 'CI' : 'CM',
      logo: 'https://images.unsplash.com/photo-1548625149-fc4a29cf7092?w=150',
      pastorName,
      email,
      phone: '+225 07 00 11 22',
      membersCount: 1,
      plan: 'Pro',
      status: 'active',
      monthlyRevenue: 0,
      currency: 'FCFA',
    });

    setIsAddChurchModalOpen(false);
    setName('');
    setPastorName('');
    setEmail('');
  };

  return (
    <div className="space-y-6 animate-fade-in">
      
      {/* Super Admin Top Banner */}
      <div className="p-6 rounded-3xl bg-gradient-to-r from-amber-500 via-amber-600 to-amber-700 text-slate-950 shadow-xl flex flex-col sm:flex-row sm:items-center justify-between gap-4 border border-amber-400">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-2 px-2.5 py-0.5 rounded-full bg-slate-950/20 text-slate-950 text-[10px] font-black uppercase tracking-wider">
            <Crown className="w-3.5 h-3.5 text-slate-950" /> {t('superadmin.badge')}
          </div>
          <h1 className="text-2xl font-black">{t('superadmin.title')}</h1>
          <p className="text-xs font-semibold opacity-90">
            {t('superadmin.subtitle')}
          </p>
        </div>

        <button
          onClick={() => setIsAddChurchModalOpen(true)}
          className="px-5 py-3 rounded-2xl bg-slate-950 text-amber-400 hover:bg-slate-900 font-black text-xs shadow-lg transition-all flex items-center gap-2"
        >
          <Plus className="w-4 h-4" />
          <span>{t('superadmin.createChurch')}</span>
        </button>
      </div>

      {/* Global SaaS Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
        <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-2">
          <p className="text-xs text-slate-500 font-bold">{t('superadmin.totalChurches')}</p>
          <p className="text-3xl font-black text-slate-900 dark:text-white">{churches.length}</p>
          <p className="text-[11px] text-amber-500 font-semibold">{t('superadmin.isolatedSecure')}</p>
        </div>

        <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-2">
          <p className="text-xs text-slate-500 font-bold">{t('superadmin.totalMembers')}</p>
          <p className="text-3xl font-black text-blue-900 dark:text-amber-400">{totalMembersAllChurches.toLocaleString()}</p>
          <p className="text-[11px] text-slate-400">{t('superadmin.across')} {churches.map(c => c.country).filter((v, i, a) => a.indexOf(v) === i).length} {t('superadmin.countries')}</p>
        </div>

        <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-2">
          <p className="text-xs text-slate-500 font-bold">{t('superadmin.cumulativeVolume')}</p>
          <p className="text-3xl font-black text-emerald-600">{totalRevenueAllChurches.toLocaleString('fr-FR')} FCFA</p>
          <p className="text-[11px] text-emerald-500 font-semibold">{t('superadmin.mobileMoneyCollection')}</p>
        </div>
      </div>

      {/* Multi-Tenant Churches List Table */}
      <div className="rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden p-6 space-y-4">
        
        <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-4">
          <h3 className="text-sm font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
            <Building2 className="w-4 h-4 text-amber-500" /> {t('superadmin.globalDirectory')}
          </h3>
          <div className="relative w-64">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
            <input
              type="text"
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              placeholder={t('superadmin.searchPlaceholder')}
              className="w-full pl-9 pr-3 py-1.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs text-slate-900 dark:text-white"
            />
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 dark:bg-slate-800 text-slate-500 font-bold uppercase">
              <tr>
                <th className="p-3">{t('superadmin.colChurchLogo')}</th>
                <th className="p-3">{t('superadmin.colLocation')}</th>
                <th className="p-3">{t('superadmin.colLeaderEmail')}</th>
                <th className="p-3">{t('superadmin.colSaasPlan')}</th>
                <th className="p-3 text-right">{t('superadmin.colMembers')}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {filteredChurches.map(c => (
                <tr key={c.id} className="hover:bg-amber-50/40 dark:hover:bg-slate-800/40 transition-colors">
                  <td className="p-3">
                    <div className="flex items-center gap-3">
                      <img src={c.logo} alt={c.name} className="w-9 h-9 rounded-full object-cover border border-amber-400" />
                      <div>
                        <p className="font-extrabold text-slate-900 dark:text-white">{c.name}</p>
                        <p className="text-[10px] text-slate-400">{c.denomination}</p>
                      </div>
                    </div>
                  </td>
                  <td className="p-3">
                    <p className="font-bold text-slate-800 dark:text-slate-200">{c.city}</p>
                    <p className="text-[10px] text-amber-500 font-semibold">{c.country}</p>
                  </td>
                  <td className="p-3">
                    <p className="font-bold text-slate-800 dark:text-slate-200">{c.pastorName}</p>
                    <p className="text-[10px] text-slate-400">{c.email}</p>
                  </td>
                  <td className="p-3">
                    <span className="px-2.5 py-0.5 rounded-full bg-amber-400/20 text-amber-800 dark:text-amber-300 font-black text-[10px]">
                      {c.plan} {t('superadmin.planSuffix')}
                    </span>
                  </td>
                  <td className="p-3 text-right">
                    <span className="font-black text-sm text-slate-900 dark:text-white">{c.membersCount.toLocaleString()}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

      </div>

      {/* Add Church Modal */}
      {isAddChurchModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/75 backdrop-blur-sm">
          <div className="w-full max-w-md bg-white dark:bg-slate-900 rounded-3xl p-6 space-y-4 border border-slate-200 dark:border-slate-800">
            <h3 className="text-base font-bold text-slate-900 dark:text-white">{t('superadmin.createIndependentSpace')}</h3>
            <form onSubmit={handleCreateChurchSubmit} className="space-y-3">
              <div>
                <label className="block text-xs font-bold mb-1">{t('superadmin.churchName')}</label>
                <input
                  type="text"
                  value={name}
                  onChange={e => setName(e.target.value)}
                  placeholder="Église Baptiste de la Victoire"
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs text-slate-900 dark:text-white"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-bold mb-1">{t('superadmin.mainPastor')}</label>
                <input
                  type="text"
                  value={pastorName}
                  onChange={e => setPastorName(e.target.value)}
                  placeholder="Pasteur Samuel Yao"
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs text-slate-900 dark:text-white"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-xs font-bold mb-1">{t('superadmin.city')}</label>
                  <input
                    type="text"
                    value={city}
                    onChange={e => setCity(e.target.value)}
                    placeholder="Douala"
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs text-slate-900 dark:text-white"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold mb-1">{t('superadmin.country')}</label>
                  <select
                    value={country}
                    onChange={e => setCountry(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs text-slate-900 dark:text-white"
                  >
                    <option value="Côte d'Ivoire">Côte d'Ivoire</option>
                    <option value="Cameroun">Cameroun</option>
                    <option value="RDC">RDC</option>
                    <option value="Sénégal">Sénégal</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold mb-1">{t('superadmin.adminEmail')}</label>
                <input
                  type="email"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  placeholder="admin@eglise.org"
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs text-slate-900 dark:text-white"
                  required
                />
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setIsAddChurchModalOpen(false)}
                  className="px-4 py-2 rounded-xl border text-xs font-bold"
                >
                  {t('superadmin.cancel')}
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-amber-500 text-slate-950 font-bold text-xs"
                >
                  {t('superadmin.deployChurch')}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};
