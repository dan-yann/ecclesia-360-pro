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
