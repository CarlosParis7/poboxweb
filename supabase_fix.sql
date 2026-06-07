-- ============================================================
-- FIX: packages.customer_id should reference customers, not companies
-- ============================================================

-- 1. Drop the wrong FK constraint
ALTER TABLE packages DROP CONSTRAINT IF EXISTS packages_customer_id_fkey;

-- 2. Re-add it pointing to the correct table (customers)
ALTER TABLE packages 
  ADD CONSTRAINT packages_customer_id_fkey 
  FOREIGN KEY (customer_id) REFERENCES customers(id) ON DELETE SET NULL;

-- 3. Now insert the seed data that failed before

-- Packages
INSERT INTO packages (id, company_id, tracking_number, status, customer_id, type, weight, description) VALUES
  (gen_random_uuid(), '00000000-0000-0000-0000-000000000001', 'BOX-10293', 'En Almacén', 'c0000000-0000-0000-0000-000000000001', 'Casillero', '2.5 kg', 'Componentes electrónicos'),
  (gen_random_uuid(), '00000000-0000-0000-0000-000000000001', 'BOX-10294', 'En Tránsito', 'c0000000-0000-0000-0000-000000000002', 'Aéreo', '1.2 kg', 'Laptop Dell XPS'),
  (gen_random_uuid(), '00000000-0000-0000-0000-000000000001', 'BOX-10295', 'Entregado', 'c0000000-0000-0000-0000-000000000003', 'Marítimo', '150 kg', 'Contenedor mercancía general'),
  (gen_random_uuid(), '00000000-0000-0000-0000-000000000001', 'BOX-10296', 'Pendiente Pago', 'c0000000-0000-0000-0000-000000000004', 'Casillero', '0.5 kg', 'Accesorios para celular'),
  (gen_random_uuid(), '00000000-0000-0000-0000-000000000001', 'BOX-10297', 'En Almacén', 'c0000000-0000-0000-0000-000000000005', 'Consolidado', '12.0 kg', 'Paquetes consolidados');

-- Invoices (may already exist from partial run, use ON CONFLICT)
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

-- Quotes (may already exist)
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

-- Providers (may already exist)
INSERT INTO providers (company_id, name, type, contact_name, phone, email, status)
SELECT '00000000-0000-0000-0000-000000000001', name, type, contact_name, phone, email, status
FROM (VALUES
  ('Maersk Line Panama', 'naviera', 'Carlos Ríos', '+507 6000-1111', 'crios@maersk.com', 'activo'),
  ('Copa Airlines Cargo', 'aerolinea', 'Andrea Mora', '+507 6000-2222', 'amora@copaair.com', 'activo'),
  ('Transportes El Rápido', 'transportista', 'Pedro Solis', '+507 6000-3333', 'psolis@rapidopa.com', 'activo'),
  ('Agencia Aduana Castillo', 'corredor_aduana', 'Luisa Castillo', '+507 6000-4444', 'lcastillo@aduanacastillo.com', 'activo'),
  ('Puerto Balboa Servicios', 'puerto', 'Marcos Herrera', '+507 6000-5555', 'mherrera@puertob.com', 'inactivo'),
  ('Global Freight Forwarders', 'agente_carga', 'Sara Chen', '+507 6000-6666', 'schen@globalff.com', 'activo')
) AS v(name, type, contact_name, phone, email, status)
WHERE NOT EXISTS (SELECT 1 FROM providers WHERE providers.name = v.name);

-- ============================================================
-- NOW DISABLE RLS FOR DEMO ACCESS
-- ============================================================
ALTER TABLE companies DISABLE ROW LEVEL SECURITY;
ALTER TABLE users DISABLE ROW LEVEL SECURITY;
ALTER TABLE packages DISABLE ROW LEVEL SECURITY;
ALTER TABLE customers DISABLE ROW LEVEL SECURITY;
ALTER TABLE invoices DISABLE ROW LEVEL SECURITY;
ALTER TABLE invoice_items DISABLE ROW LEVEL SECURITY;
ALTER TABLE quotes DISABLE ROW LEVEL SECURITY;
ALTER TABLE operations DISABLE ROW LEVEL SECURITY;
ALTER TABLE operation_logs DISABLE ROW LEVEL SECURITY;
ALTER TABLE providers DISABLE ROW LEVEL SECURITY;
ALTER TABLE documents DISABLE ROW LEVEL SECURITY;
