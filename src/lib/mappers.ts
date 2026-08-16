// Conversion entre les lignes Supabase (snake_case) et les types de l'app (camelCase)
import { Church, Member, Choir, Ministry, FinanceTransaction, ChurchEvent, Sermon, DocumentCertificate, SystemNotification, Singer, Partition } from '../types';

export const churchFromRow = (r: any): Church => ({
  id: r.id,
  name: r.name,
  denomination: r.denomination,
  city: r.city,
  country: r.country,
  countryCode: r.country_code,
  logo: r.logo,
  pastorName: r.pastor_name,
  email: r.email,
  phone: r.phone,
  membersCount: r.members_count,
  plan: r.plan,
  status: r.status,
  monthlyRevenue: r.monthly_revenue,
  currency: r.currency,
  createdAt: r.created_at,
});

export const churchToRow = (c: Partial<Church>) => ({
  name: c.name,
  denomination: c.denomination,
  city: c.city,
  country: c.country,
  country_code: c.countryCode,
  logo: c.logo,
  pastor_name: c.pastorName,
  email: c.email,
  phone: c.phone,
  members_count: c.membersCount,
  plan: c.plan,
  status: c.status,
  monthly_revenue: c.monthlyRevenue,
  currency: c.currency,
});

export const memberFromRow = (r: any): Member => ({
  id: r.id,
  churchId: r.church_id,
  firstName: r.first_name,
  lastName: r.last_name,
  photo: r.photo,
  gender: r.gender,
  birthDate: r.birth_date,
  profession: r.profession,
  phone: r.phone,
  email: r.email,
  address: r.address,
  baptismStatus: r.baptism_status,
  maritalStatus: r.marital_status,
  ministries: r.ministries || [],
  status: r.status,
  group: r.group,
  familyId: r.family_id,
  qrCode: r.qr_code,
  cardNumber: r.card_number,
  joinDate: r.join_date,
});

export const memberToRow = (m: Partial<Member>) => ({
  church_id: m.churchId,
  first_name: m.firstName,
  last_name: m.lastName,
  photo: m.photo,
  gender: m.gender,
  birth_date: m.birthDate,
  profession: m.profession,
  phone: m.phone,
  email: m.email,
  address: m.address,
  baptism_status: m.baptismStatus,
  marital_status: m.maritalStatus,
  ministries: m.ministries,
  status: m.status,
  group: m.group,
  family_id: m.familyId,
  qr_code: m.qrCode,
  card_number: m.cardNumber,
  join_date: m.joinDate,
});

export const singerFromRow = (r: any): Singer => ({
  id: r.id,
  name: r.name,
  vocalPart: r.vocal_part,
  phone: r.phone,
  photo: r.photo,
  attendanceRate: r.attendance_rate,
});

export const partitionFromRow = (r: any): Partition => ({
  id: r.id,
  title: r.title,
  composer: r.composer,
  key: r.key,
  pdfUrl: r.pdf_url,
  category: r.category,
});

export const choirFromRow = (r: any, singers: Singer[] = [], partitions: Partition[] = []): Choir => ({
  id: r.id,
  churchId: r.church_id,
  name: r.name,
  leaderName: r.leader_name,
  singersCount: r.singers_count,
  singers,
  nextRehearsal: r.next_rehearsal,
  rehearsalDay: r.rehearsal_day,
  partitions,
  audioCount: r.audio_count,
  videoCount: r.video_count,
});

export const ministryFromRow = (r: any): Ministry => ({
  id: r.id,
  churchId: r.church_id,
  name: r.name,
  category: r.category,
  leaderName: r.leader_name,
  memberCount: r.member_count,
  meetingDay: r.meeting_day,
  description: r.description,
  budgetFCFA: r.budget_fcfa,
  iconName: r.icon_name,
});

export const ministryToRow = (m: Partial<Ministry>) => ({
  church_id: m.churchId,
  name: m.name,
  category: m.category,
  leader_name: m.leaderName,
  member_count: m.memberCount,
  meeting_day: m.meetingDay,
  description: m.description,
  budget_fcfa: m.budgetFCFA,
  icon_name: m.iconName,
});

export const transactionFromRow = (r: any): FinanceTransaction => ({
  id: r.id,
  churchId: r.church_id,
  type: r.type,
  amount: r.amount,
  currency: r.currency,
  date: r.date,
  paymentMethod: r.payment_method,
  donorName: r.donor_name,
  category: r.category,
  notes: r.notes,
  status: r.status,
  reference: r.reference,
});

export const transactionToRow = (t: Partial<FinanceTransaction>) => ({
  church_id: t.churchId,
  type: t.type,
  amount: t.amount,
  currency: t.currency,
  date: t.date,
  payment_method: t.paymentMethod,
  donor_name: t.donorName,
  category: t.category,
  notes: t.notes,
  status: t.status,
  reference: t.reference,
});

export const eventFromRow = (r: any): ChurchEvent => ({
  id: r.id,
  churchId: r.church_id,
  title: r.title,
  category: r.category,
  startDate: r.start_date,
  endDate: r.end_date,
  location: r.location,
  speaker: r.speaker,
  image: r.image,
  price: r.price,
  currency: r.currency,
  registeredCount: r.registered_count,
  maxCapacity: r.max_capacity,
  status: r.status,
  description: r.description,
});

export const eventToRow = (e: Partial<ChurchEvent>) => ({
  church_id: e.churchId,
  title: e.title,
  category: e.category,
  start_date: e.startDate,
  end_date: e.endDate,
  location: e.location,
  speaker: e.speaker,
  image: e.image,
  price: e.price,
  currency: e.currency,
  registered_count: e.registeredCount,
  max_capacity: e.maxCapacity,
  status: e.status,
  description: e.description,
});

export const sermonFromRow = (r: any): Sermon => ({
  id: r.id,
  churchId: r.church_id,
  title: r.title,
  speaker: r.speaker,
  passage: r.passage,
  date: r.date,
  duration: r.duration,
  category: r.category,
  videoUrl: r.video_url,
  audioUrl: r.audio_url,
  summary: r.summary,
  downloads: r.downloads,
  thumbnail: r.thumbnail,
});

export const certificateFromRow = (r: any): DocumentCertificate => ({
  id: r.id,
  churchId: r.church_id,
  type: r.type,
  recipientName: r.recipient_name,
  issueDate: r.issue_date,
  certificateCode: r.certificate_code,
  signedBy: r.signed_by,
});

export const certificateToRow = (c: Partial<DocumentCertificate>) => ({
  church_id: c.churchId,
  type: c.type,
  recipient_name: c.recipientName,
  issue_date: c.issueDate,
  certificate_code: c.certificateCode,
  signed_by: c.signedBy,
});

export const notificationFromRow = (r: any): SystemNotification => ({
  id: r.id,
  type: r.type,
  targetGroup: r.target_group,
  title: r.title,
  content: r.content,
  scheduledTime: r.scheduled_time,
  status: r.status,
  recipientsCount: r.recipients_count,
});

export const notificationToRow = (n: Partial<SystemNotification>) => ({
  church_id: (n as any).churchId,
  type: n.type,
  target_group: n.targetGroup,
  title: n.title,
  content: n.content,
  scheduled_time: n.scheduledTime,
  status: n.status,
  recipients_count: n.recipientsCount,
});
