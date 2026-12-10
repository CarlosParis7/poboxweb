-- ============================================================
-- Urban Box — esquema completo para una base de datos NUEVA.
-- Reemplaza los scripts sueltos supabase_*.sql de la raíz.
--
-- Roles:
--   admin  → ve y edita todo lo de su empresa (company_id)
--   client → solo lee SUS paquetes, facturas y su ficha de cliente
--            (users.customer_id), nunca los de otros clientes.
-- ============================================================

-- ─── Tablas ──────────────────────────────────────────────────
create table public.companies (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  domain text,
  primary_color text default '#6366f1',
  created_at timestamptz default now()
);

create table public.customers (
  id uuid primary key default gen_random_uuid(),
  company_id uuid references public.companies(id) on delete cascade,
  name text not null,
  type text default 'Personal',
  plan text default 'Estándar',
  email text,
  phone text,
  locker_id text,
  balance numeric(12,2) default 0,
  created_at timestamptz default now()
);

-- Perfil de cada usuario de Supabase Auth.
create table public.users (
  id uuid primary key references auth.users(id) on delete cascade,
  company_id uuid references public.companies(id) on delete set null,
  customer_id uuid references public.customers(id) on delete set null,
  email text,
  name text,
  phone text,
  locker_id text,
  avatar_initials text,
  role text not null default 'client' check (role in ('admin', 'client')),
  created_at timestamptz default now()
);

create table public.packages (
  id uuid primary key default gen_random_uuid(),
  company_id uuid references public.companies(id) on delete cascade,
  customer_id uuid references public.customers(id) on delete set null,
  tracking_number text not null,
  status text default 'En Almacén',
  type text default 'Casillero',
  weight text default '0 lb',
  description text,
  created_at timestamptz default now()
);

create table public.invoices (
  id uuid primary key default gen_random_uuid(),
  company_id uuid references public.companies(id) on delete cascade,
  customer_id uuid references public.customers(id) on delete set null,
  invoice_number text not null,
  date date default current_date,
  due_date date,
  amount numeric(12,2) default 0,
  status text default 'Pendiente',
  created_at timestamptz default now()
);

create table public.invoice_items (
  id uuid primary key default gen_random_uuid(),
  invoice_id uuid references public.invoices(id) on delete cascade,
  description text not null,
  amount numeric(12,2) not null
);

create table public.quotes (
  id uuid primary key default gen_random_uuid(),
  company_id uuid references public.companies(id) on delete cascade,
  customer_id uuid references public.customers(id) on delete set null,
  quote_number text not null,
  client_name text,
  type text default 'Aéreo',
  origin text,
  destination text,
  total numeric(12,2) default 0,
  cost numeric(12,2) default 0,
  status text default 'Pendiente',
  date date default current_date,
  created_at timestamptz default now()
);

create table public.operations (
  id uuid primary key default gen_random_uuid(),
  company_id uuid references public.companies(id) on delete cascade,
  customer_id uuid references public.customers(id) on delete set null,
  quote_id uuid references public.quotes(id) on delete set null,
  operation_number text not null,
  client_name text,
  type text default 'Aéreo',
  status text default 'borrador',
  origin text,
  destination text,
  profit numeric(12,2) default 0,
  created_at timestamptz default now()
);

create table public.operation_logs (
  id uuid primary key default gen_random_uuid(),
  operation_id uuid references public.operations(id) on delete cascade,
  old_status text,
  new_status text not null,
  changed_by text default 'Admin',
  changed_at timestamptz default now()
);

create table public.providers (
  id uuid primary key default gen_random_uuid(),
  company_id uuid references public.companies(id) on delete cascade,
  name text not null,
  type text default 'agente_carga',
  contact_name text,
  phone text,
  email text,
  status text default 'activo',
  created_at timestamptz default now()
);

create table public.documents (
  id uuid primary key default gen_random_uuid(),
  company_id uuid references public.companies(id) on delete cascade,
  operation_id uuid references public.operations(id) on delete set null,
  name text not null,
  type text default 'otro',
  url text,
  created_at timestamptz default now()
);

-- ─── Índices de foreign keys ─────────────────────────────────
create index on public.customers (company_id);
create index on public.users (company_id);
create index on public.users (customer_id);
create index on public.packages (company_id);
create index on public.packages (customer_id);
create index on public.invoices (company_id);
create index on public.invoices (customer_id);
create index on public.invoice_items (invoice_id);
create index on public.quotes (company_id);
create index on public.quotes (customer_id);
create index on public.operations (company_id);
create index on public.operations (customer_id);
create index on public.operations (quote_id);
create index on public.operation_logs (operation_id);
create index on public.providers (company_id);
create index on public.documents (company_id);
create index on public.documents (operation_id);

-- ─── Perfil automático al registrarse en Auth ────────────────
-- Todo usuario nuevo nace como 'client' sin empresa (no ve nada)
-- hasta que un admin le asigna company_id / customer_id.
create function public.handle_new_user()
returns trigger language plpgsql security definer set search_path = ''
as $$
begin
  insert into public.users (id, email) values (new.id, new.email);
  return new;
end;
$$;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- ─── Helpers para RLS ────────────────────────────────────────
create function public.my_company_id() returns uuid
language sql stable security definer set search_path = ''
as $$ select company_id from public.users where id = (select auth.uid()) $$;

create function public.my_customer_id() returns uuid
language sql stable security definer set search_path = ''
as $$ select customer_id from public.users where id = (select auth.uid()) $$;

create function public.is_admin() returns boolean
language sql stable security definer set search_path = ''
as $$ select exists (select 1 from public.users where id = (select auth.uid()) and role = 'admin') $$;

revoke execute on function public.handle_new_user(), public.my_company_id(),
  public.my_customer_id(), public.is_admin() from public, anon;
revoke execute on function public.handle_new_user() from authenticated;
grant execute on function public.my_company_id(), public.my_customer_id(),
  public.is_admin() to authenticated;

-- ─── RLS ─────────────────────────────────────────────────────
-- Sin políticas para anon: los visitantes no autenticados no leen nada.
alter table public.companies      enable row level security;
alter table public.users          enable row level security;
alter table public.customers      enable row level security;
alter table public.packages       enable row level security;
alter table public.invoices       enable row level security;
alter table public.invoice_items  enable row level security;
alter table public.quotes         enable row level security;
alter table public.operations     enable row level security;
alter table public.operation_logs enable row level security;
alter table public.providers      enable row level security;
alter table public.documents      enable row level security;

create policy companies_select on public.companies for select to authenticated
  using (id = (select public.my_company_id()));

create policy users_select on public.users for select to authenticated
  using (id = (select auth.uid())
         or (company_id = (select public.my_company_id()) and (select public.is_admin())));

-- Cada usuario edita solo su nombre/teléfono/iniciales. role, company_id y
-- customer_id quedan fuera del GRANT: nadie puede auto-ascenderse a admin.
create policy users_update_own on public.users for update to authenticated
  using (id = (select auth.uid())) with check (id = (select auth.uid()));
revoke update on public.users from authenticated, anon;
grant update (name, phone, avatar_initials) on public.users to authenticated;

-- Escritura: solo admins de la empresa, en todas las tablas con company_id.
do $$
declare t text;
begin
  foreach t in array array['customers','packages','invoices','quotes','operations','providers','documents'] loop
    execute format('create policy %I on public.%I for insert to authenticated
      with check (company_id = (select public.my_company_id()) and (select public.is_admin()))', t || '_insert', t);
    execute format('create policy %I on public.%I for update to authenticated
      using (company_id = (select public.my_company_id()) and (select public.is_admin()))
      with check (company_id = (select public.my_company_id()))', t || '_update', t);
    execute format('create policy %I on public.%I for delete to authenticated
      using (company_id = (select public.my_company_id()) and (select public.is_admin()))', t || '_delete', t);
  end loop;
end $$;

-- Lectura: admins ven todo lo de su empresa; clientes solo lo suyo.
create policy packages_select on public.packages for select to authenticated
  using (company_id = (select public.my_company_id())
         and ((select public.is_admin()) or customer_id = (select public.my_customer_id())));

create policy invoices_select on public.invoices for select to authenticated
  using (company_id = (select public.my_company_id())
         and ((select public.is_admin()) or customer_id = (select public.my_customer_id())));

create policy customers_select on public.customers for select to authenticated
  using (company_id = (select public.my_company_id())
         and ((select public.is_admin()) or id = (select public.my_customer_id())));

create policy quotes_select on public.quotes for select to authenticated
  using (company_id = (select public.my_company_id()) and (select public.is_admin()));
create policy operations_select on public.operations for select to authenticated
  using (company_id = (select public.my_company_id()) and (select public.is_admin()));
create policy providers_select on public.providers for select to authenticated
  using (company_id = (select public.my_company_id()) and (select public.is_admin()));
create policy documents_select on public.documents for select to authenticated
  using (company_id = (select public.my_company_id()) and (select public.is_admin()));

-- Hijas: heredan el acceso de su padre (la RLS del padre aplica dentro del EXISTS).
create policy invoice_items_select on public.invoice_items for select to authenticated
  using (exists (select 1 from public.invoices i where i.id = invoice_id));
create policy invoice_items_write on public.invoice_items for all to authenticated
  using ((select public.is_admin()) and exists (select 1 from public.invoices i where i.id = invoice_id))
  with check ((select public.is_admin()) and exists (select 1 from public.invoices i where i.id = invoice_id));

create policy operation_logs_select on public.operation_logs for select to authenticated
  using (exists (select 1 from public.operations o where o.id = operation_id));
create policy operation_logs_insert on public.operation_logs for insert to authenticated
  with check (exists (select 1 from public.operations o where o.id = operation_id));

-- ─── Empresa inicial ─────────────────────────────────────────
insert into public.companies (name) values ('Urban Box');

-- ─── Vincular cliente al confirmar su correo ─────────────────
-- Registro desde la landing: crea su ficha de cliente con casillero BOXU####.
-- Si el admin ya lo había creado con ese correo, lo vincula a esa ficha.
create sequence public.locker_seq start 2001;

create function public.link_customer()
returns trigger language plpgsql security definer set search_path = ''
as $$
declare
  c public.customers;
begin
  -- Solo al confirmar el correo por primera vez (prueba que el email es suyo).
  if new.email_confirmed_at is null
     or (tg_op = 'UPDATE' and old.email_confirmed_at is not null) then
    return new;
  end if;
  -- Admins y perfiles ya vinculados no se tocan.
  if exists (select 1 from public.users u
             where u.id = new.id and (u.customer_id is not null or u.role = 'admin')) then
    return new;
  end if;

  -- ¿El admin ya lo había registrado con ese correo?
  select * into c from public.customers
   where lower(email) = lower(new.email) order by created_at limit 1;

  if not found then
    -- ponytail: una sola empresa (single-tenant); con varias, elegir por dominio/slug.
    insert into public.customers (company_id, name, email, phone)
    select co.id,
           coalesce(nullif(new.raw_user_meta_data->>'name', ''),
                    nullif(new.raw_user_meta_data->>'full_name', ''),
                    split_part(new.email, '@', 1)),
           new.email,
           new.raw_user_meta_data->>'phone'
      from public.companies co order by co.created_at limit 1
    returning * into c;
  end if;

  if c.locker_id is null then
    update public.customers set locker_id = 'BOXU' || nextval('public.locker_seq')
     where id = c.id returning * into c;
  end if;

  update public.users
     set company_id = c.company_id, customer_id = c.id,
         name = c.name, phone = c.phone, locker_id = c.locker_id
   where id = new.id;
  return new;
end;
$$;

revoke execute on function public.link_customer() from public, anon, authenticated;

-- Nombre > 'on_auth_user_created' para correr después de crear el perfil.
create trigger on_auth_user_link
  after insert or update of email_confirmed_at on auth.users
  for each row execute function public.link_customer();

-- ─── Integridad de datos ────────────────────────────────────
alter table public.packages alter column status set default 'En Miami';
alter table public.packages alter column status set not null;
alter table public.packages add constraint packages_status_check
  check (status in ('En Miami','En Tránsito','En Aduana','Listo para Retiro','Entregado'));
create unique index packages_company_tracking_key on public.packages (company_id, tracking_number);

alter table public.customers alter column locker_id set default 'BOXU' || nextval('public.locker_seq');
create unique index customers_locker_key on public.customers (locker_id);
create unique index customers_company_email_key on public.customers (company_id, lower(email)) where email is not null;

-- ─── Facturas: numeración y creación atómica ────────────────
create sequence public.invoice_seq;
alter table public.invoices alter column invoice_number set default 'INV-' || lpad(nextval('public.invoice_seq')::text, 5, '0');
create unique index invoices_company_number_key on public.invoices (company_id, invoice_number);
alter table public.invoices alter column status set not null;
alter table public.invoices add constraint invoices_status_check check (status in ('Pendiente','Pagada','Vencida','Anulada'));
grant usage on sequence public.invoice_seq, public.locker_seq to authenticated;

create function public.create_invoice(p_customer uuid, p_date date, p_due date, p_items jsonb)
returns public.invoices language plpgsql security invoker set search_path = '' as $$
declare inv public.invoices;
begin
  if jsonb_array_length(p_items) = 0 then
    raise exception 'La factura necesita al menos una línea';
  end if;
  insert into public.invoices (company_id, customer_id, date, due_date, amount, status)
  values (public.my_company_id(), p_customer, p_date, p_due,
          (select sum((i->>'amount')::numeric) from jsonb_array_elements(p_items) i), 'Pendiente')
  returning * into inv;
  insert into public.invoice_items (invoice_id, description, amount)
  select inv.id, i->>'description', (i->>'amount')::numeric from jsonb_array_elements(p_items) i;
  return inv;
end;
$$;
revoke execute on function public.create_invoice(uuid, date, date, jsonb) from public, anon;
grant execute on function public.create_invoice(uuid, date, date, jsonb) to authenticated;

-- ─── Rastreo público (solo estado, por número exacto) ───────
alter table public.packages add column if not exists updated_at timestamptz not null default now();

create or replace function public.touch_updated_at() returns trigger
language plpgsql set search_path = '' as $$
begin new.updated_at := now(); return new; end $$;
revoke execute on function public.touch_updated_at() from public, anon, authenticated;

create trigger packages_touch before update on public.packages
for each row execute function public.touch_updated_at();

create or replace function public.track_package(p_tracking text)
returns table (tracking_number text, status text, received_at timestamptz, updated_at timestamptz)
language sql stable security definer set search_path = '' as $$
  select p.tracking_number, p.status, p.created_at, p.updated_at
  from public.packages p
  where upper(p.tracking_number) = upper(trim(p_tracking))
    and length(trim(p_tracking)) >= 6
  limit 1;
$$;
revoke execute on function public.track_package(text) from public;
grant execute on function public.track_package(text) to anon, authenticated;

-- Último WhatsApp de bienvenida enviado (función whatsapp-welcome; máximo uno cada 10 min).
alter table public.users add column if not exists whatsapp_sent_at timestamptz;

-- ─── Prealertas: el cliente avisa la guía antes de que llegue a Miami ───
-- track-carrier (Edge Function) consulta 17TRACK y guarda estado y eventos del transportista.
create table public.prealerts (
  id uuid primary key default gen_random_uuid(),
  company_id uuid not null references public.companies(id) on delete cascade,
  customer_id uuid not null references public.customers(id) on delete cascade,
  tracking_number text not null check (length(tracking_number) between 6 and 40),
  description text check (length(description) <= 120),
  carrier text,
  carrier_status text,
  carrier_events jsonb not null default '[]',
  checked_at timestamptz,
  created_at timestamptz not null default now(),
  unique (customer_id, tracking_number)
);
create index on public.prealerts (company_id, tracking_number);

alter table public.prealerts enable row level security;
create policy prealerts_select on public.prealerts for select to authenticated
  using (company_id = (select public.my_company_id())
         and ((select public.is_admin()) or customer_id = (select public.my_customer_id())));
create policy prealerts_insert on public.prealerts for insert to authenticated
  with check (company_id = (select public.my_company_id()) and customer_id = (select public.my_customer_id()));
create policy prealerts_delete on public.prealerts for delete to authenticated
  using (customer_id = (select public.my_customer_id()) or
         (company_id = (select public.my_company_id()) and (select public.is_admin())));

-- Los datos del transportista los escribe solo la función track-carrier (service role).
revoke all on public.prealerts from anon, authenticated;
grant select, delete on public.prealerts to authenticated;
grant insert (company_id, customer_id, tracking_number, description) on public.prealerts to authenticated;

-- ─── Avisos de cambio de estado (Edge Function notify-status) ───
create extension if not exists pg_net with schema extensions;
alter table public.packages add column if not exists notified_status text;

create or replace function public.notify_package_status() returns trigger
language plpgsql security definer set search_path = '' as $$
begin
  if new.customer_id is not null and new.status is distinct from new.notified_status then
    perform net.http_post(
      url := 'https://ymexpgveqblfbmouojhl.supabase.co/functions/v1/notify-status',
      body := jsonb_build_object('package_id', new.id),
      headers := '{"Content-Type": "application/json"}'::jsonb
    );
  end if;
  return new;
end $$;
revoke execute on function public.notify_package_status() from public, anon, authenticated;

create trigger packages_notify after insert or update of status, customer_id on public.packages
for each row execute function public.notify_package_status();

-- ─── Aviso de pago del cliente (Yappy / transferencia) ──────
alter table public.invoices
  add column if not exists payment_reported_at timestamptz,
  add column if not exists payment_method text check (payment_method in ('Yappy', 'Transferencia', 'Otro')),
  add column if not exists payment_ref text check (length(payment_ref) <= 60);

-- El cliente avisa que pagó; el admin lo confirma marcando la factura Pagada.
create or replace function public.report_payment(p_invoice uuid, p_method text, p_ref text)
returns boolean language sql security definer set search_path = '' as $$
  with u as (
    update public.invoices
       set payment_reported_at = now(), payment_method = p_method, payment_ref = nullif(trim(p_ref), '')
     where id = p_invoice
       and customer_id = public.my_customer_id()
       and status in ('Pendiente', 'Vencida')
    returning 1)
  select exists (select 1 from u);
$$;
revoke execute on function public.report_payment(uuid, text, text) from public, anon;
grant execute on function public.report_payment(uuid, text, text) to authenticated;

-- ── Ofertas por correo (migración offer_emails) ──
alter table public.users
  add column if not exists offers_email boolean not null default true,
  add column if not exists unsub_token uuid not null default gen_random_uuid();
create unique index if not exists users_unsub_token_key on public.users (unsub_token);
grant update (offers_email) on public.users to authenticated;

create table if not exists public.offer_campaigns (
  id uuid primary key default gen_random_uuid(),
  company_id uuid not null references public.companies(id) on delete cascade,
  subject text not null check (char_length(subject) between 3 and 120),
  title text not null check (char_length(title) between 3 and 120),
  body text not null check (char_length(body) between 3 and 2000),
  cta_label text check (char_length(cta_label) <= 40),
  cta_url text check (cta_url ~ '^https://'),
  sent_count int not null default 0,
  created_by uuid references public.users(id) on delete set null,
  created_at timestamptz not null default now()
);
alter table public.offer_campaigns enable row level security;
create policy offer_campaigns_select on public.offer_campaigns for select to authenticated
  using (company_id = (select public.my_company_id()) and (select public.is_admin()));
grant select on public.offer_campaigns to authenticated;
create index if not exists offer_campaigns_company_idx on public.offer_campaigns (company_id, created_at desc);

-- ── Mi Cuenta (migración account_settings) ──
alter table public.users
  add column if not exists avatar_url text check (avatar_url ~ '^https://'),
  add column if not exists company_name text check (char_length(company_name) <= 120),
  add column if not exists tax_id text check (char_length(tax_id) <= 30),
  add column if not exists tax_dv text check (char_length(tax_dv) <= 4),
  add column if not exists notify_email boolean not null default true,
  add column if not exists notify_whatsapp boolean not null default true,
  add column if not exists delivery_mode text not null default 'pickup' check (delivery_mode in ('pickup', 'delivery'));
grant update (avatar_url, company_name, tax_id, tax_dv, notify_email, notify_whatsapp, delivery_mode) on public.users to authenticated;

create or replace function public.sync_customer_name() returns trigger
language plpgsql security definer set search_path = '' as $$
begin
  if new.customer_id is not null and new.name is distinct from old.name and char_length(trim(new.name)) > 0 then
    update public.customers set name = trim(new.name) where id = new.customer_id;
  end if;
  return new;
end $$;
revoke execute on function public.sync_customer_name() from public, anon, authenticated;
drop trigger if exists users_sync_customer_name on public.users;
create trigger users_sync_customer_name after update of name on public.users
  for each row execute function public.sync_customer_name();

create table if not exists public.delivery_addresses (
  id uuid primary key default gen_random_uuid(),
  company_id uuid not null default public.my_company_id() references public.companies(id) on delete cascade,
  user_id uuid not null default auth.uid() references public.users(id) on delete cascade,
  label text not null check (char_length(label) between 1 and 40),
  recipient text not null check (char_length(recipient) between 2 and 80),
  phone text check (char_length(phone) <= 20),
  province text not null check (char_length(province) between 2 and 40),
  district text not null check (char_length(district) between 2 and 60),
  address text not null check (char_length(address) between 5 and 200),
  reference text check (char_length(reference) <= 200),
  is_default boolean not null default false,
  created_at timestamptz not null default now()
);
create unique index if not exists delivery_addresses_one_default on public.delivery_addresses (user_id) where is_default;
create index if not exists delivery_addresses_user_idx on public.delivery_addresses (user_id);
alter table public.delivery_addresses enable row level security;
create policy delivery_addresses_select on public.delivery_addresses for select to authenticated
  using (user_id = (select auth.uid()) or (company_id = (select public.my_company_id()) and (select public.is_admin())));
create policy delivery_addresses_insert on public.delivery_addresses for insert to authenticated
  with check (user_id = (select auth.uid()) and company_id = (select public.my_company_id()));
create policy delivery_addresses_update on public.delivery_addresses for update to authenticated
  using (user_id = (select auth.uid())) with check (user_id = (select auth.uid()));
create policy delivery_addresses_delete on public.delivery_addresses for delete to authenticated
  using (user_id = (select auth.uid()));
grant select, delete on public.delivery_addresses to authenticated;
grant insert (label, recipient, phone, province, district, address, reference, is_default) on public.delivery_addresses to authenticated;
grant update (label, recipient, phone, province, district, address, reference, is_default) on public.delivery_addresses to authenticated;

create table if not exists public.authorized_people (
  id uuid primary key default gen_random_uuid(),
  company_id uuid not null default public.my_company_id() references public.companies(id) on delete cascade,
  user_id uuid not null default auth.uid() references public.users(id) on delete cascade,
  name text not null check (char_length(name) between 2 and 80),
  id_number text not null check (char_length(id_number) between 4 and 30),
  phone text check (char_length(phone) <= 20),
  code uuid not null unique default gen_random_uuid(),
  created_at timestamptz not null default now()
);
create index if not exists authorized_people_user_idx on public.authorized_people (user_id);
alter table public.authorized_people enable row level security;
create policy authorized_people_select on public.authorized_people for select to authenticated
  using (user_id = (select auth.uid()) or (company_id = (select public.my_company_id()) and (select public.is_admin())));
create policy authorized_people_insert on public.authorized_people for insert to authenticated
  with check (user_id = (select auth.uid()) and company_id = (select public.my_company_id()));
create policy authorized_people_delete on public.authorized_people for delete to authenticated
  using (user_id = (select auth.uid()));
grant select, delete on public.authorized_people to authenticated;
grant insert (name, id_number, phone) on public.authorized_people to authenticated;

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('avatars', 'avatars', true, 1048576, array['image/jpeg', 'image/png', 'image/webp'])
on conflict (id) do nothing;
create policy avatars_insert on storage.objects for insert to authenticated
  with check (bucket_id = 'avatars' and (storage.foldername(name))[1] = (select auth.uid())::text);
create policy avatars_update on storage.objects for update to authenticated
  using (bucket_id = 'avatars' and (storage.foldername(name))[1] = (select auth.uid())::text);
create policy avatars_delete on storage.objects for delete to authenticated
  using (bucket_id = 'avatars' and (storage.foldername(name))[1] = (select auth.uid())::text);
