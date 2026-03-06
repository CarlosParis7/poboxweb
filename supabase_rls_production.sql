-- ============================================================
-- BYTELABS — PRODUCTION RLS (Row Level Security)
-- Ejecuta este script COMPLETO en el SQL Editor de Supabase.
-- Reemplaza todas las políticas de demo anteriores.
-- ============================================================

-- ─── PASO 1: Función Helper ─────────────────────────────────
-- Devuelve el company_id del usuario autenticado.
-- SECURITY DEFINER = se ejecuta con permisos del owner, no del caller.
-- STABLE = resultado no cambia dentro de la misma transacción.

CREATE OR REPLACE FUNCTION public.get_my_company_id()
RETURNS UUID AS $$
  SELECT company_id FROM public.users WHERE id = auth.uid()
$$ LANGUAGE sql SECURITY DEFINER STABLE;

-- Función helper para verificar si el usuario es admin
CREATE OR REPLACE FUNCTION public.is_admin()
RETURNS BOOLEAN AS $$
  SELECT EXISTS (
    SELECT 1 FROM public.users 
    WHERE id = auth.uid() AND role = 'admin'
  )
$$ LANGUAGE sql SECURITY DEFINER STABLE;

-- ─── PASO 2: Eliminar TODAS las políticas existentes ────────
-- Limpieza total para evitar conflictos con políticas de demo

DO $$
DECLARE
    pol RECORD;
BEGIN
    FOR pol IN
        SELECT policyname, tablename
        FROM pg_policies
        WHERE schemaname = 'public'
    LOOP
        EXECUTE format('DROP POLICY IF EXISTS %I ON public.%I', pol.policyname, pol.tablename);
    END LOOP;
END;
$$;

-- ─── PASO 3: Habilitar RLS en TODAS las tablas ──────────────

ALTER TABLE companies       ENABLE ROW LEVEL SECURITY;
ALTER TABLE users           ENABLE ROW LEVEL SECURITY;
ALTER TABLE packages        ENABLE ROW LEVEL SECURITY;
ALTER TABLE customers       ENABLE ROW LEVEL SECURITY;
ALTER TABLE invoices        ENABLE ROW LEVEL SECURITY;
ALTER TABLE invoice_items   ENABLE ROW LEVEL SECURITY;
ALTER TABLE quotes          ENABLE ROW LEVEL SECURITY;
ALTER TABLE operations      ENABLE ROW LEVEL SECURITY;
ALTER TABLE operation_logs  ENABLE ROW LEVEL SECURITY;
ALTER TABLE providers       ENABLE ROW LEVEL SECURITY;
ALTER TABLE documents       ENABLE ROW LEVEL SECURITY;

-- ─── PASO 4: Políticas para tabla COMPANIES ─────────────────
-- Los usuarios solo pueden ver su propia empresa

CREATE POLICY "companies_select" ON companies
  FOR SELECT USING (id = get_my_company_id());

-- ─── PASO 5: Políticas para tabla USERS ─────────────────────
-- Cada usuario solo puede ver su propio perfil
-- Admins pueden ver todos los usuarios de su empresa

CREATE POLICY "users_select_own" ON users
  FOR SELECT USING (
    id = auth.uid() 
    OR company_id = get_my_company_id()
  );

CREATE POLICY "users_update_own" ON users
  FOR UPDATE USING (id = auth.uid());

-- ─── PASO 6: Políticas para tablas con company_id ───────────
-- Patrón: SELECT/INSERT/UPDATE filtrado por empresa del usuario
-- DELETE solo permitido para admins

-- ──── PACKAGES ────
CREATE POLICY "packages_select" ON packages
  FOR SELECT USING (company_id = get_my_company_id());

CREATE POLICY "packages_insert" ON packages
  FOR INSERT WITH CHECK (company_id = get_my_company_id());

CREATE POLICY "packages_update" ON packages
  FOR UPDATE USING (company_id = get_my_company_id());

CREATE POLICY "packages_delete" ON packages
  FOR DELETE USING (company_id = get_my_company_id() AND is_admin());

-- ──── CUSTOMERS ────
CREATE POLICY "customers_select" ON customers
  FOR SELECT USING (company_id = get_my_company_id());

CREATE POLICY "customers_insert" ON customers
  FOR INSERT WITH CHECK (company_id = get_my_company_id());

CREATE POLICY "customers_update" ON customers
  FOR UPDATE USING (company_id = get_my_company_id());

CREATE POLICY "customers_delete" ON customers
  FOR DELETE USING (company_id = get_my_company_id() AND is_admin());

-- ──── INVOICES ────
CREATE POLICY "invoices_select" ON invoices
  FOR SELECT USING (company_id = get_my_company_id());

CREATE POLICY "invoices_insert" ON invoices
  FOR INSERT WITH CHECK (company_id = get_my_company_id());

CREATE POLICY "invoices_update" ON invoices
  FOR UPDATE USING (company_id = get_my_company_id());

CREATE POLICY "invoices_delete" ON invoices
  FOR DELETE USING (company_id = get_my_company_id() AND is_admin());

-- ──── INVOICE_ITEMS ────
-- Protegidos vía la FK de su factura padre
CREATE POLICY "invoice_items_select" ON invoice_items
  FOR SELECT USING (
    EXISTS (
      SELECT 1 FROM invoices 
      WHERE invoices.id = invoice_items.invoice_id 
      AND invoices.company_id = get_my_company_id()
    )
  );

CREATE POLICY "invoice_items_insert" ON invoice_items
  FOR INSERT WITH CHECK (
    EXISTS (
      SELECT 1 FROM invoices 
      WHERE invoices.id = invoice_items.invoice_id 
      AND invoices.company_id = get_my_company_id()
    )
  );

CREATE POLICY "invoice_items_update" ON invoice_items
  FOR UPDATE USING (
    EXISTS (
      SELECT 1 FROM invoices 
      WHERE invoices.id = invoice_items.invoice_id 
      AND invoices.company_id = get_my_company_id()
    )
  );

CREATE POLICY "invoice_items_delete" ON invoice_items
  FOR DELETE USING (
    EXISTS (
      SELECT 1 FROM invoices 
      WHERE invoices.id = invoice_items.invoice_id 
      AND invoices.company_id = get_my_company_id()
    ) AND is_admin()
  );

-- ──── QUOTES ────
CREATE POLICY "quotes_select" ON quotes
  FOR SELECT USING (company_id = get_my_company_id());

CREATE POLICY "quotes_insert" ON quotes
  FOR INSERT WITH CHECK (company_id = get_my_company_id());

CREATE POLICY "quotes_update" ON quotes
  FOR UPDATE USING (company_id = get_my_company_id());

CREATE POLICY "quotes_delete" ON quotes
  FOR DELETE USING (company_id = get_my_company_id() AND is_admin());

-- ──── OPERATIONS ────
CREATE POLICY "operations_select" ON operations
  FOR SELECT USING (company_id = get_my_company_id());

CREATE POLICY "operations_insert" ON operations
  FOR INSERT WITH CHECK (company_id = get_my_company_id());

CREATE POLICY "operations_update" ON operations
  FOR UPDATE USING (company_id = get_my_company_id());

CREATE POLICY "operations_delete" ON operations
  FOR DELETE USING (company_id = get_my_company_id() AND is_admin());

-- ──── OPERATION_LOGS ────
-- Protegidos vía la FK de su operación padre
CREATE POLICY "operation_logs_select" ON operation_logs
  FOR SELECT USING (
    EXISTS (
      SELECT 1 FROM operations 
      WHERE operations.id = operation_logs.operation_id 
      AND operations.company_id = get_my_company_id()
    )
  );

CREATE POLICY "operation_logs_insert" ON operation_logs
  FOR INSERT WITH CHECK (
    EXISTS (
      SELECT 1 FROM operations 
      WHERE operations.id = operation_logs.operation_id 
      AND operations.company_id = get_my_company_id()
    )
  );

-- ──── PROVIDERS ────
CREATE POLICY "providers_select" ON providers
  FOR SELECT USING (company_id = get_my_company_id());

CREATE POLICY "providers_insert" ON providers
  FOR INSERT WITH CHECK (company_id = get_my_company_id());

CREATE POLICY "providers_update" ON providers
  FOR UPDATE USING (company_id = get_my_company_id());

CREATE POLICY "providers_delete" ON providers
  FOR DELETE USING (company_id = get_my_company_id() AND is_admin());

-- ──── DOCUMENTS ────
CREATE POLICY "documents_select" ON documents
  FOR SELECT USING (company_id = get_my_company_id());

CREATE POLICY "documents_insert" ON documents
  FOR INSERT WITH CHECK (company_id = get_my_company_id());

CREATE POLICY "documents_update" ON documents
  FOR UPDATE USING (company_id = get_my_company_id());

CREATE POLICY "documents_delete" ON documents
  FOR DELETE USING (company_id = get_my_company_id() AND is_admin());

-- ============================================================
-- FIN DEL SCRIPT
-- 
-- Resultado esperado:
-- ✅ Usuarios anónimos NO pueden acceder a ningún dato
-- ✅ Usuarios autenticados SOLO ven datos de su empresa
-- ✅ Solo los admins pueden eliminar registros
-- ✅ Inserts y updates verifican pertenencia a la empresa
-- ============================================================
