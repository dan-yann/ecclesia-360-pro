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
