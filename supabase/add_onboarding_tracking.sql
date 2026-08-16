-- Permet de savoir si un utilisateur a déjà vu la présentation de
-- bienvenue, pour ne l'afficher qu'une seule fois (et sur n'importe
-- quel appareil, puisque c'est stocké en base, pas juste localement).

alter table profiles add column if not exists onboarding_seen boolean default false;
