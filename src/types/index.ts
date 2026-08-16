export type UserRole = 'super_admin' | 'church_admin' | 'member';

export type Language = 'fr' | 'en' | 'es' | 'pt';

export type SubscriptionPlan = 'Gratuit' | 'Pro' | 'Élite';

export interface Church {
  id: string;
  name: string;
  denomination: string;
  city: string;
  country: string;
  countryCode: string;
  logo: string;
  pastorName: string;
  email: string;
  phone: string;
  membersCount: number;
  plan: SubscriptionPlan;
  status: 'active' | 'suspended' | 'pending';
  monthlyRevenue: number;
  currency: string;
  createdAt: string;
}

export interface Member {
  id: string;
  churchId: string;
  firstName: string;
  lastName: string;
  photo: string;
  gender: 'M' | 'F';
  birthDate: string;
  profession: string;
  phone: string;
  email: string;
  address: string;
  baptismStatus: 'Baptisé' | 'Non baptisé' | 'En préparation';
  maritalStatus: 'Célibataire' | 'Marié(e)' | 'Veuf(ve)';
  ministries: string[];
  status: 'Actif' | 'Visiteur' | 'Inactif' | 'Transféré';
  group: string;
  familyId?: string;
  qrCode: string;
  cardNumber: string;
  joinDate: string;
}

export interface Singer {
  id: string;
  name: string;
  vocalPart: 'Soprano' | 'Alto' | 'Ténor' | 'Basse';
  phone: string;
  photo: string;
  attendanceRate: number;
}

export interface Partition {
  id: string;
  title: string;
  composer: string;
  key: string;
  pdfUrl?: string;
  category: 'Louange' | 'Adoration' | 'Classique' | 'Afro-Gospel';
}

export interface Choir {
  id: string;
  churchId: string;
  name: string;
  leaderName: string;
  singersCount: number;
  singers: Singer[];
  nextRehearsal: string;
  rehearsalDay: string;
  partitions: Partition[];
  audioCount: number;
  videoCount: number;
}

export interface Ministry {
  id: string;
  churchId: string;
  name: string;
  category: 'Jeunesse' | 'Femmes' | 'Hommes' | 'Enfants' | 'Diaconat' | 'Anciens' | 'Évangélisation' | 'Intercession' | 'Accueil' | 'Média' | 'Louange' | 'Autre';
  leaderName: string;
  memberCount: number;
  meetingDay: string;
  description: string;
  budgetFCFA: number;
  iconName: string;
}

export type TransactionType = 'tithe' | 'offering' | 'donation' | 'pledge' | 'expense';
export type PaymentMethod = 'Orange Money' | 'MTN MoMo' | 'Wave' | 'Visa' | 'Mastercard' | 'PayPal' | 'Stripe' | 'Espèces';

export interface FinanceTransaction {
  id: string;
  churchId: string;
  type: TransactionType;
  amount: number;
  currency: string;
  date: string;
  paymentMethod: PaymentMethod;
  donorName?: string;
  category: string;
  notes: string;
  status: 'Réussi' | 'En attente' | 'Échoué';
  reference: string;
}

export interface ChurchEvent {
  id: string;
  churchId: string;
  title: string;
  category: 'Concert' | 'Croisade' | 'Conférence' | 'Retraite' | 'Mariage' | 'Action de grâce' | 'Séminaire';
  startDate: string;
  endDate: string;
  location: string;
  speaker: string;
  image: string;
  price: number;
  currency: string;
  registeredCount: number;
  maxCapacity: number;
  status: 'À venir' | 'En cours' | 'Terminé';
  description: string;
}

export interface Sermon {
  id: string;
  churchId: string;
  title: string;
  speaker: string;
  passage: string;
  date: string;
  duration: string;
  category: string;
  videoUrl?: string;
  audioUrl?: string;
  summary: string;
  downloads: number;
  thumbnail: string;
}

export interface BibleVerse {
  book: string;
  chapter: number;
  verse: number;
  text: string;
  version: 'LSG' | 'S21' | 'NIV' | 'KJV';
}

export interface Course {
  id: string;
  title: string;
  instructor: string;
  level: 'Débutant' | 'Intermédiaire' | 'Avancé';
  modulesCount: number;
  durationHours: number;
  enrolledStudents: number;
  image: string;
  description: string;
}

export interface DocumentCertificate {
  id: string;
  churchId: string;
  type: 'Baptême' | 'Mariage' | 'Attestation de Membre' | 'Lettre de Recommandation' | 'Invitation Officielle';
  recipientName: string;
  issueDate: string;
  certificateCode: string;
  signedBy: string;
}

export interface SystemNotification {
  id: string;
  type: 'SMS' | 'Email' | 'WhatsApp' | 'Push';
  targetGroup: string;
  title: string;
  content: string;
  scheduledTime: string;
  status: 'Envoyé' | 'Programmé' | 'Brouillon';
  recipientsCount: number;
}
