-- ============================================================
-- BYTELABS — SECURITY PATCH (RLS ENFORCEMENT)
-- Ejecuta este script en el SQL Editor de Supabase para asegurar la DB.
-- ============================================================

-- 1. Habilitar Row Level Security en todas las tablas
ALTER TABLE companies ENABLE ROW LEVEL SECURITY;
ALTER TABLE users ENABLE ROW LEVEL SECURITY;
ALTER TABLE packages ENABLE ROW LEVEL SECURITY;
ALTER TABLE customers ENABLE ROW LEVEL SECURITY;
ALTER TABLE invoices ENABLE ROW LEVEL SECURITY;
ALTER TABLE invoice_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE quotes ENABLE ROW LEVEL SECURITY;
ALTER TABLE operations ENABLE ROW LEVEL SECURITY;
ALTER TABLE operation_logs ENABLE ROW LEVEL SECURITY;
ALTER TABLE providers ENABLE ROW LEVEL SECURITY;
ALTER TABLE documents ENABLE ROW LEVEL SECURITY;

-- 2. Eliminar políticas inseguras si existen
-- (Esto asume que no hay políticas previas, pero por seguridad las limpiamos si las hubiera)
-- DROP POLICY IF EXISTS ... (Omitido por compatibilidad)

-- 3. Crear Políticas de Acceso (Demo Mode Secured)
-- Como es una demo, permitimos lectura a todos (anon).
-- Pero RESTRINGIMOS la escritura: No se permiten DELETEs, y los INSERT/UPDATE 
-- solo se permiten para el company_id de la demo.

-- Función helper para políticas de Demo (opcional, pero lo haremos directo por simplicidad)

-- ────────────────────────────────────────────────────────────
-- POLÍTICAS DE LECTURA (SELECT) - Abierto para la demo
-- ────────────────────────────────────────────────────────────
CREATE POLICY "Permitir lectura publica de demo" ON companies FOR SELECT USING (true);
CREATE POLICY "Permitir lectura publica de demo" ON users FOR SELECT USING (true);
CREATE POLICY "Permitir lectura publica de demo" ON packages FOR SELECT USING (true);
CREATE POLICY "Permitir lectura publica de demo" ON customers FOR SELECT USING (true);
CREATE POLICY "Permitir lectura publica de demo" ON invoices FOR SELECT USING (true);
CREATE POLICY "Permitir lectura publica de demo" ON invoice_items FOR SELECT USING (true);
CREATE POLICY "Permitir lectura publica de demo" ON quotes FOR SELECT USING (true);
CREATE POLICY "Permitir lectura publica de demo" ON operations FOR SELECT USING (true);
CREATE POLICY "Permitir lectura publica de demo" ON operation_logs FOR SELECT USING (true);
CREATE POLICY "Permitir lectura publica de demo" ON providers FOR SELECT USING (true);
CREATE POLICY "Permitir lectura publica de demo" ON documents FOR SELECT USING (true);

-- ────────────────────────────────────────────────────────────
-- POLÍTICAS DE ESCRITURA (INSERT, UPDATE) - Restringido a Demo Tenant
-- ────────────────────────────────────────────────────────────
-- Limitamos que solo se pueda escribir si el company_id pertenece a la demo.
-- Se bloquea el acceso a otras compañías futuras.

CREATE POLICY "Permitir inserts demo" ON packages FOR INSERT WITH CHECK (company_id = '00000000-0000-0000-0000-000000000001');
CREATE POLICY "Permitir updates demo" ON packages FOR UPDATE USING (company_id = '00000000-0000-0000-0000-000000000001');

CREATE POLICY "Permitir inserts demo" ON customers FOR INSERT WITH CHECK (company_id = '00000000-0000-0000-0000-000000000001');
CREATE POLICY "Permitir updates demo" ON customers FOR UPDATE USING (company_id = '00000000-0000-0000-0000-000000000001');

CREATE POLICY "Permitir inserts demo" ON quotes FOR INSERT WITH CHECK (company_id = '00000000-0000-0000-0000-000000000001');
CREATE POLICY "Permitir updates demo" ON quotes FOR UPDATE USING (company_id = '00000000-0000-0000-0000-000000000001');

CREATE POLICY "Permitir inserts demo" ON operations FOR INSERT WITH CHECK (company_id = '00000000-0000-0000-0000-000000000001');
CREATE POLICY "Permitir updates demo" ON operations FOR UPDATE USING (company_id = '00000000-0000-0000-0000-000000000001');

CREATE POLICY "Permitir inserts demo" ON invoices FOR INSERT WITH CHECK (company_id = '00000000-0000-0000-0000-000000000001');
CREATE POLICY "Permitir updates demo" ON invoices FOR UPDATE USING (company_id = '00000000-0000-0000-0000-000000000001');

CREATE POLICY "Permitir inserts demo" ON operation_logs FOR INSERT WITH CHECK (true); -- Depende de la operacion
CREATE POLICY "Permitir inserts demo" ON invoice_items FOR INSERT WITH CHECK (true);

-- ────────────────────────────────────────────────────────────
-- POLÍTICAS DE BORRADO (DELETE) - BLOQUEADO
-- ────────────────────────────────────────────────────────────
-- Al no crear políticas de DELETE, por defecto Supabase prohíbe el DELETE a usuarios anonimos.
-- Esto protege los datos semilla (seed data) de ser borrados por un visitante malintencionado.

-- FIN DEL SCRIPT
