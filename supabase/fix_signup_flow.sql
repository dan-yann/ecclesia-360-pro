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
