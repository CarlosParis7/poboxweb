-- ============================================================
-- BYTELABS — Auth Seed Script
-- Crea 2 usuarios de demo en Supabase Auth + perfiles en public.users
--
-- INSTRUCCIONES:
--   1. Ve a tu proyecto de Supabase → Authentication → Users
--   2. Crea manualmente estos 2 usuarios:
--
--      Email: admin@boxexpress.com    Password: demo123
--      Email: cliente@boxexpress.com  Password: demo123
--
--   3. Copia el UUID que Supabase le asigna a cada usuario
--   4. Reemplaza los UUIDs de abajo y ejecuta este script en el SQL Editor
-- ============================================================

-- ─── PASO 1: Asegurar que la tabla users tenga columna 'role' ──
ALTER TABLE public.users ADD COLUMN IF NOT EXISTS role TEXT DEFAULT 'client';

-- ─── PASO 2: Insertar perfiles vinculados a auth.users ──────
-- IMPORTANTE: Reemplaza estos UUIDs con los reales de tu Dashboard de Auth

-- Admin user profile
INSERT INTO public.users (id, name, email, role)
VALUES (
  '00000000-0000-0000-0000-000000000099',  -- ← Reemplaza con el UUID real del admin
  'BoxExpress Admin',
  'admin@boxexpress.com',
  'admin'
)
ON CONFLICT (id) DO UPDATE SET role = 'admin', name = 'BoxExpress Admin';

-- Client user profile  
INSERT INTO public.users (id, name, email, role)
VALUES (
  '00000000-0000-0000-0000-000000000098',  -- ← Reemplaza con el UUID real del cliente
  'Tech Solutions Inc',
  'cliente@boxexpress.com',
  'client'
)
ON CONFLICT (id) DO UPDATE SET role = 'client', name = 'Tech Solutions Inc';

-- ─── VERIFICACIÓN ────────────────────────────────────────────
-- SELECT id, name, email, role FROM public.users;
