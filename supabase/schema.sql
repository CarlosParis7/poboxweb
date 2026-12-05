-- ============================================================
-- BoxExpress — esquema completo para una base de datos NUEVA.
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
insert into public.companies (name) values ('BoxExpress');

-- ─── Vincular cliente al confirmar su correo ─────────────────
-- Registro desde la landing: crea su ficha de cliente con casillero MIA-XXXX.
-- Si el admin ya lo había creado con ese correo, lo vincula a esa ficha.
create sequence public.locker_seq start 1001;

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
           coalesce(nullif(new.raw_user_meta_data->>'name', ''), split_part(new.email, '@', 1)),
           new.email,
           new.raw_user_meta_data->>'phone'
      from public.companies co order by co.created_at limit 1
    returning * into c;
  end if;

  if c.locker_id is null then
    update public.customers set locker_id = 'MIA-' || nextval('public.locker_seq')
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
