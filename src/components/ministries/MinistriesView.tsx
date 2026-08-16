import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Ministry } from '../../types';
import {
  HeartHandshake,
  Users,
  Shield,
  Zap,
  Flame,
  BookOpen,
  Smile,
  Video,
  Plus,
  CheckCircle,
  Calendar,
  Wallet,
} from 'lucide-react';

export const MinistriesView: React.FC = () => {
  const { ministries, addMinistry, addToast, t } = useApp();

  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [name, setName] = useState('');
  const [category, setCategory] = useState<Ministry['category']>('Jeunesse');
  const [leaderName, setLeaderName] = useState('');
  const [meetingDay, setMeetingDay] = useState('');
  const [description, setDescription] = useState('');
  const [budgetFCFA, setBudgetFCFA] = useState(1000000);

  const handleCreateSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !leaderName) return;

    addMinistry({
      churchId: '',
      name,
      category,
      leaderName,
      memberCount: 1,
      meetingDay: meetingDay || 'Samedi 16h00',
      description: description || 'Département engagé au service du Seigneur.',
      budgetFCFA: Number(budgetFCFA),
      iconName: 'Zap',
    });

    setName('');
    setLeaderName('');
    setIsAddModalOpen(false);
  };

  return (
    <div className="space-y-6 animate-fade-in">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-blue-900 to-amber-500 text-white flex items-center justify-center font-bold shadow-md">
            <HeartHandshake className="w-6 h-6 text-amber-300" />
          </div>
          <div>
            <h1 className="text-xl font-black text-slate-900 dark:text-white">
              {t('ministries.title')}
            </h1>
            <p className="text-xs text-slate-500">
              {t('ministries.subtitle')}
            </p>
          </div>
        </div>

        <button
          onClick={() => setIsAddModalOpen(true)}
          className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-blue-900 to-blue-800 hover:from-blue-950 hover:to-blue-900 text-amber-400 font-extrabold text-xs shadow-md transition-all flex items-center gap-2"
        >
          <Plus className="w-4 h-4" />
          <span>{t('ministries.create')}</span>
        </button>
      </div>

      {/* Ministries Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {ministries.map(min => (
          <div
            key={min.id}
            className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm hover:shadow-md transition-all space-y-4 flex flex-col justify-between"
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-extrabold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-blue-900/10 text-blue-900 dark:bg-amber-400/10 dark:text-amber-300 border border-blue-900/20 dark:border-amber-400/20">
                  {min.category}
                </span>
                <span className="text-xs font-bold text-amber-600 dark:text-amber-400 flex items-center gap-1">
                  <Users className="w-3.5 h-3.5" /> {min.memberCount} {t('ministries.members')}
                </span>
              </div>

              <h3 className="text-base font-extrabold text-slate-900 dark:text-white">
                {min.name}
              </h3>

              <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                {min.description}
              </p>
            </div>

            <div className="pt-3 border-t border-slate-100 dark:border-slate-800 space-y-2 text-xs">
              <div className="flex items-center justify-between text-slate-500">
                <span>{t('ministries.leader')}</span>
                <span className="font-bold text-slate-900 dark:text-slate-200">{min.leaderName}</span>
              </div>
              <div className="flex items-center justify-between text-slate-500">
                <span>{t('ministries.meeting')}</span>
                <span className="font-semibold text-blue-900 dark:text-amber-400">{min.meetingDay}</span>
              </div>
              <div className="flex items-center justify-between text-slate-500">
                <span>{t('ministries.annualBudget')}</span>
                <span className="font-black text-emerald-600">{min.budgetFCFA.toLocaleString('fr-FR')} FCFA</span>
              </div>
            </div>

          </div>
        ))}
      </div>

      {/* Add Ministry Modal */}
      {isAddModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/75 backdrop-blur-sm">
          <div className="w-full max-w-md bg-white dark:bg-slate-900 rounded-3xl p-6 space-y-4 border border-slate-200 dark:border-slate-800">
            <h3 className="text-base font-bold text-slate-900 dark:text-white">{t('ministries.createNew')}</h3>
            <form onSubmit={handleCreateSubmit} className="space-y-3">
              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">{t('ministries.name')}</label>
                <input
                  type="text"
                  value={name}
                  onChange={e => setName(e.target.value)}
                  placeholder={t('ministries.namePlaceholder')}
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs text-slate-900 dark:text-white"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">{t('ministries.category')}</label>
                <select
                  value={category}
                  onChange={e => setCategory(e.target.value as any)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs text-slate-900 dark:text-white"
                >
                  <option value="Jeunesse">Jeunesse</option>
                  <option value="Femmes">Femmes</option>
                  <option value="Hommes">Hommes</option>
                  <option value="Enfants">Enfants</option>
                  <option value="Diaconat">Diaconat</option>
                  <option value="Anciens">Anciens</option>
                  <option value="Évangélisation">Évangélisation</option>
                  <option value="Intercession">Intercession</option>
                  <option value="Accueil">Accueil</option>
                  <option value="Média">Média</option>
                  <option value="Louange">Louange</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">{t('ministries.mainLeader')}</label>
                <input
                  type="text"
                  value={leaderName}
                  onChange={e => setLeaderName(e.target.value)}
                  placeholder="Diacre Stéphane Kouadio"
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs text-slate-900 dark:text-white"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">{t('ministries.meetingDayTime')}</label>
                <input
                  type="text"
                  value={meetingDay}
                  onChange={e => setMeetingDay(e.target.value)}
                  placeholder="Vendredi 18h00"
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs text-slate-900 dark:text-white"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">{t('ministries.annualBudgetFcfa')}</label>
                <input
                  type="number"
                  value={budgetFCFA}
                  onChange={e => setBudgetFCFA(Number(e.target.value))}
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs text-slate-900 dark:text-white"
                />
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setIsAddModalOpen(false)}
                  className="px-4 py-2 rounded-xl border text-xs font-bold"
                >
                  {t('ministries.cancel')}
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-blue-900 text-amber-400 font-bold text-xs"
                >
                  {t('ministries.validate')}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};
