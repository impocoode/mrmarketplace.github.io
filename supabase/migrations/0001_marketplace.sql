create extension if not exists pgcrypto;

create type public.app_role as enum ('buyer','seller','admin','super_admin');
create type public.product_status as enum ('draft','pending_review','published','rejected','archived');
create type public.order_status as enum ('pending_payment','paid','completed','cancelled','refunded');
create type public.payment_status as enum ('pending','paid','failed','expired','refunded');
create type public.ticket_status as enum ('open','in_progress','resolved','closed');
create type public.ledger_entry_type as enum ('buyer_payment','seller_earning','platform_commission','refund','withdrawal','payout');

create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text not null check (char_length(full_name) between 2 and 100),
  avatar_url text,
  status text not null default 'active' check (status in ('active','suspended')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create table public.user_roles (
  user_id uuid not null references public.profiles(id) on delete cascade,
  role public.app_role not null default 'buyer',
  created_at timestamptz not null default now(),
  primary key (user_id, role)
);
create table public.seller_profiles (
  id uuid primary key default gen_random_uuid(), user_id uuid not null unique references public.profiles(id) on delete cascade,
  verification_status text not null default 'unverified' check (verification_status in ('unverified','pending','approved','rejected','suspended')),
  legal_name text, created_at timestamptz not null default now(), updated_at timestamptz not null default now()
);
create table public.stores (
  id uuid primary key default gen_random_uuid(), seller_id uuid not null unique references public.seller_profiles(id) on delete cascade,
  name text not null check (char_length(name) between 2 and 80), slug text not null unique,
  description text not null default '', logo_path text, banner_path text, is_public boolean not null default false,
  created_at timestamptz not null default now(), updated_at timestamptz not null default now()
);
create table public.categories (
  id uuid primary key default gen_random_uuid(), parent_id uuid references public.categories(id) on delete set null,
  name text not null, slug text not null unique, description text not null default '', is_active boolean not null default true,
  created_at timestamptz not null default now()
);
create table public.products (
  id uuid primary key default gen_random_uuid(), seller_id uuid not null references public.seller_profiles(id) on delete restrict,
  category_id uuid not null references public.categories(id) on delete restrict,
  name text not null check (char_length(name) between 3 and 160), slug text not null unique,
  description text not null, price numeric(14,2) not null check (price >= 0), discount_percent numeric(5,2) not null default 0 check (discount_percent between 0 and 100),
  stock integer check (stock is null or stock >= 0), status public.product_status not null default 'draft', featured boolean not null default false,
  rating numeric(3,2) not null default 0 check (rating between 0 and 5), sales_count bigint not null default 0 check (sales_count >= 0),
  created_at timestamptz not null default now(), updated_at timestamptz not null default now()
);
create index products_public_catalog_idx on public.products(status, category_id, created_at desc) where status='published';
create index products_seller_idx on public.products(seller_id, created_at desc);
create table public.product_images (
  id uuid primary key default gen_random_uuid(), product_id uuid not null references public.products(id) on delete cascade,
  storage_path text not null, alt_text text not null default '', sort_order integer not null default 0, unique(product_id, storage_path)
);
create table public.product_files (
  id uuid primary key default gen_random_uuid(), product_id uuid not null references public.products(id) on delete cascade,
  storage_path text not null, filename text not null, byte_size bigint not null check (byte_size > 0), mime_type text not null,
  created_at timestamptz not null default now()
);
create table public.carts (
  id uuid primary key default gen_random_uuid(), buyer_id uuid not null unique references public.profiles(id) on delete cascade,
  created_at timestamptz not null default now(), updated_at timestamptz not null default now()
);
create table public.cart_items (
  id uuid primary key default gen_random_uuid(), cart_id uuid not null references public.carts(id) on delete cascade,
  product_id uuid not null references public.products(id) on delete cascade, quantity integer not null default 1 check (quantity between 1 and 99),
  created_at timestamptz not null default now(), unique(cart_id, product_id)
);
create table public.orders (
  id uuid primary key default gen_random_uuid(), order_number text not null unique default ('MM-' || upper(substr(replace(gen_random_uuid()::text,'-',''),1,12))),
  buyer_id uuid not null references public.profiles(id) on delete restrict, subtotal numeric(14,2) not null check (subtotal >= 0), discount numeric(14,2) not null default 0 check (discount >= 0),
  total numeric(14,2) not null check (total >= 0), payment_status public.payment_status not null default 'pending', status public.order_status not null default 'pending_payment',
  expires_at timestamptz, created_at timestamptz not null default now(), updated_at timestamptz not null default now()
);
create index orders_buyer_idx on public.orders(buyer_id, created_at desc);
create table public.order_items (
  id uuid primary key default gen_random_uuid(), order_id uuid not null references public.orders(id) on delete restrict,
  product_id uuid references public.products(id) on delete set null, seller_id uuid not null references public.seller_profiles(id) on delete restrict,
  product_name_snapshot text not null, quantity integer not null check (quantity between 1 and 99),
  unit_price numeric(14,2) not null check (unit_price >= 0), commission_amount numeric(14,2) not null default 0 check (commission_amount >= 0),
  created_at timestamptz not null default now()
);
create table public.payments (
  id uuid primary key default gen_random_uuid(), order_id uuid not null unique references public.orders(id) on delete restrict,
  provider text not null check (provider in ('midtrans','xendit')), provider_reference text unique,
  status public.payment_status not null default 'pending', amount numeric(14,2) not null check (amount >= 0), expires_at timestamptz,
  idempotency_key text not null unique, created_at timestamptz not null default now(), updated_at timestamptz not null default now()
);
create table public.payment_events (
  id uuid primary key default gen_random_uuid(), payment_id uuid not null references public.payments(id) on delete restrict,
  provider_event_id text not null unique, event_type text not null, signature_verified boolean not null default false,
  payload jsonb not null default '{}', created_at timestamptz not null default now()
);
create table public.wallets (
  id uuid primary key default gen_random_uuid(), owner_id uuid not null references public.profiles(id) on delete restrict,
  currency char(3) not null default 'IDR' check (currency='IDR'), created_at timestamptz not null default now(), unique(owner_id,currency)
);
create table public.ledger_entries (
  id uuid primary key default gen_random_uuid(), wallet_id uuid not null references public.wallets(id) on delete restrict,
  order_id uuid references public.orders(id) on delete restrict, entry_type public.ledger_entry_type not null,
  amount numeric(14,2) not null check (amount > 0), reference text not null unique, metadata jsonb not null default '{}', created_at timestamptz not null default now()
);
create index ledger_wallet_idx on public.ledger_entries(wallet_id, created_at desc);
create table public.withdrawals (
  id uuid primary key default gen_random_uuid(), seller_id uuid not null references public.seller_profiles(id) on delete restrict,
  amount numeric(14,2) not null check (amount > 0), status text not null default 'pending' check (status in ('pending','approved','rejected','paid')),
  payout_reference text unique, reviewed_by uuid references public.profiles(id) on delete set null, created_at timestamptz not null default now(), updated_at timestamptz not null default now()
);
create table public.refunds (
  id uuid primary key default gen_random_uuid(), order_id uuid not null references public.orders(id) on delete restrict,
  requested_by uuid not null references public.profiles(id) on delete restrict, amount numeric(14,2) not null check (amount > 0),
  reason text not null, status text not null default 'requested' check (status in ('requested','approved','rejected','processed')),
  created_at timestamptz not null default now(), updated_at timestamptz not null default now()
);
create table public.reviews (
  id uuid primary key default gen_random_uuid(), product_id uuid not null references public.products(id) on delete cascade,
  buyer_id uuid not null references public.profiles(id) on delete cascade, order_item_id uuid not null unique references public.order_items(id) on delete restrict,
  rating smallint not null check (rating between 1 and 5), body text not null default '', created_at timestamptz not null default now(), unique(product_id,buyer_id)
);
create table public.wishlists (
  buyer_id uuid not null references public.profiles(id) on delete cascade, product_id uuid not null references public.products(id) on delete cascade,
  created_at timestamptz not null default now(), primary key(buyer_id,product_id)
);
create table public.coupons (
  id uuid primary key default gen_random_uuid(), code text not null unique, discount_percent numeric(5,2) not null check (discount_percent between 0 and 100),
  active boolean not null default false, starts_at timestamptz, expires_at timestamptz, max_redemptions integer check(max_redemptions is null or max_redemptions > 0),
  created_at timestamptz not null default now()
);
create table public.coupon_redemptions (
  id uuid primary key default gen_random_uuid(), coupon_id uuid not null references public.coupons(id) on delete restrict,
  buyer_id uuid not null references public.profiles(id) on delete restrict, order_id uuid not null unique references public.orders(id) on delete restrict,
  created_at timestamptz not null default now(), unique(coupon_id,buyer_id)
);
create table public.notifications (
  id uuid primary key default gen_random_uuid(), user_id uuid not null references public.profiles(id) on delete cascade,
  type text not null, title text not null, body text not null default '', read_at timestamptz, created_at timestamptz not null default now()
);
create index notifications_user_idx on public.notifications(user_id, created_at desc);
create table public.support_tickets (
  id uuid primary key default gen_random_uuid(), user_id uuid not null references public.profiles(id) on delete restrict,
  subject text not null check(char_length(subject) between 3 and 160), category text not null,
  priority text not null default 'normal' check(priority in ('low','normal','high','urgent')), status public.ticket_status not null default 'open',
  created_at timestamptz not null default now(), updated_at timestamptz not null default now()
);
create table public.support_messages (
  id uuid primary key default gen_random_uuid(), ticket_id uuid not null references public.support_tickets(id) on delete cascade,
  author_id uuid not null references public.profiles(id) on delete restrict, body text not null check(char_length(body) between 1 and 10000),
  created_at timestamptz not null default now()
);
create table public.admin_audit_logs (
  id uuid primary key default gen_random_uuid(), actor_id uuid not null references public.profiles(id) on delete restrict,
  action text not null, target_type text not null, target_id uuid, details jsonb not null default '{}', created_at timestamptz not null default now()
);
create table public.platform_settings (
  key text primary key, value jsonb not null, updated_by uuid references public.profiles(id) on delete set null, updated_at timestamptz not null default now()
);

create or replace function public.has_role(required public.app_role)
returns boolean language sql stable security definer set search_path = public
as $$ select exists (select 1 from public.user_roles where user_id = auth.uid() and role = required) $$;
create or replace function public.is_admin()
returns boolean language sql stable security definer set search_path = public
as $$ select public.has_role('admin') or public.has_role('super_admin') $$;
create or replace function public.current_seller_id()
returns uuid language sql stable security definer set search_path = public
as $$ select id from public.seller_profiles where user_id = auth.uid() $$;

create or replace function public.handle_new_user()
returns trigger language plpgsql security definer set search_path = public
as $$
begin
  insert into public.profiles(id,full_name) values(new.id,coalesce(nullif(trim(new.raw_user_meta_data->>'full_name'),''),'Pengguna MrMarket'));
  insert into public.user_roles(user_id,role) values(new.id,'buyer');
  return new;
end; $$;
create trigger on_auth_user_created after insert on auth.users for each row execute procedure public.handle_new_user();

alter table public.profiles enable row level security;
alter table public.user_roles enable row level security;
alter table public.seller_profiles enable row level security;
alter table public.stores enable row level security;
alter table public.categories enable row level security;
alter table public.products enable row level security;
alter table public.product_images enable row level security;
alter table public.product_files enable row level security;
alter table public.carts enable row level security;
alter table public.cart_items enable row level security;
alter table public.orders enable row level security;
alter table public.order_items enable row level security;
alter table public.payments enable row level security;
alter table public.payment_events enable row level security;
alter table public.wallets enable row level security;
alter table public.ledger_entries enable row level security;
alter table public.withdrawals enable row level security;
alter table public.refunds enable row level security;
alter table public.reviews enable row level security;
alter table public.wishlists enable row level security;
alter table public.coupons enable row level security;
alter table public.coupon_redemptions enable row level security;
alter table public.notifications enable row level security;
alter table public.support_tickets enable row level security;
alter table public.support_messages enable row level security;
alter table public.admin_audit_logs enable row level security;
alter table public.platform_settings enable row level security;

create policy "profiles select self or admin" on public.profiles for select using (id=auth.uid() or public.is_admin());
create policy "profiles update self" on public.profiles for update using(id=auth.uid()) with check(id=auth.uid());
create policy "roles select self or admin" on public.user_roles for select using(user_id=auth.uid() or public.is_admin());
create policy "seller profiles public approved or owner" on public.seller_profiles for select using(user_id=auth.uid() or verification_status='approved' or public.is_admin());
create policy "seller registration self" on public.seller_profiles for insert with check(user_id=auth.uid());
create policy "seller update self" on public.seller_profiles for update using(user_id=auth.uid()) with check(user_id=auth.uid());
create policy "public stores visible" on public.stores for select using(is_public or seller_id=public.current_seller_id() or public.is_admin());
create policy "stores owner manage" on public.stores for all using(seller_id=public.current_seller_id() or public.is_admin()) with check(seller_id=public.current_seller_id() or public.is_admin());
create policy "active categories public" on public.categories for select using(is_active or public.is_admin());
create policy "admin categories manage" on public.categories for all using(public.is_admin()) with check(public.is_admin());
create policy "published products public" on public.products for select using(status='published' or seller_id=public.current_seller_id() or public.is_admin());
create policy "seller products manage" on public.products for all using(seller_id=public.current_seller_id() or public.is_admin()) with check(seller_id=public.current_seller_id() or public.is_admin());
create policy "product images follow product visibility" on public.product_images for select using(exists(select 1 from public.products p where p.id=product_id and (p.status='published' or p.seller_id=public.current_seller_id() or public.is_admin())));
create policy "product image owner manage" on public.product_images for all using(exists(select 1 from public.products p where p.id=product_id and (p.seller_id=public.current_seller_id() or public.is_admin()))) with check(exists(select 1 from public.products p where p.id=product_id and (p.seller_id=public.current_seller_id() or public.is_admin())));
create policy "product files owner or purchased buyer" on public.product_files for select using(exists(select 1 from public.products p where p.id=product_id and (p.seller_id=public.current_seller_id() or public.is_admin())) or exists(select 1 from public.order_items oi join public.orders o on o.id=oi.order_id where oi.product_id=product_id and o.buyer_id=auth.uid() and o.payment_status='paid'));
create policy "product file owner manage" on public.product_files for all using(exists(select 1 from public.products p where p.id=product_id and (p.seller_id=public.current_seller_id() or public.is_admin()))) with check(exists(select 1 from public.products p where p.id=product_id and (p.seller_id=public.current_seller_id() or public.is_admin())));
create policy "cart owner" on public.carts for all using(buyer_id=auth.uid()) with check(buyer_id=auth.uid());
create policy "cart items owner" on public.cart_items for all using(exists(select 1 from public.carts c where c.id=cart_id and c.buyer_id=auth.uid())) with check(exists(select 1 from public.carts c where c.id=cart_id and c.buyer_id=auth.uid()));
create policy "orders buyer seller or admin" on public.orders for select using(buyer_id=auth.uid() or public.is_admin() or exists(select 1 from public.order_items oi where oi.order_id=id and oi.seller_id=public.current_seller_id()));
create policy "order items buyer seller admin" on public.order_items for select using(exists(select 1 from public.orders o where o.id=order_id and o.buyer_id=auth.uid()) or seller_id=public.current_seller_id() or public.is_admin());
create policy "payments owner/admin read" on public.payments for select using(exists(select 1 from public.orders o where o.id=order_id and o.buyer_id=auth.uid()) or public.is_admin());
create policy "payment events admin only" on public.payment_events for select using(public.is_admin());
create policy "wallet owner/admin read" on public.wallets for select using(owner_id=auth.uid() or public.is_admin());
create policy "ledger owner/admin read" on public.ledger_entries for select using(exists(select 1 from public.wallets w where w.id=wallet_id and w.owner_id=auth.uid()) or public.is_admin());
create policy "withdrawal seller/admin read" on public.withdrawals for select using(seller_id=public.current_seller_id() or public.is_admin());
create policy "withdrawal seller request" on public.withdrawals for insert with check(seller_id=public.current_seller_id());
create policy "refund buyer/admin read" on public.refunds for select using(requested_by=auth.uid() or public.is_admin());
create policy "refund buyer request" on public.refunds for insert with check(requested_by=auth.uid() and exists(select 1 from public.orders o where o.id=order_id and o.buyer_id=auth.uid()));
create policy "published reviews public" on public.reviews for select using(true);
create policy "buyer reviews own" on public.reviews for insert with check(buyer_id=auth.uid() and exists(select 1 from public.orders o join public.order_items oi on oi.order_id=o.id where oi.id=order_item_id and oi.product_id=product_id and o.buyer_id=auth.uid() and o.payment_status='paid'));
create policy "buyer review edit own" on public.reviews for update using(buyer_id=auth.uid()) with check(buyer_id=auth.uid());
create policy "wishlist owner" on public.wishlists for all using(buyer_id=auth.uid()) with check(buyer_id=auth.uid());
create policy "active coupons public" on public.coupons for select using(active or public.is_admin());
create policy "coupon redemptions owner/admin read" on public.coupon_redemptions for select using(buyer_id=auth.uid() or public.is_admin());
create policy "notifications owner" on public.notifications for all using(user_id=auth.uid()) with check(user_id=auth.uid());
create policy "ticket owner or admin" on public.support_tickets for select using(user_id=auth.uid() or public.is_admin());
create policy "ticket owner create" on public.support_tickets for insert with check(user_id=auth.uid());
create policy "ticket owner/admin update" on public.support_tickets for update using(user_id=auth.uid() or public.is_admin()) with check(user_id=auth.uid() or public.is_admin());
create policy "support messages ticket owner or admin" on public.support_messages for select using(exists(select 1 from public.support_tickets t where t.id=ticket_id and (t.user_id=auth.uid() or public.is_admin())));
create policy "support messages ticket owner create" on public.support_messages for insert with check(author_id=auth.uid() and exists(select 1 from public.support_tickets t where t.id=ticket_id and (t.user_id=auth.uid() or public.is_admin())));
create policy "admin audit admin read" on public.admin_audit_logs for select using(public.is_admin());
create policy "admin audit admin insert" on public.admin_audit_logs for insert with check(public.is_admin() and actor_id=auth.uid());
create policy "platform settings public read" on public.platform_settings for select using(key in ('storefront_banner','commission_public') or public.is_admin());
create policy "platform settings admin manage" on public.platform_settings for all using(public.is_admin()) with check(public.is_admin());

revoke insert, update, delete on public.user_roles from authenticated;
revoke insert, update, delete on public.ledger_entries from authenticated;
revoke insert, update, delete on public.payments from authenticated;
revoke insert, update, delete on public.payment_events from authenticated;
revoke insert, update, delete on public.wallets from authenticated;
revoke insert, update, delete on public.admin_audit_logs from authenticated;
