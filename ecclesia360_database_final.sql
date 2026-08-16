-- =========================================================
-- ECCLESIA360 — Schéma Supabase (Postgres)
-- À exécuter dans Supabase > SQL Editor (en une fois)
-- =========================================================

create extension if not exists "pgcrypto";

-- ---------------------------------------------------------
-- 1. ÉGLISES (tenants)
-- ---------------------------------------------------------
create table if not exists churches (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  denomination text,
  city text,
  country text,
  country_code text,
  logo text,
  pastor_name text,
  email text,
  phone text,
  members_count int default 0,
  plan text default 'Gratuit' check (plan in ('Gratuit','Pro','Élite')),
  status text default 'active' check (status in ('active','suspended','pending')),
  monthly_revenue numeric default 0,
  currency text default 'FCFA',
  created_at timestamptz default now()
);

-- ---------------------------------------------------------
-- 2. PROFILS (lien entre auth.users et une église + rôle)
-- ---------------------------------------------------------
create table if not exists profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  church_id uuid references churches(id) on delete set null,
  role text default 'church_admin' check (role in ('super_admin','church_admin','member')),
  full_name text,
  email text,
  created_at timestamptz default now()
);

-- Fonctions utilitaires utilisées dans les policies RLS
create or replace function auth_church_id() returns uuid
language sql stable as $$
  select church_id from profiles where id = auth.uid()
$$;

create or replace function auth_role() returns text
language sql stable as $$
  select role from profiles where id = auth.uid()
$$;

-- Création automatique d'un profil quand un utilisateur s'inscrit
create or replace function handle_new_user() returns trigger
language plpgsql security definer as $$
begin
  insert into profiles (id, email, full_name)
  values (new.id, new.email, coalesce(new.raw_user_meta_data->>'full_name', ''));
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure handle_new_user();

-- ---------------------------------------------------------
-- 3. MEMBRES
-- ---------------------------------------------------------
create table if not exists members (
  id uuid primary key default gen_random_uuid(),
  church_id uuid not null references churches(id) on delete cascade,
  first_name text not null,
  last_name text not null,
  photo text,
  gender text check (gender in ('M','F')),
  birth_date date,
  profession text,
  phone text,
  email text,
  address text,
  baptism_status text default 'Non baptisé',
  marital_status text,
  ministries text[] default '{}',
  status text default 'Actif' check (status in ('Actif','Visiteur','Inactif','Transféré')),
  "group" text,
  family_id uuid,
  qr_code text,
  card_number text,
  join_date date default current_date,
  created_at timestamptz default now()
);

-- ---------------------------------------------------------
-- 4. CHORALES + CHORISTES + PARTITIONS
-- ---------------------------------------------------------
create table if not exists choirs (
  id uuid primary key default gen_random_uuid(),
  church_id uuid not null references churches(id) on delete cascade,
  name text not null,
  leader_name text,
  singers_count int default 0,
  next_rehearsal date,
  rehearsal_day text,
  audio_count int default 0,
  video_count int default 0,
  created_at timestamptz default now()
);

create table if not exists singers (
  id uuid primary key default gen_random_uuid(),
  choir_id uuid not null references choirs(id) on delete cascade,
  name text not null,
  vocal_part text check (vocal_part in ('Soprano','Alto','Ténor','Basse')),
  phone text,
  photo text,
  attendance_rate int default 100
);

create table if not exists partitions_music (
  id uuid primary key default gen_random_uuid(),
  choir_id uuid not null references choirs(id) on delete cascade,
  title text not null,
  composer text,
  key text,
  pdf_url text,
  category text check (category in ('Louange','Adoration','Classique','Afro-Gospel'))
);

-- ---------------------------------------------------------
-- 5. MINISTÈRES
-- ---------------------------------------------------------
create table if not exists ministries (
  id uuid primary key default gen_random_uuid(),
  church_id uuid not null references churches(id) on delete cascade,
  name text not null,
  category text,
  leader_name text,
  member_count int default 0,
  meeting_day text,
  description text,
  budget_fcfa numeric default 0,
  icon_name text
);

-- ---------------------------------------------------------
-- 6. FINANCES
-- ---------------------------------------------------------
create table if not exists finance_transactions (
  id uuid primary key default gen_random_uuid(),
  church_id uuid not null references churches(id) on delete cascade,
  type text check (type in ('tithe','offering','donation','pledge','expense')),
  amount numeric not null,
  currency text default 'FCFA',
  date date default current_date,
  payment_method text,
  donor_name text,
  category text,
  notes text,
  status text default 'Réussi' check (status in ('Réussi','En attente','Échoué')),
  reference text,
  created_at timestamptz default now()
);

-- ---------------------------------------------------------
-- 7. ÉVÉNEMENTS
-- ---------------------------------------------------------
create table if not exists church_events (
  id uuid primary key default gen_random_uuid(),
  church_id uuid not null references churches(id) on delete cascade,
  title text not null,
  category text,
  start_date timestamptz,
  end_date timestamptz,
  location text,
  speaker text,
  image text,
  price numeric default 0,
  currency text default 'FCFA',
  registered_count int default 0,
  max_capacity int,
  status text default 'À venir' check (status in ('À venir','En cours','Terminé')),
  description text
);

-- ---------------------------------------------------------
-- 8. PRÉDICATIONS (STREAMING/ARCHIVES)
-- ---------------------------------------------------------
create table if not exists sermons (
  id uuid primary key default gen_random_uuid(),
  church_id uuid not null references churches(id) on delete cascade,
  title text not null,
  speaker text,
  passage text,
  date date,
  duration text,
  category text,
  video_url text,
  audio_url text,
  summary text,
  downloads int default 0,
  thumbnail text
);

-- ---------------------------------------------------------
-- 9. DOCUMENTS / CERTIFICATS
-- ---------------------------------------------------------
create table if not exists document_certificates (
  id uuid primary key default gen_random_uuid(),
  church_id uuid not null references churches(id) on delete cascade,
  type text,
  recipient_name text,
  issue_date date default current_date,
  certificate_code text,
  signed_by text
);

-- ---------------------------------------------------------
-- 10. NOTIFICATIONS (SMS/Email/WhatsApp/Push)
-- ---------------------------------------------------------
create table if not exists system_notifications (
  id uuid primary key default gen_random_uuid(),
  church_id uuid not null references churches(id) on delete cascade,
  type text,
  target_group text,
  title text,
  content text,
  scheduled_time timestamptz,
  status text default 'Brouillon' check (status in ('Envoyé','Programmé','Brouillon')),
  recipients_count int default 0
);

-- =========================================================
-- ROW LEVEL SECURITY — isolation stricte multi-église
-- =========================================================
alter table churches enable row level security;
alter table profiles enable row level security;
alter table members enable row level security;
alter table choirs enable row level security;
alter table singers enable row level security;
alter table partitions_music enable row level security;
alter table ministries enable row level security;
alter table finance_transactions enable row level security;
alter table church_events enable row level security;
alter table sermons enable row level security;
alter table document_certificates enable row level security;
alter table system_notifications enable row level security;

-- CHURCHES : le super_admin voit tout, un church_admin/membre ne voit que la sienne
create policy "churches_select" on churches for select
  using (auth_role() = 'super_admin' or id = auth_church_id());
create policy "churches_update" on churches for update
  using (auth_role() = 'super_admin' or id = auth_church_id());
create policy "churches_insert" on churches for insert
  with check (true); -- l'inscription publique crée une nouvelle église

-- PROFILES
create policy "profiles_select" on profiles for select
  using (id = auth.uid() or auth_role() = 'super_admin');
create policy "profiles_update" on profiles for update
  using (id = auth.uid());

-- Gabarit générique appliqué à toutes les tables "métier" liées à church_id
create policy "members_all" on members for all
  using (auth_role() = 'super_admin' or church_id = auth_church_id())
  with check (auth_role() = 'super_admin' or church_id = auth_church_id());

create policy "choirs_all" on choirs for all
  using (auth_role() = 'super_admin' or church_id = auth_church_id())
  with check (auth_role() = 'super_admin' or church_id = auth_church_id());

create policy "singers_all" on singers for all
  using (auth_role() = 'super_admin' or choir_id in (select id from choirs where church_id = auth_church_id()))
  with check (auth_role() = 'super_admin' or choir_id in (select id from choirs where church_id = auth_church_id()));

create policy "partitions_all" on partitions_music for all
  using (auth_role() = 'super_admin' or choir_id in (select id from choirs where church_id = auth_church_id()))
  with check (auth_role() = 'super_admin' or choir_id in (select id from choirs where church_id = auth_church_id()));

create policy "ministries_all" on ministries for all
  using (auth_role() = 'super_admin' or church_id = auth_church_id())
  with check (auth_role() = 'super_admin' or church_id = auth_church_id());

create policy "finance_all" on finance_transactions for all
  using (auth_role() = 'super_admin' or church_id = auth_church_id())
  with check (auth_role() = 'super_admin' or church_id = auth_church_id());

create policy "events_all" on church_events for all
  using (auth_role() = 'super_admin' or church_id = auth_church_id())
  with check (auth_role() = 'super_admin' or church_id = auth_church_id());

create policy "sermons_all" on sermons for all
  using (auth_role() = 'super_admin' or church_id = auth_church_id())
  with check (auth_role() = 'super_admin' or church_id = auth_church_id());

create policy "certificates_all" on document_certificates for all
  using (auth_role() = 'super_admin' or church_id = auth_church_id())
  with check (auth_role() = 'super_admin' or church_id = auth_church_id());

create policy "notifications_all" on system_notifications for all
  using (auth_role() = 'super_admin' or church_id = auth_church_id())
  with check (auth_role() = 'super_admin' or church_id = auth_church_id());
-- Corrige le problème "poule et l'oeuf" : au moment de l'inscription,
-- on ne peut pas relire l'église fraîchement créée tant que le profil
-- n'est pas encore lié à elle. Cette fonction fait les deux opérations
-- en une seule transaction sécurisée, sans passer par les policies RLS.

create or replace function create_church_and_link_profile(
  p_name text,
  p_denomination text,
  p_city text,
  p_country text,
  p_country_code text,
  p_logo text,
  p_pastor_name text,
  p_email text,
  p_phone text
) returns churches
language plpgsql
security definer
set search_path = public
as $$
declare
  new_church churches;
begin
  insert into churches (
    name, denomination, city, country, country_code, logo,
    pastor_name, email, phone, members_count, plan, status, monthly_revenue, currency
  )
  values (
    p_name, p_denomination, p_city, p_country, p_country_code, p_logo,
    p_pastor_name, p_email, p_phone, 1, 'Pro', 'active', 0, 'FCFA'
  )
  returning * into new_church;

  update profiles
  set church_id = new_church.id, role = 'church_admin'
  where id = auth.uid();

  return new_church;
end;
$$;

grant execute on function create_church_and_link_profile to authenticated;
-- Ajout du support multi-devises : la fonction acceptait toujours "FCFA"
-- en dur. On lui ajoute un paramètre p_currency (avec valeur par défaut
-- FCFA pour rester compatible avec les appels existants).

create or replace function create_church_and_link_profile(
  p_name text,
  p_denomination text,
  p_city text,
  p_country text,
  p_country_code text,
  p_logo text,
  p_pastor_name text,
  p_email text,
  p_phone text,
  p_currency text default 'FCFA'
) returns churches
language plpgsql
security definer
set search_path = public
as $$
declare
  new_church churches;
begin
  insert into churches (
    name, denomination, city, country, country_code, logo,
    pastor_name, email, phone, members_count, plan, status, monthly_revenue, currency
  )
  values (
    p_name, p_denomination, p_city, p_country, p_country_code, p_logo,
    p_pastor_name, p_email, p_phone, 1, 'Pro', 'active', 0, p_currency
  )
  returning * into new_church;

  update profiles
  set church_id = new_church.id, role = 'church_admin'
  where id = auth.uid();

  return new_church;
end;
$$;

grant execute on function create_church_and_link_profile to authenticated;
-- Correctif : le trigger ne trouvait pas la table "profiles" car son
-- search_path n'incluait pas le schéma "public" au moment de l'exécution
-- (le service d'authentification Supabase appelle cette fonction dans un
-- contexte différent). On force le schéma explicitement + search_path fixe.

create or replace function handle_new_user() returns trigger
language plpgsql security definer
set search_path = public
as $$
begin
  insert into public.profiles (id, email, full_name)
  values (new.id, new.email, coalesce(new.raw_user_meta_data->>'full_name', ''));
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure handle_new_user();
-- BUG RACINE : auth_role() et auth_church_id() lisaient la table "profiles",
-- qui elle-même utilise auth_role() dans sa policy de lecture RLS.
-- Ça créait une boucle infinie (RLS -> fonction -> RLS -> fonction -> ...)
-- qui finissait par planter en erreur 500 côté Postgres/PostgREST.
--
-- Le correctif : passer ces deux fonctions en SECURITY DEFINER, pour
-- qu'elles contournent le RLS de "profiles" quand on les appelle DE
-- L'INTÉRIEUR d'une policy RLS (elles restent des fonctions de lecture
-- seule et sans danger : elles ne renvoient qu'un id/role liés à
-- l'utilisateur connecté lui-même).

create or replace function auth_church_id() returns uuid
language sql stable security definer
set search_path = public
as $$
  select church_id from profiles where id = auth.uid()
$$;

create or replace function auth_role() returns text
language sql stable security definer
set search_path = public
as $$
  select role from profiles where id = auth.uid()
$$;
-- ============================================================
-- CORRECTIF DE SÉCURITÉ CRITIQUE
-- ============================================================
-- FAILLE 1 (grave) : la policy "profiles_update" autorisait un
-- utilisateur à modifier N'IMPORTE QUEL champ de son propre profil,
-- y compris "role" et "church_id". Un utilisateur normal pouvait
-- donc s'auto-attribuer le rôle 'super_admin' ou se relier à
-- l'église d'un autre, et ainsi accéder à TOUTES les données de
-- TOUTES les églises.
--
-- Correctif : on autorise toujours la modification de son propre
-- profil (nom, email...), mais on empêche explicitement de changer
-- "role" et "church_id" via cette voie. Seule la fonction sécurisée
-- create_church_and_link_profile (SECURITY DEFINER) peut le faire.

drop policy if exists "profiles_update" on profiles;
create policy "profiles_update" on profiles for update
  using (id = auth.uid())
  with check (
    id = auth.uid()
    and role = auth_role()
    and church_id is not distinct from auth_church_id()
  );

-- FAILLE 2 (mineure) : la policy "churches_insert" était ouverte à
-- tout le monde ("with check (true)"), un reste d'avant qu'on passe
-- par la fonction sécurisée pour l'inscription. N'importe qui pouvait
-- insérer des lignes bidon directement dans la table "churches".
--
-- Correctif : seule une fonction SECURITY DEFINER (qui contourne le
-- RLS) ou un super_admin peut désormais créer une église directement.

drop policy if exists "churches_insert" on churches;
create policy "churches_insert" on churches for insert
  with check (auth_role() = 'super_admin');
-- Permet de savoir si un utilisateur a déjà vu la présentation de
-- bienvenue, pour ne l'afficher qu'une seule fois (et sur n'importe
-- quel appareil, puisque c'est stocké en base, pas juste localement).

alter table profiles add column if not exists onboarding_seen boolean default false;
