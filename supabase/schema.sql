-- ═══════════════════════════════════════════════════════════════════════════
-- DONA LINGERIE — Schema completo do banco de dados (Supabase / PostgreSQL)
-- Execute este arquivo inteiro no SQL Editor do seu projeto Supabase.
-- ═══════════════════════════════════════════════════════════════════════════

-- ── Extensões ────────────────────────────────────────────────────────────────
create extension if not exists pgcrypto;

-- ═══════════════════════════════════════════════════════════════════════════
-- TABELAS
-- ═══════════════════════════════════════════════════════════════════════════

create table if not exists public.categories (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  slug text unique not null,
  description text,
  image text,
  created_at timestamptz not null default now()
);

create table if not exists public.products (
  id uuid primary key default gen_random_uuid(),
  category_id uuid references public.categories(id) on delete set null,
  name text not null,
  slug text unique not null,
  description text not null default '',
  price numeric(10, 2) not null default 0,
  compare_at_price numeric(10, 2),
  stock integer not null default 0,
  sizes text[] not null default '{}',
  colors jsonb not null default '[]',
  images text[] not null default '{}',
  featured boolean not null default false,
  active boolean not null default true,
  views integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index if not exists products_category_idx on public.products(category_id);
create index if not exists products_featured_idx on public.products(featured) where featured = true;
create index if not exists products_active_idx on public.products(active) where active = true;
create index if not exists products_views_idx on public.products(views desc);

create table if not exists public.featured_products (
  product_id uuid primary key references public.products(id) on delete cascade,
  position integer not null default 0,
  created_at timestamptz not null default now()
);

create table if not exists public.appointments (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  whatsapp text not null,
  address text not null,
  city text not null,
  date date not null,
  time text not null,
  size text,
  preferences text[] not null default '{}',
  notes text,
  status text not null default 'pendente'
    check (status in ('pendente', 'confirmado', 'concluido', 'cancelado')),
  created_at timestamptz not null default now()
);
create index if not exists appointments_status_idx on public.appointments(status);
create index if not exists appointments_date_idx on public.appointments(date);

create table if not exists public.testimonials (
  id uuid primary key default gen_random_uuid(),
  product_id uuid references public.products(id) on delete set null,
  name text not null,
  city text,
  text text not null,
  rating integer not null default 5 check (rating between 1 and 5),
  approved boolean not null default false,
  created_at timestamptz not null default now()
);
create index if not exists testimonials_approved_idx on public.testimonials(approved) where approved = true;

create table if not exists public.settings (
  key text primary key,
  value text not null default '',
  updated_at timestamptz not null default now()
);

create table if not exists public.coupons (
  id uuid primary key default gen_random_uuid(),
  code text unique not null,
  type text not null check (type in ('percent', 'fixed')),
  value numeric(10, 2) not null,
  valid_until date,
  active boolean not null default true,
  created_at timestamptz not null default now()
);

create table if not exists public.admins (
  id uuid primary key default gen_random_uuid(),
  user_id uuid unique,
  email text unique not null,
  created_at timestamptz not null default now()
);

create table if not exists public.orders (
  id uuid primary key default gen_random_uuid(),
  customer jsonb not null default '{}',
  items jsonb not null default '[]',
  subtotal numeric(10, 2) not null default 0,
  discount numeric(10, 2) not null default 0,
  total numeric(10, 2) not null default 0,
  coupon text,
  payment_method text not null default 'whatsapp',
  status text not null default 'pendente'
    check (status in ('pendente', 'aguardando_pagamento', 'pago', 'cancelado')),
  mp_payment_id text,
  created_at timestamptz not null default now()
);
create index if not exists orders_status_idx on public.orders(status);

create table if not exists public.leads (
  id uuid primary key default gen_random_uuid(),
  email text,
  whatsapp text,
  tag text not null default 'vip',
  created_at timestamptz not null default now()
);

-- ═══════════════════════════════════════════════════════════════════════════
-- FUNÇÕES
-- ═══════════════════════════════════════════════════════════════════════════

-- Verifica se o usuário autenticado é admin (usada nas policies RLS)
create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1 from public.admins
    where email = (auth.jwt() ->> 'email')
       or user_id = auth.uid()
  );
$$;

-- Incrementa visualizações de um produto (chamada pública, protegida por RPC)
create or replace function public.increment_views(p_product_id uuid)
returns void
language sql
security definer
set search_path = public
as $$
  update public.products set views = views + 1 where id = p_product_id;
$$;

-- Valida um cupom sem expor a tabela inteira
create or replace function public.validate_coupon(p_code text)
returns table (type text, value numeric)
language sql
stable
security definer
set search_path = public
as $$
  select c.type, c.value
  from public.coupons c
  where c.code = upper(trim(p_code))
    and c.active = true
    and (c.valid_until is null or c.valid_until >= current_date)
  limit 1;
$$;

-- updated_at automático
create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists products_updated_at on public.products;
create trigger products_updated_at before update on public.products
  for each row execute function public.set_updated_at();

drop trigger if exists settings_updated_at on public.settings;
create trigger settings_updated_at before update on public.settings
  for each row execute function public.set_updated_at();

-- ═══════════════════════════════════════════════════════════════════════════
-- ROW LEVEL SECURITY
-- ═══════════════════════════════════════════════════════════════════════════

alter table public.categories enable row level security;
alter table public.products enable row level security;
alter table public.featured_products enable row level security;
alter table public.appointments enable row level security;
alter table public.testimonials enable row level security;
alter table public.settings enable row level security;
alter table public.coupons enable row level security;
alter table public.admins enable row level security;
alter table public.orders enable row level security;
alter table public.leads enable row level security;

-- ── categories & products: leitura pública, escrita só admin ────────────────
drop policy if exists "categories_public_read" on public.categories;
create policy "categories_public_read" on public.categories for select using (true);
drop policy if exists "categories_admin_write" on public.categories;
create policy "categories_admin_write" on public.categories for all using (public.is_admin()) with check (public.is_admin());

drop policy if exists "products_public_read" on public.products;
create policy "products_public_read" on public.products for select using (true);
drop policy if exists "products_admin_write" on public.products;
create policy "products_admin_write" on public.products for all using (public.is_admin()) with check (public.is_admin());

drop policy if exists "featured_public_read" on public.featured_products;
create policy "featured_public_read" on public.featured_products for select using (true);
drop policy if exists "featured_admin_write" on public.featured_products;
create policy "featured_admin_write" on public.featured_products for all using (public.is_admin()) with check (public.is_admin());

-- ── settings: leitura pública, escrita só admin ─────────────────────────────
drop policy if exists "settings_public_read" on public.settings;
create policy "settings_public_read" on public.settings for select using (true);
drop policy if exists "settings_admin_write" on public.settings;
create policy "settings_admin_write" on public.settings for all using (public.is_admin()) with check (public.is_admin());

-- ── appointments: qualquer visitante solicita; só admin gerencia ────────────
drop policy if exists "appointments_public_insert" on public.appointments;
create policy "appointments_public_insert" on public.appointments for insert with check (true);
drop policy if exists "appointments_admin_all" on public.appointments;
create policy "appointments_admin_all" on public.appointments for all using (public.is_admin()) with check (public.is_admin());

-- ── testimonials: público lê aprovados e envia avaliações; admin gerencia ───
drop policy if exists "testimonials_public_read" on public.testimonials;
create policy "testimonials_public_read" on public.testimonials for select using (approved = true or public.is_admin());
drop policy if exists "testimonials_public_insert" on public.testimonials;
create policy "testimonials_public_insert" on public.testimonials for insert with check (true);
drop policy if exists "testimonials_admin_write" on public.testimonials;
create policy "testimonials_admin_write" on public.testimonials for all using (public.is_admin()) with check (public.is_admin());

-- ── coupons: nunca expostos — validação via RPC validate_coupon ─────────────
drop policy if exists "coupons_admin_all" on public.coupons;
create policy "coupons_admin_all" on public.coupons for all using (public.is_admin()) with check (public.is_admin());

-- ── admins: o próprio admin pode consultar seu registro ─────────────────────
drop policy if exists "admins_self_read" on public.admins;
create policy "admins_self_read" on public.admins for select
  using (email = (auth.jwt() ->> 'email') or user_id = auth.uid() or public.is_admin());

-- ── orders: criação pública (checkout); leitura/gestão só admin ─────────────
drop policy if exists "orders_public_insert" on public.orders;
create policy "orders_public_insert" on public.orders for insert with check (true);
drop policy if exists "orders_admin_all" on public.orders;
create policy "orders_admin_all" on public.orders for all using (public.is_admin()) with check (public.is_admin());

-- ── leads: inscrição pública (Clube VIP); leitura só admin ──────────────────
drop policy if exists "leads_public_insert" on public.leads;
create policy "leads_public_insert" on public.leads for insert with check (true);
drop policy if exists "leads_admin_read" on public.leads;
create policy "leads_admin_read" on public.leads for select using (public.is_admin());

-- Permissões das funções RPC
grant execute on function public.increment_views(uuid) to anon, authenticated;
grant execute on function public.validate_coupon(text) to anon, authenticated;

-- ═══════════════════════════════════════════════════════════════════════════
-- SEED — Dados iniciais
-- ═══════════════════════════════════════════════════════════════════════════

insert into public.categories (name, slug, description) values
  ('Conjuntos', 'conjuntos', 'Conjuntos coordenados para todos os momentos.'),
  ('Básicas', 'basicas', 'Conforto essencial para o dia a dia.'),
  ('Sensuais', 'sensuais', 'Peças ousadas para noites inesquecíveis.'),
  ('Renda', 'renda', 'A delicadeza da renda em cada detalhe.'),
  ('Plus Size', 'plus-size', 'Beleza e conforto para todos os corpos.'),
  ('Modeladores', 'modeladores', 'Modelagem perfeita com total conforto.'),
  ('Pijamas', 'pijamas', 'Noites elegantes em cetim e renda.')
on conflict (slug) do nothing;

insert into public.settings (key, value) values
  ('announcement_text', 'Atendimento domiciliar exclusivo • Compre online ou receba nossa consultora em casa'),
  ('hero_badge', 'Boutique de Lingerie & Atendimento Domiciliar'),
  ('hero_title', 'Dona Lingerie'),
  ('hero_subtitle', 'Experimente elegância, conforto e exclusividade sem sair de casa.'),
  ('hero_cta_primary_label', 'Comprar Online'),
  ('hero_cta_primary_url', '/loja'),
  ('hero_cta_secondary_label', 'Agendar Visita Exclusiva'),
  ('hero_cta_secondary_url', '/agendamento'),
  ('promo_enabled', 'false'),
  ('promo_title', 'Coleção Noite Dourada'),
  ('promo_text', 'Peças em renda e cetim com detalhes dourados, feitas para momentos inesquecíveis.'),
  ('promo_cta_label', 'Descobrir a Coleção'),
  ('promo_cta_url', '/loja'),
  ('whatsapp', '5511999999999'),
  ('whatsapp_message', 'Olá! Vim pelo site da Dona Lingerie e gostaria de saber mais sobre as peças.'),
  ('appointment_message', 'Olá, acabei de solicitar uma visita exclusiva da Dona Lingerie.'),
  ('email', 'contato@donalingerie.com.br'),
  ('address', 'Atendimento domiciliar em toda a região'),
  ('hours', 'Segunda a Sábado • 9h às 19h'),
  ('instagram', ''),
  ('facebook', ''),
  ('tiktok', ''),
  ('vacation_mode', 'false'),
  ('vacation_message', 'No momento não estamos realizando visitas domiciliares. Entre em contato pelo WhatsApp.'),
  ('free_shipping_from', '299')
on conflict (key) do nothing;

-- Produtos de exemplo (fotos são adicionadas pelo painel via Cloudinary)
insert into public.products (name, slug, description, price, compare_at_price, stock, sizes, colors, featured, active, category_id)
select
  'Conjunto Renda Aurora', 'conjunto-renda-aurora',
  'Conjunto em renda francesa com bojo estruturado, alças reguláveis e acabamento dourado.',
  189.90, 239.90, 14, array['P','M','G','GG'],
  '[{"name":"Preto","hex":"#1A1A1A"},{"name":"Champanhe","hex":"#F3E9D7"}]'::jsonb,
  true, true, c.id
from public.categories c where c.slug = 'renda'
on conflict (slug) do nothing;

insert into public.products (name, slug, description, price, stock, sizes, colors, featured, active, category_id)
select
  'Conjunto Cetim Charme', 'conjunto-cetim-charme',
  'Cetim acetinado com aplicações de renda e laços dourados.',
  219.90, 9, array['P','M','G'],
  '[{"name":"Vinho","hex":"#6E1E2B"},{"name":"Preto","hex":"#1A1A1A"}]'::jsonb,
  true, true, c.id
from public.categories c where c.slug = 'sensuais'
on conflict (slug) do nothing;

insert into public.products (name, slug, description, price, compare_at_price, stock, sizes, colors, featured, active, category_id)
select
  'Conjunto Plus Belle', 'conjunto-plus-belle',
  'Sustentação reforçada sem aro, laterais largas e renda macia.',
  149.90, 189.90, 11, array['GG','XG','46','48','50','52','54'],
  '[{"name":"Vinho","hex":"#6E1E2B"},{"name":"Preto","hex":"#1A1A1A"}]'::jsonb,
  true, true, c.id
from public.categories c where c.slug = 'plus-size'
on conflict (slug) do nothing;

insert into public.testimonials (name, city, text, rating, approved) values
  ('Mariana S.', 'São Paulo', 'A experiência de receber a consultora em casa mudou minha relação com lingerie. Provei tudo com calma, sem pressão nenhuma.', 5, true),
  ('Camila R.', 'Campinas', 'As peças são ainda mais bonitas pessoalmente. O atendimento foi de outro nível — me senti em uma boutique de luxo.', 5, true),
  ('Fernanda L.', 'Santos', 'Sou plus size e a consultora levou opções perfeitas para o meu corpo. Chorei de felicidade!', 5, true)
on conflict do nothing;

insert into public.coupons (code, type, value, active) values
  ('BEMVINDA10', 'percent', 10, true)
on conflict (code) do nothing;

-- ═══════════════════════════════════════════════════════════════════════════
-- IMPORTANTE — Cadastre a primeira administradora:
-- 1. Crie o usuário em Authentication → Users → Add User (e-mail + senha)
-- 2. Depois execute (trocando pelo e-mail real):
--
--   insert into public.admins (email) values ('seu-email@dominio.com');
--
-- ═══════════════════════════════════════════════════════════════════════════
