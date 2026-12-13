create table if not exists public.orders (
  id uuid primary key default gen_random_uuid(),
  user_id uuid,
  customer_name text,
  phone text,
  address text,
  items jsonb,
  total numeric,
  status text default 'pending',
  created_at timestamptz default now()
);

alter table public.orders
  add column if not exists user_id uuid,
  add column if not exists customer_name text,
  add column if not exists phone text,
  add column if not exists address text,
  add column if not exists items jsonb,
  add column if not exists total numeric,
  add column if not exists status text default 'pending',
  add column if not exists created_at timestamptz default now();

alter table public.orders enable row level security;

drop policy if exists "Allow public order inserts" on public.orders;
create policy "Allow public order inserts"
on public.orders
for insert
to anon, authenticated
with check (true);

notify pgrst, 'reload schema';
