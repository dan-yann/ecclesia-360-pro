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
