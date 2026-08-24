import React from 'react';
import { useApp } from '../../context/AppContext';
import {
  Users,
  Wallet,
  Calendar,
  Sparkles,
  TrendingUp,
  Cake,
  Music,
  Tv,
  MessageSquare,
  ArrowUpRight,
  ShieldCheck,
  CheckCircle2,
  Clock,
  Plus,
} from 'lucide-react';

export const DashboardView: React.FC = () => {
  const { activeChurch, members, transactions, events, choirs, setActiveView, addToast, t } = useApp();

 
  if (!activeChurch) {
    return (
      <div className="flex items-center justify-center h-64">
        <p className="text-sm text-slate-400">Chargement de votre église...</p>
      </div>
    );
  }

  const totalMembers = members.length > 0 ? members.length : activeChurch.membersCount;
  const recentTransactions = transactions.slice(0, 4);
  const upcomingEvents = events.slice(0, 2);

  // --- Statistiques calculées à partir des VRAIES données de l'église ---
  const baptizedCount = members.filter(m => m.baptismStatus === 'Baptisé').length;
  const baptizedPercent = totalMembers > 0 ? Math.round((baptizedCount / totalMembers) * 100) : 0;

  const now = new Date();
  const newThisMonth = members.filter(m => {
    if (!m.joinDate) return false;
    const d = new Date(m.joinDate);
    return d.getMonth() === now.getMonth() && d.getFullYear() === now.getFullYear();
  }).length;

  const incomeTx = transactions.filter(t => t.type !== 'expense');
  const totalIncome = incomeTx.reduce((sum, t) => sum + t.amount, 0);
  const mobileMoneyIncome = incomeTx
    .filter(t => ['Orange Money', 'MTN MoMo', 'Wave'].includes(t.paymentMethod))
    .reduce((sum, t) => sum + t.amount, 0);
  const mobileMoneyPercent = totalIncome > 0 ? Math.round((mobileMoneyIncome / totalIncome) * 100) : 0;

  const totalSingers = choirs.reduce((sum, c) => sum + (c.singersCount || 0), 0);
  const nextRehearsal = choirs
    .map(c => c.nextRehearsal)
    .filter(Boolean)
    .sort()[0];

  // Anniversaires dans les 7 prochains jours, calculés à partir des vrais membres
  const upcomingBirthdays = members
    .filter(m => m.birthDate)
    .map(m => {
      const bd = new Date(m.birthDate);
      const thisYearBd = new Date(now.getFullYear(), bd.getMonth(), bd.getDate());
      let diffDays = Math.ceil((thisYearBd.getTime() - new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime()) / 86400000);
      if (diffDays < 0) diffDays += 365;
      return { member: m, diffDays, thisYearBd };
    })
    .filter(x => x.diffDays <= 7)
    .sort((a, b) => a.diffDays - b.diffDays)
    .slice(0, 3);

  // Évolution financière mensuelle réelle (6 derniers mois, dîmes vs offrandes)
  const monthLabels = ['Jan', 'Fév', 'Mar', 'Avr', 'Mai', 'Juin', 'Juil', 'Août', 'Sep', 'Oct', 'Nov', 'Déc'];
  const last6Months = Array.from({ length: 6 }, (_, i) => {
    const d = new Date(now.getFullYear(), now.getMonth() - (5 - i), 1);
    return { year: d.getFullYear(), month: d.getMonth(), label: monthLabels[d.getMonth()] };
  });
  const monthlyChartData = last6Months.map(({ year, month, label }) => {
    const monthTx = transactions.filter(t => {
      const d = new Date(t.date);
      return d.getFullYear() === year && d.getMonth() === month;
    });
    const dimes = monthTx.filter(t => t.type === 'tithe').reduce((s, t) => s + t.amount, 0);
    const offrandes = monthTx.filter(t => t.type === 'offering').reduce((s, t) => s + t.amount, 0);
    return { month: label, dimes, offrandes };
  });
  const maxChartValue = Math.max(1, ...monthlyChartData.flatMap(m => [m.dimes, m.offrandes]));
  const hasAnyFinanceData = transactions.length > 0;

  return (
    <div className="space-y-6 animate-fade-in">
      
      {/* Top Banner / Welcome Card */}
      <div className="p-6 rounded-3xl bg-gradient-to-r from-blue-950 via-blue-900 to-slate-900 text-white shadow-xl relative overflow-hidden border border-blue-800">
        <div className="absolute right-0 top-0 w-96 h-full bg-gradient-to-l from-amber-500/10 via-amber-400/5 to-transparent blur-2xl pointer-events-none" />

        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 relative z-10">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className="px-2.5 py-0.5 rounded-full bg-amber-400/20 text-amber-300 text-[10px] font-extrabold tracking-wider uppercase border border-amber-400/30">
                {t('dashboard.liveBadge')}
              </span>
              <span className="text-xs text-slate-300">• {activeChurch.city}, {activeChurch.country}</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-black text-white">
              {activeChurch.name}
            </h1>
            <p className="text-xs text-slate-300 font-medium">
              {t('dashboard.welcome')} <span className="text-amber-300 font-bold">{activeChurch.pastorName}</span>. {t('dashboard.welcomeSuffix')}
            </p>
          </div>

          <div className="flex items-center gap-2.5 shrink-0">
            <button
              onClick={() => setActiveView('ai')}
              className="px-4 py-2.5 rounded-2xl bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-500 hover:to-amber-600 text-slate-950 font-black text-xs shadow-lg transition-all flex items-center gap-2"
            >
              <Sparkles className="w-4 h-4" />
              <span>{t('dashboard.aiPreach')}</span>
            </button>
            <button
              onClick={() => setActiveView('members')}
              className="px-4 py-2.5 rounded-2xl bg-white/10 hover:bg-white/20 text-white font-bold text-xs border border-white/20 transition-all flex items-center gap-1.5"
            >
              <Plus className="w-4 h-4 text-amber-400" />
              <span>{t('dashboard.newMember')}</span>
            </button>
          </div>
        </div>
      </div>

      {/* KPI Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        
        {/* KPI 1 */}
        <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm hover:shadow-md transition-all space-y-3">
          <div className="flex items-center justify-between text-xs font-bold text-slate-500">
            <span>{t('dashboard.totalMembers')}</span>
            <div className="w-8 h-8 rounded-xl bg-blue-50 dark:bg-slate-800 flex items-center justify-center text-blue-900 dark:text-amber-400">
              <Users className="w-4 h-4" />
            </div>
          </div>
          <div className="flex items-baseline justify-between">
            <span className="text-3xl font-black text-slate-900 dark:text-white">{totalMembers.toLocaleString()}</span>
            {newThisMonth > 0 && (
              <span className="text-xs font-bold text-emerald-500 flex items-center gap-0.5">
                <TrendingUp className="w-3.5 h-3.5" /> +{newThisMonth} {t('dashboard.newThisMonth')}
              </span>
            )}
          </div>
          <p className="text-[11px] text-slate-500 dark:text-slate-400">
            {totalMembers > 0
              ? `${baptizedPercent}${t('dashboard.baptizedStat')} ${newThisMonth} ${newThisMonth > 1 ? t('dashboard.newStatPlural') : t('dashboard.newStat')}`
              : t('dashboard.addFirstMember')}
          </p>
        </div>

        {/* KPI 2 */}
        <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm hover:shadow-md transition-all space-y-3">
          <div className="flex items-center justify-between text-xs font-bold text-slate-500">
            <span>{t('dashboard.attendanceRate')}</span>
            <div className="w-8 h-8 rounded-xl bg-emerald-50 dark:bg-slate-800 flex items-center justify-center text-emerald-600 dark:text-emerald-400">
              <CheckCircle2 className="w-4 h-4" />
            </div>
          </div>
          <div className="flex items-baseline justify-between">
            <span className="text-3xl font-black text-slate-300 dark:text-slate-600">—</span>
          </div>
          <p className="text-[11px] text-slate-500 dark:text-slate-400">
            {t('dashboard.attendanceComingSoon')}
          </p>
        </div>

        {/* KPI 3 */}
        <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm hover:shadow-md transition-all space-y-3">
          <div className="flex items-center justify-between text-xs font-bold text-slate-500">
            <span>{t('dashboard.financialRevenue')}</span>
            <div className="w-8 h-8 rounded-xl bg-amber-50 dark:bg-slate-800 flex items-center justify-center text-amber-600 dark:text-amber-400">
              <Wallet className="w-4 h-4" />
            </div>
          </div>
          <div className="flex items-baseline justify-between">
            <span className="text-2xl font-black text-slate-900 dark:text-white">
              {activeChurch.monthlyRevenue.toLocaleString('fr-FR')} {activeChurch.currency}
            </span>
          </div>
          <p className="text-[11px] text-amber-600 dark:text-amber-400 font-bold">
            {hasAnyFinanceData ? `${mobileMoneyPercent}${t('dashboard.viaMobileMoney')}` : t('dashboard.noTransactionRecorded')}
          </p>
        </div>

        {/* KPI 4 */}
        <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm hover:shadow-md transition-all space-y-3">
          <div className="flex items-center justify-between text-xs font-bold text-slate-500">
            <span>{t('dashboard.choirsGroups')}</span>
            <div className="w-8 h-8 rounded-xl bg-purple-50 dark:bg-slate-800 flex items-center justify-center text-purple-600 dark:text-purple-400">
              <Music className="w-4 h-4" />
            </div>
          </div>
          <div className="flex items-baseline justify-between">
            <span className="text-3xl font-black text-slate-900 dark:text-white">{choirs.length}</span>
            {totalSingers > 0 && (
              <span className="text-xs font-bold text-purple-600 dark:text-purple-400">{totalSingers} {t('dashboard.artists')}</span>
            )}
          </div>
          <p className="text-[11px] text-slate-500 dark:text-slate-400">
            {nextRehearsal ? `${t('dashboard.nextRehearsal')} ${new Date(nextRehearsal).toLocaleDateString('fr-FR', { weekday: 'long', hour: '2-digit', minute: '2-digit' })}` : t('dashboard.noChoirYet')}
          </p>
        </div>

      </div>

      {/* Main Charts & Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Financial Trends Chart & Attendance breakdown (2 cols) */}
        <div className="lg:col-span-2 space-y-6">
          
          {/* Financial Chart Box */}
          <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
              <div>
                <h3 className="text-sm font-extrabold text-slate-900 dark:text-white">
                  {t('dashboard.financialEvolution')}
                </h3>
                <p className="text-[11px] text-slate-500">{t('dashboard.amountsIn')} {activeChurch.currency}</p>
              </div>
              <button
                onClick={() => setActiveView('finances')}
                className="text-xs font-bold text-blue-900 dark:text-amber-400 flex items-center gap-1 hover:underline"
              >
                {t('dashboard.seeAll')}
              </button>
            </div>

            {/* Custom SVG Bar Chart */}
            {hasAnyFinanceData ? (
              <div className="h-52 flex items-end justify-between gap-3 pt-6 px-2">
                {monthlyChartData.map((bar, i) => (
                  <div key={i} className="flex-1 flex flex-col items-center gap-2 group cursor-pointer">
                    <div className="w-full flex items-end justify-center gap-1.5 h-40">
                      <div
                        style={{ height: `${Math.max(2, (bar.dimes / maxChartValue) * 100)}%` }}
                        className="w-4 rounded-t-lg bg-blue-900 dark:bg-blue-600 group-hover:brightness-125 transition-all"
                        title={`${t('dashboard.tithes')} ${bar.dimes.toLocaleString('fr-FR')} ${activeChurch.currency}`}
                      />
                      <div
                        style={{ height: `${Math.max(2, (bar.offrandes / maxChartValue) * 100)}%` }}
                        className="w-4 rounded-t-lg bg-amber-500 group-hover:brightness-125 transition-all"
                        title={`${t('dashboard.offerings')} ${bar.offrandes.toLocaleString('fr-FR')} ${activeChurch.currency}`}
                      />
                    </div>
                    <span className="text-[11px] font-bold text-slate-600 dark:text-slate-400">{bar.month}</span>
                  </div>
                ))}
              </div>
            ) : (
              <div className="h-52 flex flex-col items-center justify-center gap-2 text-center px-4">
                <Wallet className="w-8 h-8 text-slate-300 dark:text-slate-700" />
                <p className="text-xs text-slate-400 dark:text-slate-500">
                  {t('dashboard.noTransactionYet')}<br />{t('dashboard.chartWillAppear')}
                </p>
              </div>
            )}

            <div className="flex items-center justify-center gap-6 pt-3 border-t border-slate-100 dark:border-slate-800 text-xs font-semibold">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-md bg-blue-900 dark:bg-blue-600" />
                <span className="text-slate-700 dark:text-slate-300">{t('dashboard.tithesLegend')}</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-md bg-amber-500" />
                <span className="text-slate-700 dark:text-slate-300">{t('dashboard.offeringsLegend')}</span>
              </div>
            </div>
          </div>

          {/* Recent Financial Transactions */}
          <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
              <h3 className="text-sm font-extrabold text-slate-900 dark:text-white">{t('dashboard.recentTransactions')}</h3>
              <button
                onClick={() => setActiveView('finances')}
                className="text-xs font-bold text-blue-900 dark:text-amber-400 hover:underline"
              >
                {t('dashboard.manageFinances')}
              </button>
            </div>

            <div className="divide-y divide-slate-100 dark:border-slate-800">
              {recentTransactions.length === 0 && (
                <p className="text-xs text-slate-400 dark:text-slate-500 py-4 text-center">
                  {t('dashboard.noTransactionForNow')}
                </p>
              )}
              {recentTransactions.map(tx => (
                <div key={tx.id} className="py-3 flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <div className={`w-9 h-9 rounded-xl flex items-center justify-center font-bold text-xs ${
                      tx.type === 'expense' ? 'bg-rose-100 text-rose-600' : 'bg-emerald-100 text-emerald-700'
                    }`}>
                      {tx.type === 'expense' ? '-' : '+'}
                    </div>
                    <div>
                      <p className="text-xs font-bold text-slate-900 dark:text-white">{tx.donorName || tx.category}</p>
                      <p className="text-[10px] text-slate-500">{tx.paymentMethod} • {tx.date}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <span className={`text-xs font-extrabold ${tx.type === 'expense' ? 'text-rose-600' : 'text-emerald-600'}`}>
                      {tx.type === 'expense' ? '-' : '+'}{tx.amount.toLocaleString('fr-FR')} {tx.currency}
                    </span>
                    <p className="text-[9px] text-slate-400 font-mono">{tx.reference}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* Sidebar Widgets (1 col) */}
        <div className="space-y-6">
          
          {/* Birthdays Alert Widget */}
          <div className="p-5 rounded-3xl bg-gradient-to-br from-amber-500/10 via-amber-400/5 to-transparent border border-amber-500/30 space-y-4">
            <div className="flex items-center gap-2 text-amber-600 dark:text-amber-400 font-extrabold text-xs">
              <Cake className="w-4 h-4" />
              <span>{t('dashboard.birthdaysOfWeek')}</span>
            </div>

            <div className="space-y-3">
              {upcomingBirthdays.length === 0 && (
                <p className="text-xs text-slate-500 dark:text-slate-400 text-center py-2">
                  {t('dashboard.noBirthday7Days')}
                </p>
              )}
              {upcomingBirthdays.map(({ member, diffDays, thisYearBd }) => (
                <div key={member.id} className="p-3 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <img
                      src={member.photo || 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100'}
                      alt={`${member.firstName} ${member.lastName}`}
                      className="w-8 h-8 rounded-full object-cover"
                    />
                    <div>
                      <p className="text-xs font-bold text-slate-900 dark:text-white">{member.firstName} {member.lastName}</p>
                      <p className="text-[10px] text-slate-500">
                        {thisYearBd.toLocaleDateString('fr-FR', { day: 'numeric', month: 'long' })}
                        {diffDays === 0 ? ` ${t('dashboard.today')}` : diffDays === 1 ? ` ${t('dashboard.tomorrow')}` : ` ${t('dashboard.inDays').replace('{n}', String(diffDays))}`}
                      </p>
                    </div>
                  </div>
                  <button
                    onClick={() => addToast(`${t('dashboard.birthdayToastPrefix')} ${member.firstName}.`, 'success')}
                    className="p-1.5 rounded-lg bg-emerald-500 text-white hover:bg-emerald-600 transition-colors"
                    title={t('dashboard.wishWhatsapp')}
                  >
                    <MessageSquare className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Upcoming Events Ticker Widget */}
          <div className="p-5 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-2">
              <h3 className="text-xs font-extrabold text-slate-900 dark:text-white flex items-center gap-1.5">
                <Calendar className="w-4 h-4 text-amber-500" /> {t('dashboard.upcomingEvents')}
              </h3>
              <button
                onClick={() => setActiveView('events')}
                className="text-[11px] text-blue-900 dark:text-amber-400 font-bold hover:underline"
              >
                {t('dashboard.ticketing')}
              </button>
            </div>

            <div className="space-y-3">
              {upcomingEvents.length === 0 && (
                <p className="text-xs text-slate-400 dark:text-slate-500 text-center py-2">
                  {t('dashboard.noEventPlanned')}
                </p>
              )}
              {upcomingEvents.map(evt => (
                <div key={evt.id} className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700/60 space-y-2">
                  <span className="text-[9px] font-bold px-2 py-0.5 rounded-md bg-amber-500/20 text-amber-600 dark:text-amber-400">
                    {evt.category}
                  </span>
                  <h4 className="text-xs font-bold text-slate-900 dark:text-white line-clamp-1">{evt.title}</h4>
                  <div className="flex items-center justify-between text-[10px] text-slate-500">
                    <span className="flex items-center gap-1">
                      <Clock className="w-3 h-3 text-amber-500" />
                      {new Date(evt.startDate).toLocaleDateString('fr-FR', { day: 'numeric', month: 'short' })}
                    </span>
                    <span className="font-bold text-slate-700 dark:text-slate-300">
                      {evt.registeredCount} / {evt.maxCapacity} {t('dashboard.registered')}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Live Stream Quick Card */}
          <div className="p-5 rounded-3xl bg-gradient-to-br from-rose-950 via-slate-900 to-slate-950 text-white border border-rose-900/40 space-y-3">
            <div className="flex items-center justify-between">
              <span className="px-2 py-0.5 rounded-full bg-rose-500 text-white text-[10px] font-bold animate-pulse">
                {t('dashboard.liveStreamingBadge')}
              </span>
              <Tv className="w-4 h-4 text-rose-400" />
            </div>
            <h4 className="text-xs font-bold text-white">{t('dashboard.nextSundayService')}</h4>
            <p className="text-[11px] text-slate-300">{t('dashboard.hdRadioStream')}</p>
            <button
              onClick={() => setActiveView('streaming')}
              className="w-full py-2 rounded-xl bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs shadow transition-all"
            >
              {t('dashboard.launchLiveControl')}
            </button>
          </div>

        </div>

      </div>

    </div>
  );
};
