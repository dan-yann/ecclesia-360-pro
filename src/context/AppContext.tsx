import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import type { Session } from '@supabase/supabase-js';
import { supabase } from '../lib/supabaseClient';
import fr from '../i18n/locales/fr.json';
import en from '../i18n/locales/en.json';
import es from '../i18n/locales/es.json';
import pt from '../i18n/locales/pt.json';

const translations: Record<Language, Record<string, string>> = { fr, en, es, pt };
import { UserRole, Language, Church, Member, Choir, Ministry, FinanceTransaction, ChurchEvent, Sermon, DocumentCertificate, SystemNotification } from '../types';
import {
  churchFromRow, churchToRow,
  memberFromRow, memberToRow,
  choirFromRow, singerFromRow, partitionFromRow,
  ministryFromRow, ministryToRow,
  transactionFromRow, transactionToRow,
  eventFromRow, eventToRow,
  sermonFromRow,
  certificateFromRow, certificateToRow,
  notificationFromRow, notificationToRow,
} from '../lib/mappers';

export type ActiveView =
  | 'landing'
  | 'dashboard'
  | 'members'
  | 'choirs'
  | 'ministries'
  | 'finances'
  | 'events'
  | 'streaming'
  | 'bible'
  | 'ai'
  | 'documents'
  | 'academy'
  | 'notifications'
  | 'superadmin'
  | 'mobileapi';

interface Toast {
  id: string;
  type: 'success' | 'error' | 'info';
  message: string;
}

interface SignupPayload {
  email: string;
  password: string;
  churchName: string;
  pastorName: string;
  city: string;
  country: string;
  countryCode: string;
  phone: string;
  currency: string;
}

interface AppContextType {
  // Session / auth
  session: Session | null;
  loadingSession: boolean;
  role: UserRole;
  setRole: (role: UserRole) => void;
  signIn: (email: string, password: string) => Promise<{ error: string | null }>;
  signUp: (payload: SignupPayload) => Promise<{ error: string | null }>;
  signOut: () => Promise<void>;
  showOnboarding: boolean;
  markOnboardingSeen: () => void;

  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
  isDarkMode: boolean;
  toggleDarkMode: () => void;
  activeView: ActiveView;
  setActiveView: (view: ActiveView) => void;

  // Tenants
  churches: Church[];
  activeChurch: Church | null;
  setActiveChurch: (church: Church) => void;
  addChurch: (church: Omit<Church, 'id' | 'createdAt'>) => Promise<void>;
  toggleChurchStatus: (churchId: string) => Promise<void>;

  // Data lists & mutators
  members: Member[];
  addMember: (member: Omit<Member, 'id' | 'qrCode' | 'cardNumber' | 'joinDate' | 'churchId'>) => Promise<void>;
  choirs: Choir[];
  addChoirSinger: (choirId: string, singerName: string, vocalPart: 'Soprano' | 'Alto' | 'Ténor' | 'Basse', phone: string) => Promise<void>;
  ministries: Ministry[];
  addMinistry: (ministry: Omit<Ministry, 'id' | 'churchId'>) => Promise<void>;
  transactions: FinanceTransaction[];
  addTransaction: (tx: Omit<FinanceTransaction, 'id' | 'status' | 'reference' | 'churchId'>) => Promise<void>;
  events: ChurchEvent[];
  addEvent: (evt: Omit<ChurchEvent, 'id' | 'registeredCount' | 'status' | 'churchId'>) => Promise<void>;
  sermons: Sermon[];
  certificates: DocumentCertificate[];
  addCertificate: (cert: Omit<DocumentCertificate, 'id' | 'certificateCode' | 'churchId'>) => Promise<void>;
  notifications: SystemNotification[];
  addNotification: (notif: Omit<SystemNotification, 'id' | 'status'>) => Promise<void>;

  // Modals & UI states
  isAuthModalOpen: boolean;
  setAuthModalOpen: (open: boolean) => void;
  isMobileMenuOpen: boolean;
  setIsMobileMenuOpen: (open: boolean) => void;

  // Toast notifications
  toasts: Toast[];
  addToast: (message: string, type?: 'success' | 'error' | 'info') => void;
  removeToast: (id: string) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [session, setSession] = useState<Session | null>(null);
  const [loadingSession, setLoadingSession] = useState<boolean>(true);
  const [role, setRole] = useState<UserRole>('church_admin');
  const [showOnboarding, setShowOnboarding] = useState<boolean>(false);
  const [language, setLanguageState] = useState<Language>(
    (localStorage.getItem('ecclesia360_lang') as Language) || 'fr'
  );
  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    localStorage.setItem('ecclesia360_lang', lang);
  };
  const t = useCallback(
    (key: string) => translations[language]?.[key] ?? translations.fr[key] ?? key,
    [language]
  );
  const [isDarkMode, setIsDarkMode] = useState<boolean>(false);
  const [activeView, setActiveView] = useState<ActiveView>('landing');

  const [churches, setChurches] = useState<Church[]>([]);
  const [activeChurch, setActiveChurch] = useState<Church | null>(null);

  const [members, setMembers] = useState<Member[]>([]);
  const [choirs, setChoirs] = useState<Choir[]>([]);
  const [ministries, setMinistries] = useState<Ministry[]>([]);
  const [transactions, setTransactions] = useState<FinanceTransaction[]>([]);
  const [events, setEvents] = useState<ChurchEvent[]>([]);
  const [sermons, setSermons] = useState<Sermon[]>([]);
  const [certificates, setCertificates] = useState<DocumentCertificate[]>([]);
  const [notifications, setNotifications] = useState<SystemNotification[]>([]);

  const [isAuthModalOpen, setAuthModalOpen] = useState<boolean>(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState<boolean>(false);
  const [toasts, setToasts] = useState<Toast[]>([]);

  const addToast = useCallback((message: string, type: 'success' | 'error' | 'info' = 'success') => {
    const id = Date.now().toString();
    setToasts(prev => [...prev, { id, type, message }]);
    setTimeout(() => removeToast(id), 4000);
  }, []);

  const removeToast = (id: string) => {
    setToasts(prev => prev.filter(t => t.id !== id));
  };

  useEffect(() => {
    if (isDarkMode) document.documentElement.classList.add('dark');
    else document.documentElement.classList.remove('dark');
  }, [isDarkMode]);

  // ---------------------------------------------------------
  // SESSION : écoute des changements d'authentification
  // ---------------------------------------------------------
  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      setSession(data.session);
      setLoadingSession(false);
    });

    const { data: listener } = supabase.auth.onAuthStateChange((_event, newSession) => {
      setSession(newSession);
    });

    return () => listener.subscription.unsubscribe();
  }, []);

  // ---------------------------------------------------------
  // Une fois connecté : charger le profil (rôle + église) puis les données
  // ---------------------------------------------------------
  useEffect(() => {
    if (!session) {
      setActiveChurch(null);
      setActiveView('landing');
      return;
    }

    (async () => {
      const { data: profile, error } = await supabase
        .from('profiles')
        .select('role, church_id, onboarding_seen')
        .eq('id', session.user.id)
        .single();

      if (error || !profile) return;

      setRole(profile.role as UserRole);
      setShowOnboarding(!profile.onboarding_seen);

      if (profile.role === 'super_admin') {
        const { data: allChurches } = await supabase.from('churches').select('*').order('created_at', { ascending: false });
        setChurches((allChurches || []).map(churchFromRow));
        setActiveView('superadmin');
        return;
      }

      if (profile.church_id) {
        const { data: churchRow } = await supabase.from('churches').select('*').eq('id', profile.church_id).single();
        if (churchRow) {
          const church = churchFromRow(churchRow);
          setChurches([church]);
          setActiveChurch(church);
          setActiveView('dashboard');
        }
      }
    })();
  }, [session]);

  // ---------------------------------------------------------
  // Charger toutes les données métier de l'église active
  // ---------------------------------------------------------
  useEffect(() => {
    if (!activeChurch) return;
    const churchId = activeChurch.id;

    (async () => {
      const [
        { data: membersRows },
        { data: choirRows },
        { data: ministryRows },
        { data: txRows },
        { data: eventRows },
        { data: sermonRows },
        { data: certRows },
        { data: notifRows },
      ] = await Promise.all([
        supabase.from('members').select('*').eq('church_id', churchId).order('created_at', { ascending: false }),
        supabase.from('choirs').select('*').eq('church_id', churchId),
        supabase.from('ministries').select('*').eq('church_id', churchId),
        supabase.from('finance_transactions').select('*').eq('church_id', churchId).order('date', { ascending: false }),
        supabase.from('church_events').select('*').eq('church_id', churchId),
        supabase.from('sermons').select('*').eq('church_id', churchId),
        supabase.from('document_certificates').select('*').eq('church_id', churchId),
        supabase.from('system_notifications').select('*').eq('church_id', churchId),
      ]);

      setMembers((membersRows || []).map(memberFromRow));
      setMinistries((ministryRows || []).map(ministryFromRow));
      setTransactions((txRows || []).map(transactionFromRow));
      setEvents((eventRows || []).map(eventFromRow));
      setSermons((sermonRows || []).map(sermonFromRow));
      setCertificates((certRows || []).map(certificateFromRow));
      setNotifications((notifRows || []).map(notificationFromRow));

      // Chorales : il faut aussi charger choristes + partitions de chaque chorale
      const choirsWithDetails: Choir[] = [];
      for (const c of choirRows || []) {
        const [{ data: singerRows }, { data: partitionRows }] = await Promise.all([
          supabase.from('singers').select('*').eq('choir_id', c.id),
          supabase.from('partitions_music').select('*').eq('choir_id', c.id),
        ]);
        choirsWithDetails.push(
          choirFromRow(c, (singerRows || []).map(singerFromRow), (partitionRows || []).map(partitionFromRow))
        );
      }
      setChoirs(choirsWithDetails);
    })();
  }, [activeChurch]);

  // ---------------------------------------------------------
  // AUTH
  // ---------------------------------------------------------
  const signIn = async (email: string, password: string) => {
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) return { error: error.message };
    setAuthModalOpen(false);
    addToast('Connexion réussie ! Bienvenue sur Ecclesia360.', 'success');
    return { error: null };
  };

  const signUp = async (payload: SignupPayload) => {
    const { data, error } = await supabase.auth.signUp({
      email: payload.email,
      password: payload.password,
      options: { data: { full_name: payload.pastorName } },
    });
    if (error) return { error: error.message };
    if (!data.user) return { error: "Vérifiez votre boîte mail pour confirmer l'inscription." };

    // Créer l'église et lier le profil en une seule opération atomique (RPC)
    const { data: churchRow, error: churchError } = await supabase.rpc('create_church_and_link_profile', {
      p_name: payload.churchName,
      p_denomination: 'Pentecôtiste / Charismatique',
      p_city: payload.city || 'Abidjan',
      p_country: payload.country,
      p_country_code: payload.countryCode,
      p_logo: 'https://images.unsplash.com/photo-1548625149-fc4a29cf7092?w=150',
      p_pastor_name: payload.pastorName,
      p_email: payload.email,
      p_phone: payload.phone,
      p_currency: payload.currency || 'FCFA',
    });

    if (churchError || !churchRow) return { error: churchError?.message ?? 'Erreur de création d\'église.' };
    const church = churchFromRow(churchRow);
    setChurches(prev => [church, ...prev]);
    setActiveChurch(church);
    setAuthModalOpen(false);
    addToast(`Félicitations ! L'espace "${payload.churchName}" est prêt.`, 'success');
    return { error: null };
  };

  const signOut = async () => {
    await supabase.auth.signOut();
    setActiveView('landing');
  };

  const markOnboardingSeen = () => {
    setShowOnboarding(false);
    if (session) {
      supabase.from('profiles').update({ onboarding_seen: true }).eq('id', session.user.id);
    }
  };

  // ---------------------------------------------------------
  // CHURCHES (super admin)
  // ---------------------------------------------------------
  const addChurch = async (newChurchData: Omit<Church, 'id' | 'createdAt'>) => {
    const { data, error } = await supabase.from('churches').insert(churchToRow(newChurchData)).select().single();
    if (error || !data) { addToast("Erreur lors de la création de l'église.", 'error'); return; }
    const church = churchFromRow(data);
    setChurches(prev => [church, ...prev]);
    setActiveChurch(church);
    addToast(`Église "${church.name}" créée avec succès !`, 'success');
  };

  const toggleChurchStatus = async (churchId: string) => {
    const target = churches.find(c => c.id === churchId);
    if (!target) return;
    const newStatus = target.status === 'active' ? 'suspended' : 'active';
    const { error } = await supabase.from('churches').update({ status: newStatus }).eq('id', churchId);
    if (error) { addToast('Erreur de mise à jour.', 'error'); return; }
    setChurches(prev => prev.map(c => (c.id === churchId ? { ...c, status: newStatus } : c)));
    addToast(`Statut de "${target.name}" modifié en ${newStatus}`, 'info');
  };

  // ---------------------------------------------------------
  // MEMBERS
  // ---------------------------------------------------------
  const addMember: AppContextType['addMember'] = async (m) => {
    if (!activeChurch) return;
    const id = `mem_${Date.now()}`;
    const payload = {
      ...m,
      churchId: activeChurch.id,
      qrCode: `ECC360-MEM-${id.toUpperCase()}-${m.lastName.toUpperCase()}`,
      cardNumber: `E360-${activeChurch.countryCode}-${Math.floor(10000 + Math.random() * 90000)}`,
      joinDate: new Date().toISOString().split('T')[0],
    };
    const { data, error } = await supabase.from('members').insert(memberToRow(payload)).select().single();
    if (error || !data) { addToast("Erreur lors de l'ajout du membre.", 'error'); return; }
    setMembers(prev => [memberFromRow(data), ...prev]);
    await supabase.from('churches').update({ members_count: activeChurch.membersCount + 1 }).eq('id', activeChurch.id);
    setActiveChurch(prev => (prev ? { ...prev, membersCount: prev.membersCount + 1 } : prev));
    addToast(`Membre ${m.firstName} ${m.lastName} ajouté(e) à l'effectif.`, 'success');
  };

  // ---------------------------------------------------------
  // CHOIRS
  // ---------------------------------------------------------
  const addChoirSinger: AppContextType['addChoirSinger'] = async (choirId, singerName, vocalPart, phone) => {
    const { data, error } = await supabase
      .from('singers')
      .insert({
        choir_id: choirId,
        name: singerName,
        vocal_part: vocalPart,
        phone,
        photo: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100',
        attendance_rate: 100,
      })
      .select()
      .single();
    if (error || !data) { addToast("Erreur lors de l'ajout du choriste.", 'error'); return; }

    const choir = choirs.find(c => c.id === choirId);
    if (choir) await supabase.from('choirs').update({ singers_count: choir.singersCount + 1 }).eq('id', choirId);

    setChoirs(prev =>
      prev.map(c =>
        c.id === choirId
          ? { ...c, singersCount: c.singersCount + 1, singers: [...c.singers, singerFromRow(data)] }
          : c
      )
    );
    addToast(`Choriste ${singerName} inscrit(e) au groupe vocal.`, 'success');
  };

  // ---------------------------------------------------------
  // MINISTRIES
  // ---------------------------------------------------------
  const addMinistry: AppContextType['addMinistry'] = async (min) => {
    if (!activeChurch) return;
    const { data, error } = await supabase
      .from('ministries')
      .insert(ministryToRow({ ...min, churchId: activeChurch.id }))
      .select()
      .single();
    if (error || !data) { addToast('Erreur lors de la création du ministère.', 'error'); return; }
    setMinistries(prev => [...prev, ministryFromRow(data)]);
    addToast(`Ministère "${min.name}" créé avec succès.`, 'success');
  };

  // ---------------------------------------------------------
  // FINANCE
  // ---------------------------------------------------------
  const addTransaction: AppContextType['addTransaction'] = async (tx) => {
    if (!activeChurch) return;
    const payload = {
      ...tx,
      churchId: activeChurch.id,
      status: 'Réussi' as const,
      reference: `OM-PAY-${Math.floor(10000000 + Math.random() * 90000000)}`,
    };
    const { data, error } = await supabase.from('finance_transactions').insert(transactionToRow(payload)).select().single();
    if (error || !data) { addToast("Erreur lors de l'enregistrement de la transaction.", 'error'); return; }
    setTransactions(prev => [transactionFromRow(data), ...prev]);
    addToast(`Transaction de ${tx.amount.toLocaleString('fr-FR')} ${tx.currency} enregistrée !`, 'success');
  };

  // ---------------------------------------------------------
  // EVENTS
  // ---------------------------------------------------------
  const addEvent: AppContextType['addEvent'] = async (evt) => {
    if (!activeChurch) return;
    const payload = { ...evt, churchId: activeChurch.id, registeredCount: 0, status: 'À venir' as const };
    const { data, error } = await supabase.from('church_events').insert(eventToRow(payload)).select().single();
    if (error || !data) { addToast("Erreur lors de la publication de l'événement.", 'error'); return; }
    setEvents(prev => [eventFromRow(data), ...prev]);
    addToast(`Événement "${evt.title}" publié avec succès !`, 'success');
  };

  // ---------------------------------------------------------
  // CERTIFICATES
  // ---------------------------------------------------------
  const addCertificate: AppContextType['addCertificate'] = async (cert) => {
    if (!activeChurch) return;
    const payload = {
      ...cert,
      churchId: activeChurch.id,
      certificateCode: `CERT-${cert.type.substring(0, 3).toUpperCase()}-${new Date().getFullYear()}-${Math.floor(100 + Math.random() * 900)}`,
    };
    const { data, error } = await supabase.from('document_certificates').insert(certificateToRow(payload)).select().single();
    if (error || !data) { addToast('Erreur lors de la génération du document.', 'error'); return; }
    setCertificates(prev => [certificateFromRow(data), ...prev]);
    addToast(`Document "${cert.type}" généré pour ${cert.recipientName}.`, 'success');
  };

  // ---------------------------------------------------------
  // NOTIFICATIONS
  // ---------------------------------------------------------
  const addNotification: AppContextType['addNotification'] = async (notif) => {
    if (!activeChurch) return;
    const payload = { ...notif, churchId: activeChurch.id, status: 'Programmé' as const };
    const { data, error } = await supabase.from('system_notifications').insert(notificationToRow(payload)).select().single();
    if (error || !data) { addToast('Erreur lors de la programmation.', 'error'); return; }
    setNotifications(prev => [notificationFromRow(data), ...prev]);
    addToast(`Diffusion ${notif.type} programmée pour ${notif.recipientsCount} destinataires.`, 'success');
  };

  return (
    <AppContext.Provider
      value={{
        session,
        loadingSession,
        role,
        setRole,
        signIn,
        signUp,
        signOut,
        showOnboarding,
        markOnboardingSeen,
        language,
        setLanguage,
        isDarkMode,
        toggleDarkMode: () => setIsDarkMode(prev => !prev),
        activeView,
        setActiveView,
        churches,
        activeChurch,
        setActiveChurch,
        addChurch,
        toggleChurchStatus,
        members,
        addMember,
        choirs,
        addChoirSinger,
        ministries,
        addMinistry,
        transactions,
        addTransaction,
        events,
        addEvent,
        sermons,
        certificates,
        addCertificate,
        notifications,
        addNotification,
        isAuthModalOpen,
        setAuthModalOpen,
        isMobileMenuOpen,
        setIsMobileMenuOpen,
        toasts,
        addToast,
        removeToast,
        t,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
