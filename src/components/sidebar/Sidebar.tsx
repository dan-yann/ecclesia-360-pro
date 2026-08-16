import React from 'react';
import { useApp, ActiveView } from '../../context/AppContext';
import {
  LayoutDashboard,
  Users,
  Music,
  HeartHandshake,
  Wallet,
  Calendar,
  Tv,
  BookOpen,
  Sparkles,
  FileText,
  GraduationCap,
  Send,
  Smartphone,
  ShieldAlert,
  Home,
  ChevronRight,
} from 'lucide-react';

interface NavItem {
  id: ActiveView;
  label: string;
  icon: React.ElementType;
  badge?: string;
  badgeColor?: string;
  roleOnly?: 'super_admin' | 'church_admin' | 'member';
}

export const Sidebar: React.FC = () => {
  const { role, activeView, setActiveView, isMobileMenuOpen, setIsMobileMenuOpen, t } = useApp();

  const navItems: NavItem[] = [
    { id: 'landing', label: t('sidebar.landing'), icon: Home },
    { id: 'dashboard', label: t('sidebar.dashboard'), icon: LayoutDashboard },
    { id: 'members', label: t('sidebar.members'), icon: Users, badge: 'QR Code' },
    { id: 'choirs', label: t('sidebar.choirs'), icon: Music, badge: 'Musique' },
    { id: 'ministries', label: t('sidebar.ministries'), icon: HeartHandshake },
    { id: 'finances', label: t('sidebar.finances'), icon: Wallet, badge: 'Orange/MTN', badgeColor: 'bg-amber-500/20 text-amber-600 dark:text-amber-400' },
    { id: 'events', label: t('sidebar.events'), icon: Calendar },
    { id: 'streaming', label: t('sidebar.streaming'), icon: Tv, badge: 'LIVE', badgeColor: 'bg-rose-500/20 text-rose-600 dark:text-rose-400' },
    { id: 'bible', label: t('sidebar.bible'), icon: BookOpen },
    { id: 'ai', label: t('sidebar.ai'), icon: Sparkles, badge: 'Gemini', badgeColor: 'bg-purple-500/20 text-purple-600 dark:text-purple-300' },
    { id: 'documents', label: t('sidebar.documents'), icon: FileText, badge: 'PDF' },
    { id: 'academy', label: t('sidebar.academy'), icon: GraduationCap },
    { id: 'notifications', label: t('sidebar.notifications'), icon: Send, badge: 'WhatsApp' },
    { id: 'mobileapi', label: t('sidebar.mobileapi'), icon: Smartphone },
    { id: 'superadmin', label: t('sidebar.superadmin'), icon: ShieldAlert, badge: 'Multi-Tenant', badgeColor: 'bg-blue-900 text-amber-400 font-bold' },
  ];

  const handleNavClick = (view: ActiveView) => {
    setActiveView(view);
    setIsMobileMenuOpen(false);
  };

  return (
    <>
      {/* Mobile Backdrop Overlay */}
      {isMobileMenuOpen && (
        <div
          onClick={() => setIsMobileMenuOpen(false)}
          className="fixed inset-0 z-40 bg-slate-900/60 backdrop-blur-sm lg:hidden"
        />
      )}

      {/* Sidebar Drawer */}
      <aside
        className={`fixed lg:sticky top-16 left-0 z-40 h-[calc(100vh-4rem)] w-64 bg-white dark:bg-slate-900 border-r border-slate-200 dark:border-slate-800 transition-transform duration-300 ease-in-out flex flex-col justify-between overflow-y-auto ${
          isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        }`}
      >
        <div className="px-3 py-4 space-y-1">
          <div className="px-3 pb-2 text-[10px] font-extrabold text-slate-400 uppercase tracking-wider">
            {t('sidebar.menuTitle')}
          </div>

          {navItems.map(item => {
            const Icon = item.icon;
            const isActive = activeView === item.id;

            return (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-xs font-semibold transition-all group ${
                  isActive
                    ? 'bg-blue-900 text-white shadow-md shadow-blue-900/20 font-bold'
                    : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-blue-900 dark:hover:text-amber-400'
                }`}
              >
                <div className="flex items-center gap-2.5 truncate">
                  <Icon
                    className={`w-4 h-4 shrink-0 transition-colors ${
                      isActive ? 'text-amber-400' : 'text-slate-500 group-hover:text-blue-900 dark:group-hover:text-amber-400'
                    }`}
                  />
                  <span className="truncate">{item.label}</span>
                </div>

                <div className="flex items-center gap-1">
                  {item.badge && (
                    <span
                      className={`text-[9px] font-bold px-1.5 py-0.5 rounded-full ${
                        item.badgeColor || 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400'
                      }`}
                    >
                      {item.badge}
                    </span>
                  )}
                  {isActive && <ChevronRight className="w-3.5 h-3.5 text-amber-400" />}
                </div>
              </button>
            );
          })}
        </div>

        {/* Sidebar Footer Badge */}
        <div className="p-4 border-t border-slate-100 dark:border-slate-800 m-3 rounded-2xl bg-gradient-to-br from-blue-950 via-blue-900 to-slate-900 text-white">
          <div className="flex items-center gap-2 mb-1.5">
            <div className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
            <span className="text-[11px] font-bold text-amber-300">{t('sidebar.footerTitle')}</span>
          </div>
          <p className="text-[10px] text-slate-300 leading-relaxed">
            {t('sidebar.footerText')}
          </p>
        </div>
      </aside>
    </>
  );
};
