import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { UserRole } from '../../types';
import { ThemeToggle } from '../common/ThemeToggle';
import { LanguageSelector } from '../common/LanguageSelector';
import {
  Church as ChurchIcon,
  ShieldCheck,
  User,
  Crown,
  ChevronDown,
  Menu,
  Sparkles,
  Plus,
  LogIn,
  Search,
} from 'lucide-react';

export const Header: React.FC = () => {
  const {
    role,
    setRole,
    session,
    signOut,
    activeView,
    setActiveView,
    churches,
    activeChurch,
    setActiveChurch,
    setAuthModalOpen,
    isMobileMenuOpen,
    setIsMobileMenuOpen,
    t,
  } = useApp();

  const [isTenantDropdownOpen, setIsTenantDropdownOpen] = useState(false);
  const [isRoleDropdownOpen, setIsRoleDropdownOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 w-full bg-white/95 dark:bg-slate-900/95 backdrop-blur-md border-b border-gray-200 dark:border-slate-800 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 gap-4">
          
          {/* Brand Logo & Mobile Toggle */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="lg:hidden p-2 rounded-lg text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-slate-800"
            >
              <Menu className="w-6 h-6" />
            </button>

            <div
              onClick={() => setActiveView('landing')}
              className="flex items-center gap-2.5 cursor-pointer group"
            >
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-blue-900 via-blue-800 to-amber-500 p-0.5 shadow-md group-hover:shadow-blue-500/20 transition-all">
                <div className="w-full h-full bg-blue-950 rounded-[10px] flex items-center justify-center">
                  <ChurchIcon className="w-5 h-5 text-amber-400" />
                </div>
              </div>
              <div className="flex flex-col">
                <div className="flex items-center gap-1.5">
                  <span className="text-xl font-extrabold tracking-tight bg-gradient-to-r from-blue-900 via-blue-700 to-amber-500 dark:from-white dark:via-blue-200 dark:to-amber-400 bg-clip-text text-transparent">
                    Ecclesia<span className="text-amber-500">360</span>
                  </span>
                  <span className="text-[10px] font-bold px-1.5 py-0.5 rounded-full bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-500/20">
                    SaaS AFRIQUE
                  </span>
                </div>
                <span className="text-[10px] text-gray-500 dark:text-gray-400 font-medium">
                  {t('nav.tagline')}
                </span>
              </div>
            </div>
          </div>

          {/* Tenant Switcher & Role Selector (Desktop) */}
          <div className="hidden md:flex items-center gap-3">
            
            {/* Active Church Tenant Selector */}
            {activeChurch && (
            <div className="relative">
              <button
                onClick={() => setIsTenantDropdownOpen(!isTenantDropdownOpen)}
                className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-100 text-xs font-semibold border border-slate-200 dark:border-slate-700 transition-all"
              >
                <img
                  src={activeChurch.logo}
                  alt={activeChurch.name}
                  className="w-5 h-5 rounded-full object-cover border border-amber-400/40"
                />
                <span className="max-w-[150px] truncate">{activeChurch.name}</span>
                <span className="px-1.5 py-0.5 text-[9px] rounded bg-amber-500/20 text-amber-700 dark:text-amber-300">
                  {activeChurch.countryCode}
                </span>
                <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
              </button>

              {isTenantDropdownOpen && (
                <div
                  onMouseLeave={() => setIsTenantDropdownOpen(false)}
                  className="absolute left-0 mt-2 w-72 rounded-2xl bg-white dark:bg-slate-900 shadow-2xl border border-slate-200 dark:border-slate-800 py-2 z-50 animate-slide-up"
                >
                  <div className="px-3 py-2 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between">
                    <span className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                      Églises enregistrées
                    </span>
                    <button
                      onClick={() => {
                        setIsTenantDropdownOpen(false);
                        setActiveView('superadmin');
                      }}
                      className="text-[11px] text-blue-600 dark:text-blue-400 font-medium flex items-center gap-1 hover:underline"
                    >
                      <Plus className="w-3 h-3" /> Créer
                    </button>
                  </div>
                  <div className="max-h-56 overflow-y-auto py-1">
                    {churches.map(c => (
                      <button
                        key={c.id}
                        onClick={() => {
                          setActiveChurch(c);
                          setIsTenantDropdownOpen(false);
                        }}
                        className={`w-full px-3 py-2 flex items-center justify-between text-left hover:bg-blue-50 dark:hover:bg-slate-800 transition-colors ${
                          activeChurch.id === c.id ? 'bg-blue-50/70 dark:bg-slate-800/80 font-semibold' : ''
                        }`}
                      >
                        <div className="flex items-center gap-2.5 truncate">
                          <img src={c.logo} alt={c.name} className="w-7 h-7 rounded-full object-cover" />
                          <div className="truncate">
                            <p className="text-xs text-slate-900 dark:text-slate-100 font-medium truncate">{c.name}</p>
                            <p className="text-[10px] text-slate-500">{c.city}, {c.country}</p>
                          </div>
                        </div>
                        <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-blue-900 text-amber-400">
                          {c.membersCount} mem.
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
            )}

            {/* Quick Access Role Switcher */}
            <div className="relative">
              <button
                onClick={() => setIsRoleDropdownOpen(!isRoleDropdownOpen)}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-gradient-to-r from-blue-900 to-blue-800 text-amber-300 text-xs font-bold shadow-sm hover:brightness-110 transition-all border border-blue-700/50"
              >
                {role === 'super_admin' && <Crown className="w-3.5 h-3.5 text-amber-400" />}
                {role === 'church_admin' && <ShieldCheck className="w-3.5 h-3.5 text-blue-300" />}
                {role === 'member' && <User className="w-3.5 h-3.5 text-emerald-300" />}
                <span>
                  {role === 'super_admin' ? 'Super Admin' : role === 'church_admin' ? 'Admin Église' : 'Espace Membre'}
                </span>
                <ChevronDown className="w-3.5 h-3.5 text-amber-300/70" />
              </button>

              {isRoleDropdownOpen && (
                <div
                  onMouseLeave={() => setIsRoleDropdownOpen(false)}
                  className="absolute right-0 mt-2 w-56 rounded-2xl bg-white dark:bg-slate-900 shadow-2xl border border-slate-200 dark:border-slate-800 py-2 z-50 animate-slide-up"
                >
                  <div className="px-3 py-1.5 text-[11px] font-bold text-slate-400 uppercase">
                    Mode Démo - Niveau d'accès
                  </div>
                  <button
                    onClick={() => {
                      setRole('super_admin');
                      setActiveView('superadmin');
                      setIsRoleDropdownOpen(false);
                    }}
                    className="w-full px-3 py-2 flex items-center gap-2 text-xs font-medium text-slate-700 dark:text-slate-200 hover:bg-amber-500/10 hover:text-amber-600 transition-colors"
                  >
                    <Crown className="w-4 h-4 text-amber-500" />
                    <div className="text-left">
                      <p className="font-bold">Super Administrateur</p>
                      <p className="text-[10px] text-slate-400">Gestion multi-églises SaaS</p>
                    </div>
                  </button>
                  <button
                    onClick={() => {
                      setRole('church_admin');
                      setActiveView('dashboard');
                      setIsRoleDropdownOpen(false);
                    }}
                    className="w-full px-3 py-2 flex items-center gap-2 text-xs font-medium text-slate-700 dark:text-slate-200 hover:bg-blue-500/10 hover:text-blue-600 transition-colors"
                  >
                    <ShieldCheck className="w-4 h-4 text-blue-600" />
                    <div className="text-left">
                      <p className="font-bold">Administrateur d'Église</p>
                      <p className="text-[10px] text-slate-400">Pasteur / Secrétaire / Trésorier</p>
                    </div>
                  </button>
                  <button
                    onClick={() => {
                      setRole('member');
                      setActiveView('members');
                      setIsRoleDropdownOpen(false);
                    }}
                    className="w-full px-3 py-2 flex items-center gap-2 text-xs font-medium text-slate-700 dark:text-slate-200 hover:bg-emerald-500/10 hover:text-emerald-600 transition-colors"
                  >
                    <User className="w-4 h-4 text-emerald-500" />
                    <div className="text-left">
                      <p className="font-bold">Espace Membre</p>
                      <p className="text-[10px] text-slate-400">Carte numérique, Dons, Bible</p>
                    </div>
                  </button>
                </div>
              )}
            </div>

          </div>

          {/* Quick AI Trigger & User Controls */}
          <div className="flex items-center gap-2.5">
            <button
              onClick={() => setActiveView('ai')}
              className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-slate-950 font-extrabold text-xs shadow-md transition-all animate-pulse-subtle"
            >
              <Sparkles className="w-4 h-4" />
              <span>{t('nav.aiAssistant')}</span>
            </button>

            <LanguageSelector />
            <ThemeToggle />

            {session ? (
              <button
                onClick={() => signOut()}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 text-xs font-semibold shadow-sm transition-all"
              >
                <LogIn className="w-3.5 h-3.5 rotate-180" />
                <span className="hidden sm:inline">{t('nav.logout')}</span>
              </button>
            ) : (
              <button
                onClick={() => setAuthModalOpen(true)}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-blue-900 hover:bg-blue-950 text-white text-xs font-semibold shadow-sm transition-all"
              >
                <LogIn className="w-3.5 h-3.5 text-amber-400" />
                <span className="hidden sm:inline">{t('nav.login')}</span>
              </button>
            )}
          </div>

        </div>
      </div>
    </header>
  );
};
