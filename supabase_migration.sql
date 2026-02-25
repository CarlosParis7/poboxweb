-- ============================================================
-- BYTELABS — Full Schema Migration
-- Run this in Supabase SQL Editor (supabase.com/dashboard)
-- ============================================================

-- ─── 1. Enhance existing PACKAGES table ──────────────────────
ALTER TABLE packages ADD COLUMN IF NOT EXISTS customer_id UUID REFERENCES companies(id);
ALTER TABLE packages ADD COLUMN IF NOT EXISTS type TEXT DEFAULT 'Casillero';
ALTER TABLE packages ADD COLUMN IF NOT EXISTS weight TEXT DEFAULT '0 lb';
ALTER TABLE packages ADD COLUMN IF NOT EXISTS description TEXT;

-- ─── 2. Enhance existing USERS table ────────────────────────
ALTER TABLE users ADD COLUMN IF NOT EXISTS name TEXT;
ALTER TABLE users ADD COLUMN IF NOT EXISTS phone TEXT;
ALTER TABLE users ADD COLUMN IF NOT EXISTS locker_id TEXT;
ALTER TABLE users ADD COLUMN IF NOT EXISTS avatar_initials TEXT;

-- ─── 3. CUSTOMERS ────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS customers (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  company_id UUID REFERENCES companies(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  type TEXT DEFAULT 'Personal' CHECK (type IN ('Personal', 'Empresa')),
  plan TEXT DEFAULT 'Estándar',
  email TEXT,
  phone TEXT,
  locker_id TEXT,
  balance NUMERIC(12,2) DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- ─── 4. INVOICES ─────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS invoices (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  company_id UUID REFERENCES companies(id) ON DELETE CASCADE,
  customer_id UUID REFERENCES customers(id) ON DELETE SET NULL,
  invoice_number TEXT NOT NULL,
  date DATE DEFAULT CURRENT_DATE,
  due_date DATE,
  amount NUMERIC(12,2) DEFAULT 0,
  status TEXT DEFAULT 'Pendiente' CHECK (status IN ('Pendiente', 'Pagada', 'Vencida', 'Cancelada')),
  created_at TIMESTAMPTZ DEFAULT now()
);

-- ─── 5. INVOICE ITEMS ────────────────────────────────────────
CREATE TABLE IF NOT EXISTS invoice_items (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  invoice_id UUID REFERENCES invoices(id) ON DELETE CASCADE,
  description TEXT NOT NULL,
  amount NUMERIC(12,2) NOT NULL
);

-- ─── 6. QUOTES (Cotizaciones) ────────────────────────────────
CREATE TABLE IF NOT EXISTS quotes (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  company_id UUID REFERENCES companies(id) ON DELETE CASCADE,
  customer_id UUID REFERENCES customers(id) ON DELETE SET NULL,
  quote_number TEXT NOT NULL,
  client_name TEXT,
  type TEXT DEFAULT 'Aéreo' CHECK (type IN ('Aéreo', 'Marítimo', 'Terrestre')),
  origin TEXT,
  destination TEXT,
  total NUMERIC(12,2) DEFAULT 0,
  cost NUMERIC(12,2) DEFAULT 0,
  status TEXT DEFAULT 'Pendiente' CHECK (status IN ('Pendiente', 'Aprobada', 'Rechazada', 'Convertida')),
  date DATE DEFAULT CURRENT_DATE,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- ─── 7. OPERATIONS ───────────────────────────────────────────
CREATE TABLE IF NOT EXISTS operations (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  company_id UUID REFERENCES companies(id) ON DELETE CASCADE,
  customer_id UUID REFERENCES customers(id) ON DELETE SET NULL,
  quote_id UUID REFERENCES quotes(id) ON DELETE SET NULL,
  operation_number TEXT NOT NULL,
  client_name TEXT,
  type TEXT DEFAULT 'Aéreo',
  status TEXT DEFAULT 'borrador' CHECK (status IN ('borrador', 'confirmada', 'en_transito', 'retrasada', 'finalizada', 'cancelada')),
  origin TEXT,
  destination TEXT,
  profit NUMERIC(12,2) DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- ─── 8. OPERATION LOGS (Status Timeline) ─────────────────────
CREATE TABLE IF NOT EXISTS operation_logs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  operation_id UUID REFERENCES operations(id) ON DELETE CASCADE,
  old_status TEXT,
  new_status TEXT NOT NULL,
  changed_by TEXT DEFAULT 'Admin',
  changed_at TIMESTAMPTZ DEFAULT now()
);

-- ─── 9. PROVIDERS ────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS providers (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  company_id UUID REFERENCES companies(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  type TEXT DEFAULT 'agente_carga',
  contact_name TEXT,
  phone TEXT,
  email TEXT,
  status TEXT DEFAULT 'activo' CHECK (status IN ('activo', 'inactivo')),
  created_at TIMESTAMPTZ DEFAULT now()
);

-- ─── 10. DOCUMENTS ───────────────────────────────────────────
CREATE TABLE IF NOT EXISTS documents (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  company_id UUID REFERENCES companies(id) ON DELETE CASCADE,
  operation_id UUID REFERENCES operations(id) ON DELETE SET NULL,
  name TEXT NOT NULL,
  type TEXT DEFAULT 'otro',
  url TEXT,
  created_at TIMESTAMPTZ DEFAULT now()
);


-- ============================================================
-- SEED DATA
-- ============================================================

-- Insert a default company
INSERT INTO companies (id, name, domain, primary_color) VALUES
  ('00000000-0000-0000-0000-000000000001', 'ByteLabs Demo', 'bytelabs.app', '#6366f1')
ON CONFLICT (id) DO NOTHING;

-- Customers
INSERT INTO customers (id, company_id, name, type, plan, email, phone, locker_id, balance) VALUES
  ('c0000000-0000-0000-0000-000000000001', '00000000-0000-0000-0000-000000000001', 'Tech Solutions Inc', 'Empresa', 'Premium', 'admin@techsolutions.com', '+507 6100-0001', 'MIA-1001', 0),
  ('c0000000-0000-0000-0000-000000000002', '00000000-0000-0000-0000-000000000001', 'Juan Perez', 'Personal', 'Estándar', 'jperez@gmail.com', '+507 6100-0002', 'MIA-1002', 15.00),
  ('c0000000-0000-0000-0000-000000000003', '00000000-0000-0000-0000-000000000001', 'Importadora Global', 'Empresa', 'Corporate', 'ops@importadoraglobal.com', '+507 6100-0003', 'MIA-1003', 850.00),
  ('c0000000-0000-0000-0000-000000000004', '00000000-0000-0000-0000-000000000001', 'Ana García', 'Personal', 'Estándar', 'ana.garcia@outlook.com', '+507 6100-0004', 'MIA-1004', 12.50),
  ('c0000000-0000-0000-0000-000000000005', '00000000-0000-0000-0000-000000000001', 'MegaCorp SAS', 'Empresa', 'Premium', 'logistica@megacorp.com', '+507 6100-0005', 'MIA-1005', 0)
ON CONFLICT (id) DO NOTHING;

-- Packages
INSERT INTO packages (id, company_id, tracking_number, status, customer_id, type, weight, description) VALUES
  (gen_random_uuid(), '00000000-0000-0000-0000-000000000001', 'BOX-10293', 'En Almacén', 'c0000000-0000-0000-0000-000000000001', 'Casillero', '2.5 kg', 'Componentes electrónicos'),
  (gen_random_uuid(), '00000000-0000-0000-0000-000000000001', 'BOX-10294', 'En Tránsito', 'c0000000-0000-0000-0000-000000000002', 'Aéreo', '1.2 kg', 'Laptop Dell XPS'),
  (gen_random_uuid(), '00000000-0000-0000-0000-000000000001', 'BOX-10295', 'Entregado', 'c0000000-0000-0000-0000-000000000003', 'Marítimo', '150 kg', 'Contenedor mercancía general'),
  (gen_random_uuid(), '00000000-0000-0000-0000-000000000001', 'BOX-10296', 'Pendiente Pago', 'c0000000-0000-0000-0000-000000000004', 'Casillero', '0.5 kg', 'Accesorios para celular'),
  (gen_random_uuid(), '00000000-0000-0000-0000-000000000001', 'BOX-10297', 'En Almacén', 'c0000000-0000-0000-0000-000000000005', 'Consolidado', '12.0 kg', 'Paquetes consolidados')
ON CONFLICT (id) DO NOTHING;

-- Invoices
INSERT INTO invoices (id, company_id, customer_id, invoice_number, date, amount, status) VALUES
  ('i0000000-0000-0000-0000-000000000001', '00000000-0000-0000-0000-000000000001', 'c0000000-0000-0000-0000-000000000001', 'INV-001', '2024-01-15', 45.00, 'Pagada'),
  ('i0000000-0000-0000-0000-000000000002', '00000000-0000-0000-0000-000000000001', 'c0000000-0000-0000-0000-000000000004', 'INV-002', '2024-01-14', 12.50, 'Pendiente'),
  ('i0000000-0000-0000-0000-000000000003', '00000000-0000-0000-0000-000000000001', 'c0000000-0000-0000-0000-000000000003', 'INV-003', '2024-01-12', 850.00, 'Vencida'),
  ('i0000000-0000-0000-0000-000000000004', '00000000-0000-0000-0000-000000000001', 'c0000000-0000-0000-0000-000000000005', 'INV-004', '2024-01-10', 120.00, 'Pagada')
ON CONFLICT (id) DO NOTHING;

-- Invoice Items
INSERT INTO invoice_items (invoice_id, description, amount) VALUES
  ('i0000000-0000-0000-0000-000000000001', 'Flete Aéreo - Carga General', 30.00),
  ('i0000000-0000-0000-0000-000000000001', 'Seguro', 5.00),
  ('i0000000-0000-0000-0000-000000000001', 'Impuestos', 10.00),
  ('i0000000-0000-0000-0000-000000000002', 'Flete Casillero', 12.50),
  ('i0000000-0000-0000-0000-000000000003', 'Flete Marítimo - Contenedor', 700.00),
  ('i0000000-0000-0000-0000-000000000003', 'Seguro Carga', 50.00),
  ('i0000000-0000-0000-0000-000000000003', 'Despacho Aduana', 100.00),
  ('i0000000-0000-0000-0000-000000000004', 'Flete Consolidado', 120.00);

-- Quotes
INSERT INTO quotes (id, company_id, quote_number, client_name, type, origin, destination, total, cost, status, date) VALUES
  ('q0000000-0000-0000-0000-000000000001', '00000000-0000-0000-0000-000000000001', 'COT-0001', 'Gómez Importaciones S.A.', 'Marítimo', 'Shanghai, CN', 'Colón, PA', 4500.00, 2800.00, 'Convertida', '2026-02-10'),
  ('q0000000-0000-0000-0000-000000000002', '00000000-0000-0000-0000-000000000001', 'COT-0002', 'ElectroMax Corp', 'Aéreo', 'Miami, USA', 'PTY, PA', 1200.00, 700.00, 'Aprobada', '2026-02-12'),
  ('q0000000-0000-0000-0000-000000000003', '00000000-0000-0000-0000-000000000001', 'COT-0003', 'Moda Global', 'Marítimo', 'Shenzhen, CN', 'Balboa, PA', 6800.00, 3600.00, 'Pendiente', '2026-02-14'),
  ('q0000000-0000-0000-0000-000000000004', '00000000-0000-0000-0000-000000000001', 'COT-0004', 'FarmaLogistics', 'Aéreo', 'MIA, USA', 'PTY, PA', 950.00, 550.00, 'Aprobada', '2026-02-15'),
  ('q0000000-0000-0000-0000-000000000005', '00000000-0000-0000-0000-000000000001', 'COT-0005', 'Construcciones Rápidas', 'Marítimo', 'Miami, USA', 'Manzanillo, PA', 3200.00, 2100.00, 'Pendiente', '2026-02-17')
ON CONFLICT (id) DO NOTHING;

-- Operations
INSERT INTO operations (id, company_id, operation_number, client_name, type, status, origin, destination, profit, quote_id) VALUES
  ('o0000000-0000-0000-0000-000000000001', '00000000-0000-0000-0000-000000000001', 'OP-0001', 'Gómez Importaciones S.A.', 'Marítimo', 'en_transito', 'Shanghai', 'Colón', 1240.00, 'q0000000-0000-0000-0000-000000000001'),
  ('o0000000-0000-0000-0000-000000000002', '00000000-0000-0000-0000-000000000001', 'OP-0002', 'ElectroMax Corp', 'Aéreo', 'finalizada', 'MIA', 'PTY', 890.00, 'q0000000-0000-0000-0000-000000000002'),
  ('o0000000-0000-0000-0000-000000000003', '00000000-0000-0000-0000-000000000001', 'OP-0003', 'Moda Global', 'Marítimo', 'retrasada', 'Shenzhen', 'Panamá', 3200.00, NULL),
  ('o0000000-0000-0000-0000-000000000004', '00000000-0000-0000-0000-000000000001', 'OP-0004', 'Tech Solutions Inc', 'Terrestre', 'finalizada', 'Colón', 'PTY', 450.00, NULL),
  ('o0000000-0000-0000-0000-000000000005', '00000000-0000-0000-0000-000000000001', 'OP-0005', 'Gourmet Foods', 'Aéreo', 'confirmada', 'MIA', 'PTY', 1100.00, NULL)
ON CONFLICT (id) DO NOTHING;

-- Operation Logs
INSERT INTO operation_logs (operation_id, old_status, new_status, changed_by, changed_at) VALUES
  ('o0000000-0000-0000-0000-000000000001', NULL, 'borrador', 'Admin', '2024-01-05 09:00:00+00'),
  ('o0000000-0000-0000-0000-000000000001', 'borrador', 'confirmada', 'Admin', '2024-01-06 14:00:00+00'),
  ('o0000000-0000-0000-0000-000000000001', 'confirmada', 'en_transito', 'Admin', '2024-01-08 10:00:00+00'),
  ('o0000000-0000-0000-0000-000000000002', NULL, 'borrador', 'Admin', '2024-01-03 08:00:00+00'),
  ('o0000000-0000-0000-0000-000000000002', 'borrador', 'finalizada', 'Admin', '2024-01-05 17:00:00+00'),
  ('o0000000-0000-0000-0000-000000000005', NULL, 'borrador', 'Admin', '2024-01-18 09:00:00+00'),
  ('o0000000-0000-0000-0000-000000000005', 'borrador', 'confirmada', 'Admin', '2024-01-20 10:30:00+00');

-- Providers
INSERT INTO providers (company_id, name, type, contact_name, phone, email, status) VALUES
  ('00000000-0000-0000-0000-000000000001', 'Maersk Line Panama', 'naviera', 'Carlos Ríos', '+507 6000-1111', 'crios@maersk.com', 'activo'),
  ('00000000-0000-0000-0000-000000000001', 'Copa Airlines Cargo', 'aerolinea', 'Andrea Mora', '+507 6000-2222', 'amora@copaair.com', 'activo'),
  ('00000000-0000-0000-0000-000000000001', 'Transportes El Rápido', 'transportista', 'Pedro Solis', '+507 6000-3333', 'psolis@rapidopa.com', 'activo'),
  ('00000000-0000-0000-0000-000000000001', 'Agencia Aduana Castillo', 'corredor_aduana', 'Luisa Castillo', '+507 6000-4444', 'lcastillo@aduanacastillo.com', 'activo'),
  ('00000000-0000-0000-0000-000000000001', 'Puerto Balboa Servicios', 'puerto', 'Marcos Herrera', '+507 6000-5555', 'mherrera@puertob.com', 'inactivo'),
  ('00000000-0000-0000-0000-000000000001', 'Global Freight Forwarders', 'agente_carga', 'Sara Chen', '+507 6000-6666', 'schen@globalff.com', 'activo');
