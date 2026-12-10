-- El nombre que sale impreso en cada tarjeta. Lo pone el admin desde la tabla de Tarjetas.
-- Pegar completo en Supabase → SQL Editor → Run. Se puede correr más de una vez.

create table if not exists public.card_settings (
  airwallex_card_id text primary key,
  -- 26 caracteres: lo que cabe en una línea de la tarjeta.
  holder_name text check (char_length(holder_name) <= 26),
  updated_at timestamptz not null default now()
);

-- Seguridad: cada cliente solo lee el nombre de las tarjetas que puede ver.
-- Las escrituras las hace únicamente el servidor con la clave secreta.
alter table public.card_settings enable row level security;

drop policy if exists "card_settings: leer las de mis tarjetas" on public.card_settings;
create policy "card_settings: leer las de mis tarjetas"
  on public.card_settings for select
  to authenticated
  using (
    exists (
      select 1
      from public.card_assignments a
      where a.airwallex_card_id = card_settings.airwallex_card_id
        and a.user_id = (select auth.uid())
    )
  );
