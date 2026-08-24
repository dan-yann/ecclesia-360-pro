import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import {
  Church,
  Sparkles,
  Users,
  Wallet,
  Music,
  Tv,
  BookOpen,
  CheckCircle,
  ArrowRight,
  ShieldCheck,
  Play,
  Smartphone,
  ChevronDown,
  Globe,
  MessageSquare,
  Lock,
} from 'lucide-react';

export const LandingPage: React.FC = () => {
   const { setActiveView, setAuthModalOpen, session, t } = useApp();
  const [currency, setCurrency] = useState<'FCFA' | 'EUR' | 'USD'>('FCFA');

  const goToDashboard = () => {
    if (session) {
      goToDashboard;
    } else {
      setAuthModalOpen(true);
    }
  };
  const [currency, setCurrency] = useState<'FCFA' | 'EUR' | 'USD'>('FCFA');

  // Taux indicatifs — le FCFA (XOF/XAF) est arrimé à taux fixe à l'euro (1€ = 655,957 FCFA).
  // Le taux USD est approximatif : à ajuster régulièrement selon le marché.
  const FCFA_TO_EUR = 1 / 655.957;
  const FCFA_TO_USD = 1 / 590; // à mettre à jour selon le taux réel
  const convert = (fcfa: number) => {
    if (currency === 'FCFA') return `${fcfa.toLocaleString('fr-FR')} FCFA`;
    if (currency === 'EUR') return `${Math.round(fcfa * FCFA_TO_EUR)} €`;
    return `$${Math.round(fcfa * FCFA_TO_USD)}`;
  };
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const features = [
    {
      icon: Users,
      title: 'Gestion Intelligente des Membres',
      desc: 'Base de données complète, cartes de membre numériques, QR codes uniques, suivi des baptêmes et ministères.',
    },
    {
      icon: Wallet,
      title: 'Finances & Mobile Money Africain',
      desc: 'Collecte sécurisée des dîmes et offrandes via Orange Money, MTN MoMo, Wave, Visa, Mastercard & Stripe.',
    },
    {
      icon: Music,
      title: 'Gestion des Chorales & Musique',
      desc: 'Répertoire de partitions, répétitions, présences des choristes, fichiers audio MP3 et vidéos de répétitions.',
    },
    {
      icon: Sparkles,
      title: 'IA Pastorale Intégrée (EcclesiaAI)',
      desc: 'Assistant propulsé par Gemini pour rédiger vos sermons, fiches d\'étude biblique, annonces et lettres pastorales.',
    },
    {
      icon: Tv,
      title: 'Diffusion Live & Médiathèque HD',
      desc: 'Streaming vidéo et radio en direct, chat en temps réel, archivage des prédications et téléchargements.',
    },
    {
      icon: BookOpen,
      title: 'Bibliothèque Biblique Multi-versions',
      desc: 'Lecteur biblique (Louis Segond 1910, NIV, KJV) avec recherche instantanée, surlignage et notes d\'étude.',
    },
  ];

  const testimonials = [
    {
      name: 'Rév. Dr. Jean-Baptiste Kouassi',
      church: 'Église Grace Abondante (Abidjan, Côte d\'Ivoire)',
      text: 'Ecclesia360 a révolutionné notre gestion. Le suivi des dîmes par Orange Money et l\'assistant IA pour la préparation des sermons nous font gagner un temps précieux chaque semaine !',
      photo: 'https://images.unsplash.com/photo-1548625149-fc4a29cf7092?w=200&auto=format&fit=crop&q=80',
    },
    {
      name: 'Pasteur Marc-Antoine Mbida',
      church: 'Centre Chrétien Impact (Douala, Cameroun)',
      text: 'La carte de membre à QR code et la gestion des chorales ont totalement réorganisé nos départements. Une plateforme indispensable pour l\'Église africaine moderne.',
      photo: 'https://images.unsplash.com/photo-1438232992991-995b7058bbb3?w=200&auto=format&fit=crop&q=80',
    },
    {
      name: 'Apôtre Moïse Tshilenge',
      church: 'Assemblée de Dieu La Gloire du Maître (Kinshasa, RDC)',
      text: 'Gérer 4 000 membres depuis une seule interface avec un niveau de sécurité maximal et la possibilité de générer des diplômes en 1 clic, c\'est exceptionnel.',
      photo: 'https://images.unsplash.com/photo-1519817650390-64a93db51149?w=200&auto=format&fit=crop&q=80',
    },
  ];

  const faqs = [
    {
      q: 'Est-ce que chaque église a son propre espace sécurisé et indépendant ?',
      a: 'Absolument. Ecclesia360 utilise une architecture SaaS Multi-Tenant hermétique. Votre église possède sa propre base de données, ses propres utilisateurs et ses finances confidentielles.',
    },
    {
      q: 'Quels sont les moyens de paiement acceptés pour les dîmes et offrandes ?',
      a: 'Nous intégrons nativement les solutions de Mobile Money africaines (Orange Money, MTN Mobile Money, Wave, Moov Money) ainsi que Visa, Mastercard, PayPal et Stripe.',
    },
    {
      q: 'Comment fonctionne l\'IA Pastorale intégrée ?',
      a: 'Notre assistant intelligent EcclesiaAI (basé sur le modèle Gemini 3.6 Flash) est entraîné pour comprendre le vocabulaire biblique et vous aider à structurer vos messages, annonces, courriers et fiches de cellules.',
    },
    {
      q: 'Puis-je exporter nos données en Excel ou PDF ?',
      a: 'Oui, toutes vos listes de membres, rapports financiers, reçus de dons et certificats sont exportables en 1 clic au format Excel, CSV ou PDF imprimable.',
    },
  ];

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 font-sans transition-colors">
      
      {/* Dynamic Announcement Banner */}
      <div className="bg-gradient-to-r from-blue-950 via-blue-900 to-amber-600 text-white py-2.5 px-4 text-center text-xs font-semibold flex items-center justify-center gap-2 shadow-inner">
        <Sparkles className="w-4 h-4 text-amber-400 animate-pulse" />
        <span>{t('hero.banner')}</span>
        <button
          onClick={() => goToDashboard}
          className="ml-2 underline font-bold text-amber-300 hover:text-white transition-colors"
        >
          {t('hero.bannerCta')}
        </button>
      </div>

      {/* Hero Section */}
      <section className="relative overflow-hidden pt-12 pb-20 lg:pt-20 lg:pb-32">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-[500px] bg-gradient-to-b from-blue-900/15 via-amber-500/5 to-transparent blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center max-w-4xl mx-auto space-y-6">
            
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-900/10 dark:bg-amber-400/10 border border-blue-900/20 dark:border-amber-400/20 text-blue-900 dark:text-amber-300 text-xs font-bold uppercase tracking-widest shadow-sm">
              <Church className="w-4 h-4 text-amber-500" />
              {t('hero.badge')}
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight leading-[1.1] text-slate-950 dark:text-white">
              {t('hero.title1')} <br />
              <span className="bg-gradient-to-r from-blue-900 via-blue-700 to-amber-500 dark:from-blue-400 dark:via-blue-300 dark:to-amber-400 bg-clip-text text-transparent">
                {t('hero.titleHighlight')}
              </span>
            </h1>

            <p className="text-lg sm:text-xl text-slate-600 dark:text-slate-300 max-w-2xl mx-auto leading-relaxed font-normal">
              {t('hero.subtitle')}
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
              <button
                onClick={() => goToDashboard}
                className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-gradient-to-r from-blue-900 via-blue-800 to-amber-500 hover:from-blue-950 hover:to-amber-600 text-white font-extrabold text-base shadow-xl hover:shadow-2xl hover:scale-[1.02] transition-all flex items-center justify-center gap-3"
              >
                <span>{t('hero.ctaDashboard')}</span>
                <ArrowRight className="w-5 h-5 text-amber-400" />
              </button>

              <button
                onClick={() => setAuthModalOpen(true)}
                className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-white dark:bg-slate-900 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-900 dark:text-white font-bold text-base border border-slate-300 dark:border-slate-700 shadow-md transition-all flex items-center justify-center gap-2"
              >
                <Church className="w-5 h-5 text-blue-900 dark:text-amber-400" />
                <span>{t('hero.ctaPrimary')}</span>
              </button>
            </div>

            {/* Trust Badges — aucune donnée chiffrée publique (nombre d'églises, membres, etc. réservé à l'espace admin) */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-12 border-t border-slate-200 dark:border-slate-800 max-w-3xl mx-auto">
              <div className="flex flex-col items-center text-center gap-1.5">
                <ShieldCheck className="w-5 h-5 text-blue-900 dark:text-amber-400" />
                <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">{t('stats.trust1')}</p>
              </div>
              <div className="flex flex-col items-center text-center gap-1.5">
                <Globe className="w-5 h-5 text-blue-900 dark:text-amber-400" />
                <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">{t('stats.trust2')}</p>
              </div>
              <div className="flex flex-col items-center text-center gap-1.5">
                <MessageSquare className="w-5 h-5 text-blue-900 dark:text-amber-400" />
                <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">{t('stats.trust3')}</p>
              </div>
              <div className="flex flex-col items-center text-center gap-1.5">
                <Lock className="w-5 h-5 text-blue-900 dark:text-amber-400" />
                <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">{t('stats.trust4')}</p>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Interactive App Mockup Preview */}
      <section className="py-12 bg-slate-100 dark:bg-slate-900 border-y border-slate-200 dark:border-slate-800">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-8">
            <span className="text-xs font-bold text-amber-500 uppercase tracking-widest">Aperçu Interactif</span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white mt-1">
              Une Interface Fluide Conçue pour l'Excellence
            </h2>
          </div>

          <div className="rounded-3xl overflow-hidden border border-slate-300 dark:border-slate-700 shadow-2xl bg-white dark:bg-slate-950 p-2 sm:p-4">
            <div className="flex items-center gap-2 pb-3 border-b border-slate-200 dark:border-slate-800 px-2">
              <div className="w-3 h-3 rounded-full bg-rose-500" />
              <div className="w-3 h-3 rounded-full bg-amber-500" />
              <div className="w-3 h-3 rounded-full bg-emerald-500" />
              <span className="text-xs text-slate-400 font-mono ml-2">https://app.ecclesia360.org/dashboard</span>
            </div>

            <div className="p-4 sm:p-6 space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="p-4 rounded-2xl bg-blue-900 text-white space-y-2">
                  <div className="flex justify-between items-center text-xs opacity-80">
                    <span>Membres Actifs</span>
                    <Users className="w-4 h-4 text-amber-400" />
                  </div>
                  <p className="text-3xl font-extrabold">2 450</p>
                  <p className="text-[11px] text-amber-300 font-medium">+12% ce mois-ci</p>
                </div>
                <div className="p-4 rounded-2xl bg-amber-500 text-slate-950 space-y-2">
                  <div className="flex justify-between items-center text-xs font-bold opacity-80">
                    <span>Dîmes & Offrandes</span>
                    <Wallet className="w-4 h-4" />
                  </div>
                  <p className="text-3xl font-black">14 850 000 FCFA</p>
                  <p className="text-[11px] font-bold">Collecte via Orange Money & MoMo</p>
                </div>
                <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800 text-white space-y-2">
                  <div className="flex justify-between items-center text-xs text-slate-400">
                    <span>Assistant IA Gemini</span>
                    <Sparkles className="w-4 h-4 text-amber-400" />
                  </div>
                  <p className="text-sm font-semibold text-amber-300">"Sermon rédigé : Marcher par la Foi"</p>
                  <p className="text-[11px] text-slate-400">Prêt en 3 secondes</p>
                </div>
              </div>

              <div className="text-center pt-2">
                <button
                  onClick={() => goToDashboard}
                  className="px-6 py-2.5 rounded-xl bg-blue-900 text-amber-400 font-bold text-xs hover:bg-blue-950 transition-all inline-flex items-center gap-2"
                >
                  <Play className="w-4 h-4 fill-amber-400" /> Essayer l'application en direct
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* African Payment Partners Marquee */}
      <section className="py-10 bg-white dark:bg-slate-950 border-b border-slate-200 dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-6">
            Partenaires de Paiement Mobile Money & Carte Bancaire Intégrés
          </p>
          <div className="flex flex-wrap items-center justify-center gap-6 sm:gap-12 opacity-80 hover:opacity-100 transition-opacity">
            <span className="text-sm font-black text-amber-600 dark:text-amber-400 bg-amber-500/10 px-4 py-2 rounded-xl border border-amber-500/20">
              🍊 Orange Money
            </span>
            <span className="text-sm font-black text-yellow-600 dark:text-yellow-400 bg-yellow-500/10 px-4 py-2 rounded-xl border border-yellow-500/20">
              🟡 MTN Mobile Money
            </span>
            <span className="text-sm font-black text-sky-600 dark:text-sky-400 bg-sky-500/10 px-4 py-2 rounded-xl border border-sky-500/20">
              🌊 Wave Digital
            </span>
            <span className="text-sm font-black text-blue-900 dark:text-blue-300 bg-blue-900/10 px-4 py-2 rounded-xl border border-blue-900/20">
              💳 Visa & Mastercard
            </span>
            <span className="text-sm font-black text-indigo-600 dark:text-indigo-400 bg-indigo-500/10 px-4 py-2 rounded-xl border border-indigo-500/20">
              🦋 Flutterwave & Stripe
            </span>
          </div>
        </div>
      </section>

      {/* Key Modules Feature Grid */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
            <span className="text-xs font-bold text-amber-500 uppercase tracking-widest">Fonctionnalités Clés</span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-950 dark:text-white">
              Une Solution Complète pour Chaque Département
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-400">
              Chaque fonctionnalité est pensée pour répondre aux défis réels des ministères et églises sur le continent africain.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((item, idx) => {
              const Icon = item.icon;
              return (
                <div
                  key={idx}
                  className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all space-y-4"
                >
                  <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-blue-900 to-amber-500 p-0.5 shadow-md">
                    <div className="w-full h-full bg-blue-950 rounded-[14px] flex items-center justify-center">
                      <Icon className="w-6 h-6 text-amber-400" />
                    </div>
                  </div>
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white">{item.title}</h3>
                  <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">{item.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-slate-100 dark:bg-slate-900/60 border-y border-slate-200 dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="text-xs font-bold text-amber-500 uppercase tracking-widest">Témoignages</span>
            <h2 className="text-3xl font-extrabold text-slate-900 dark:text-white mt-1">
              Ils font confiance à Ecclesia360
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((t, idx) => (
              <div
                key={idx}
                className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-md flex flex-col justify-between"
              >
                <p className="text-xs text-slate-700 dark:text-slate-300 italic leading-relaxed mb-6">
                  "{t.text}"
                </p>
                <div className="flex items-center gap-3 border-t border-slate-100 dark:border-slate-800 pt-4">
                  <img src={t.photo} alt={t.name} className="w-10 h-10 rounded-full object-cover border-2 border-amber-400" />
                  <div>
                    <h4 className="text-xs font-bold text-slate-900 dark:text-white">{t.name}</h4>
                    <p className="text-[10px] text-slate-500">{t.church}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12 space-y-3">
            <span className="text-xs font-bold text-amber-500 uppercase tracking-widest">{t('pricing.title')}</span>
            <h2 className="text-3xl font-extrabold text-slate-900 dark:text-white">
              {t('pricing.subtitle')}
            </h2>

            {/* Currency Switcher */}
            <div className="inline-flex items-center gap-2 p-1 rounded-xl bg-slate-200 dark:bg-slate-800">
              <button
                onClick={() => setCurrency('FCFA')}
                className={`px-4 py-1.5 text-xs font-bold rounded-lg transition-all ${
                  currency === 'FCFA' ? 'bg-blue-900 text-amber-400 shadow' : 'text-slate-600 dark:text-slate-400'
                }`}
              >
                FCFA (XOF / XAF)
              </button>
              <button
                onClick={() => setCurrency('EUR')}
                className={`px-4 py-1.5 text-xs font-bold rounded-lg transition-all ${
                  currency === 'EUR' ? 'bg-blue-900 text-amber-400 shadow' : 'text-slate-600 dark:text-slate-400'
                }`}
              >
                EUR (€)
              </button>
              <button
                onClick={() => setCurrency('USD')}
                className={`px-4 py-1.5 text-xs font-bold rounded-lg transition-all ${
                  currency === 'USD' ? 'bg-blue-900 text-amber-400 shadow' : 'text-slate-600 dark:text-slate-400'
                }`}
              >
                USD ($)
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            
            {/* Plan 1 */}
            <div className="p-8 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-lg flex flex-col justify-between space-y-6">
              <div>
                <span className="text-xs font-bold px-3 py-1 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400">
                  Starter
                </span>
                <h3 className="text-xl font-bold text-slate-900 dark:text-white mt-3">Églises Naissantes</h3>
                <p className="text-xs text-slate-500 mt-1">Jusqu'à 200 membres</p>
                <div className="mt-4">
                  <span className="text-3xl font-black text-slate-900 dark:text-white">
                    {convert(0)}
                  </span>
                  <span className="text-xs text-slate-500"> {t('pricing.forever')}</span>
                </div>
                <ul className="mt-6 space-y-3 text-xs text-slate-600 dark:text-slate-400">
                  <li className="flex items-center gap-2"><CheckCircle className="w-4 h-4 text-emerald-500" /> Jusqu'à 200 membres</li>
                  <li className="flex items-center gap-2"><CheckCircle className="w-4 h-4 text-emerald-500" /> Collecte des Offrandes</li>
                  <li className="flex items-center gap-2"><CheckCircle className="w-4 h-4 text-emerald-500" /> 1 Chorale & 2 Ministères</li>
                  <li className="flex items-center gap-2"><CheckCircle className="w-4 h-4 text-emerald-500" /> Lecteur Biblique complet</li>
                </ul>
              </div>
              <button
                onClick={() => setAuthModalOpen(true)}
                className="w-full py-3 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-white font-bold text-xs hover:bg-slate-200 dark:hover:bg-slate-700 transition-all"
              >
                {t('pricing.startFree')}
              </button>
            </div>

            {/* Plan 2 - Featured */}
            <div className="p-8 rounded-3xl bg-gradient-to-b from-blue-950 via-blue-900 to-slate-900 text-white shadow-2xl relative border-2 border-amber-400 flex flex-col justify-between space-y-6 scale-105">
              <span className="absolute -top-3 left-1/2 -translate-x-1/2 text-[10px] font-black uppercase px-3 py-1 rounded-full bg-amber-400 text-slate-950 shadow">
                Le Plus Populaire
              </span>
              <div>
                <span className="text-xs font-bold px-3 py-1 rounded-full bg-amber-400/20 text-amber-300">
                  Pro
                </span>
                <h3 className="text-xl font-bold text-white mt-3">Églises en Croissance</h3>
                <p className="text-xs text-slate-300 mt-1">Jusqu'à 1 500 membres</p>
                <div className="mt-4">
                  <span className="text-3xl font-black text-amber-400">
                    {convert(10000)}
                  </span>
                  <span className="text-xs text-slate-300"> {t('pricing.perMonth')}</span>
                </div>
                <ul className="mt-6 space-y-3 text-xs text-slate-200">
                  <li className="flex items-center gap-2"><CheckCircle className="w-4 h-4 text-amber-400" /> Jusqu'à 1 500 membres & QR Codes</li>
                  <li className="flex items-center gap-2"><CheckCircle className="w-4 h-4 text-amber-400" /> Mobile Money (Orange, MTN, Wave)</li>
                  <li className="flex items-center gap-2"><CheckCircle className="w-4 h-4 text-amber-400" /> Assistant IA Pastorale Gemini (Illimité)</li>
                  <li className="flex items-center gap-2"><CheckCircle className="w-4 h-4 text-amber-400" /> Billetterie Événements & Scanner</li>
                  <li className="flex items-center gap-2"><CheckCircle className="w-4 h-4 text-amber-400" /> Diffusion Live Streaming & Chat</li>
                </ul>
              </div>
              <button
                onClick={() => setAuthModalOpen(true)}
                className="w-full py-3 rounded-xl bg-gradient-to-r from-amber-400 to-amber-500 text-slate-950 font-black text-xs hover:from-amber-500 hover:to-amber-600 shadow-lg transition-all"
              >
                {t('pricing.trial')}
              </button>
            </div>

            {/* Plan 3 */}
            <div className="p-8 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-lg flex flex-col justify-between space-y-6">
              <div>
                <span className="text-xs font-bold px-3 py-1 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400">
                  Élite / Cathédrale
                </span>
                <h3 className="text-xl font-bold text-slate-900 dark:text-white mt-3">Grandes Églises & Réseaux</h3>
                <p className="text-xs text-slate-500 mt-1">Membres illimités & Multi-clochers</p>
                <div className="mt-4">
                  <span className="text-3xl font-black text-slate-900 dark:text-white">
                    {convert(35000)}
                  </span>
                  <span className="text-xs text-slate-500"> {t('pricing.perMonth')}</span>
                </div>
                <ul className="mt-6 space-y-3 text-xs text-slate-600 dark:text-slate-400">
                  <li className="flex items-center gap-2"><CheckCircle className="w-4 h-4 text-emerald-500" /> Membres & Églises illimités</li>
                  <li className="flex items-center gap-2"><CheckCircle className="w-4 h-4 text-emerald-500" /> Gestion Multi-Chorales & Musique HD</li>
                  <li className="flex items-center gap-2"><CheckCircle className="w-4 h-4 text-emerald-500" /> Module Diplômes & Certificats PDF</li>
                  <li className="flex items-center gap-2"><CheckCircle className="w-4 h-4 text-emerald-500" /> Diffusion SMS, WhatsApp & Push</li>
                  <li className="flex items-center gap-2"><CheckCircle className="w-4 h-4 text-emerald-500" /> Support Dédié 24/7 & Formations</li>
                </ul>
              </div>
              <button
                onClick={() => setAuthModalOpen(true)}
                className="w-full py-3 rounded-xl bg-blue-900 text-white font-bold text-xs hover:bg-blue-950 transition-all"
              >
                {t('pricing.contactSales')}
              </button>
            </div>

          </div>
        </div>
      </section>

      {/* FAQ Accordion */}
      <section className="py-16 bg-slate-100 dark:bg-slate-900/60 border-t border-slate-200 dark:border-slate-800">
        <div className="max-w-4xl mx-auto px-4">
          <div className="text-center mb-12">
            <span className="text-xs font-bold text-amber-500 uppercase tracking-widest">Questions Fréquentes</span>
            <h2 className="text-3xl font-extrabold text-slate-900 dark:text-white mt-1">
              Foire Aux Questions (FAQ)
            </h2>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, idx) => (
              <div
                key={idx}
                className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 overflow-hidden shadow-sm"
              >
                <button
                  onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                  className="w-full p-5 text-left font-bold text-sm text-slate-900 dark:text-white flex items-center justify-between gap-4"
                >
                  <span>{faq.q}</span>
                  <ChevronDown className={`w-5 h-5 text-amber-500 transition-transform ${openFaq === idx ? 'rotate-180' : ''}`} />
                </button>
                {openFaq === idx && (
                  <div className="px-5 pb-5 text-xs text-slate-600 dark:text-slate-400 leading-relaxed border-t border-slate-100 dark:border-slate-800/60 pt-3">
                    {faq.a}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-950 text-slate-400 text-xs py-12 border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <Church className="w-6 h-6 text-amber-400" />
              <span className="text-lg font-extrabold text-white">Ecclesia360</span>
            </div>
            <p className="text-[11px] leading-relaxed">
              La plateforme SaaS de référence pour la gestion d'églises en Afrique. Modernité, sécurité et sagesse pastorale.
            </p>
          </div>
          <div>
            <h4 className="font-bold text-white mb-3">Produit</h4>
            <ul className="space-y-2">
              <li><button onClick={() => goToDashboard} className="hover:text-amber-400">Tableau de bord</button></li>
              <li><button onClick={() => setActiveView('members')} className="hover:text-amber-400">Gestion des membres</button></li>
              <li><button onClick={() => setActiveView('finances')} className="hover:text-amber-400">Mobile Money & Finances</button></li>
              <li><button onClick={() => setActiveView('ai')} className="hover:text-amber-400">Assistant IA Gemini</button></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold text-white mb-3">Ministères</h4>
            <ul className="space-y-2">
              <li><button onClick={() => setActiveView('choirs')} className="hover:text-amber-400">Chorales & Louange</button></li>
              <li><button onClick={() => setActiveView('events')} className="hover:text-amber-400">Événements & Billets</button></li>
              <li><button onClick={() => setActiveView('streaming')} className="hover:text-amber-400">Diffusion Live</button></li>
              <li><button onClick={() => setActiveView('bible')} className="hover:text-amber-400">Bibliothèque Biblique</button></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold text-white mb-3">Contact & Support</h4>
            <p className="text-[11px]">Abidjan • Douala • Kinshasa • Dakar • Paris</p>
            <p className="text-[11px] mt-2 text-amber-400 font-semibold">support@ecclesia360.org</p>
            <p className="text-[11px] mt-1">+225 07 00 11 22 33</p>
          </div>
        </div>
        <div className="max-w-7xl mx-auto px-4 mt-8 pt-6 border-t border-slate-900 text-center text-[10px]">
          © {new Date().getFullYear()} Ecclesia360 SaaS. Tous droits réservés.
        </div>
      </footer>

    </div>
  );
};
