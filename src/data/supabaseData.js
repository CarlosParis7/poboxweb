/**
 * Supabase Data Service
 * Data access layer — all reads/writes go through Supabase (RLS enforces access)
 * and maps it to the same shape the UI expects.
 * 
 * All functions that require tenant isolation accept a companyId parameter.
 * The caller (React component) is responsible for passing profile.company_id
 * from the AuthContext.
 */
import { supabase } from '../config/supabase';

// ─── PACKAGES ────────────────────────────────────────────────
export async function fetchPackages(companyId) {
    const { data, error } = await supabase
        .from('packages')
        .select('*, customers(name, locker_id)')
        .eq('company_id', companyId)
        .order('created_at', { ascending: false });

    if (error) { console.error('fetchPackages:', error); return []; }

    return data.map(p => ({
        id: p.tracking_number,
        _uuid: p.id,
        customer_id: p.customer_id,
        client: p.customers?.name || 'Sin cliente',
        locker: p.customers?.locker_id || '',
        date: p.created_at?.split('T')[0] || '',
        status: p.status,
        type: p.description || p.type || 'Paquete',
        description: p.description || '',
        weight: p.weight || '0 lb',
    }));
}

export async function createPackage(companyId, pkg) {
    const { data, error } = await supabase
        .from('packages')
        .insert({
            company_id: companyId,
            customer_id: pkg.customerId,
            tracking_number: pkg.trackingId.trim().toUpperCase(),
            status: pkg.status,
            weight: `${pkg.weight} lb`,
            description: pkg.description,
        })
        .select()
        .single();
    if (error) throw error;
    return data;
}

export async function findPackageByTracking(tracking) {
    const { data, error } = await supabase
        .from('packages')
        .select('id, status, created_at, customers(name, locker_id)')
        .eq('tracking_number', tracking)
        .maybeSingle();
    if (error) throw error;
    return data;
}

export async function updatePackage(uuid, updates) {
    const { data, error } = await supabase
        .from('packages')
        .update(updates)
        .eq('id', uuid)
        .select()
        .single();
    if (error) throw error;
    return data;
}

// ─── PREALERTAS (guías que el cliente avisa antes de llegar a Miami) ─
export async function fetchPrealerts() {
    const { data, error } = await supabase.from('prealerts').select('*').order('created_at', { ascending: false });
    if (error) { console.error('fetchPrealerts:', error); return []; }
    return data;
}

export async function createPrealert(profile, { tracking, description }) {
    const { error } = await supabase.from('prealerts').insert({
        company_id: profile.company_id,
        customer_id: profile.customer_id,
        tracking_number: tracking,
        description: description || null,
    });
    if (error) throw error;
}

export async function deletePrealert(id) {
    const { error } = await supabase.from('prealerts').delete().eq('id', id);
    if (error) throw error;
}

// Pide a 17TRACK el estado de las prealertas vencidas (la función cachea 30 min).
export async function refreshCarrierTracking() {
    const { data } = await supabase.functions.invoke('track-carrier', { body: {} });
    return data;
}

// Recepción: si el cliente avisó la guía, ya sabemos de quién es.
export async function findPrealert(tracking) {
    const { data } = await supabase.from('prealerts')
        .select('description, customers(locker_id)').eq('tracking_number', tracking).limit(1).maybeSingle();
    return data;
}

// ─── CUSTOMERS ───────────────────────────────────────────────
export async function fetchCustomers(companyId) {
    const { data, error } = await supabase
        .from('customers')
        .select('*, packages(count), invoices(amount, status)')
        .eq('company_id', companyId)
        .order('created_at', { ascending: false });

    if (error) { console.error('fetchCustomers:', error); return []; }

    return data.map(c => ({
        id: c.id,
        name: c.name,
        type: c.type,
        plan: c.plan,
        email: c.email,
        phone: c.phone,
        locker_id: c.locker_id,
        created_at: c.created_at?.split('T')[0],
        package_count: c.packages?.[0]?.count ?? 0,
        pending: (c.invoices || []).filter(i => i.status !== 'Pagada' && i.status !== 'Anulada')
            .reduce((sum, i) => sum + Number(i.amount), 0),
        balances: c.balance > 0 ? `$${Number(c.balance).toFixed(2)}` : '$0.00',
        balance_raw: c.balance,
    }));
}

export async function fetchCustomer(id) {
    const { data, error } = await supabase
        .from('customers')
        .select('*, packages(*), invoices(*, invoice_items(description, amount))')
        .eq('id', id)
        .single();
    if (error) throw error;
    return data;
}

export async function createCustomer(companyId, customer) {
    const { data, error } = await supabase
        .from('customers')
        .insert({ ...customer, company_id: companyId })
        .select()
        .single();
    if (error) throw error;
    return data;
}

// ─── INVOICES ────────────────────────────────────────────────
export async function fetchInvoices(companyId) {
    const { data, error } = await supabase
        .from('invoices')
        .select('*, customers(name), invoice_items(description, amount)')
        .eq('company_id', companyId)
        .order('created_at', { ascending: false });

    if (error) { console.error('fetchInvoices:', error); return []; }

    return data.map(inv => ({
        id: inv.invoice_number,
        _uuid: inv.id,
        customer_id: inv.customer_id,
        due_date: inv.due_date,
        client: inv.customers?.name || 'Sin cliente',
        date: inv.date,
        amount: `$${Number(inv.amount).toFixed(2)}`,
        amount_raw: inv.amount,
        status: inv.status,
        items: (inv.invoice_items || []).map(i => ({ desc: i.description, val: Number(i.amount) })),
        payment_reported_at: inv.payment_reported_at,
        payment_method: inv.payment_method,
        payment_ref: inv.payment_ref,
    }));
}

// El cliente avisa que ya pagó; el admin lo confirma marcando la factura Pagada.
export async function reportPayment(uuid, method, ref) {
    const { data, error } = await supabase.rpc('report_payment', { p_invoice: uuid, p_method: method, p_ref: ref });
    if (error) throw error;
    return data;
}

// items: [{ description, amount }] — número, total y líneas los arma la base (create_invoice).
export async function createInvoice({ customerId, date, dueDate, items }) {
    const { data, error } = await supabase.rpc('create_invoice', {
        p_customer: customerId, p_date: date, p_due: dueDate || null, p_items: items,
    });
    if (error) throw error;
    return data;
}

export async function updateInvoice(uuid, updates) {
    const { error } = await supabase.from('invoices').update(updates).eq('id', uuid);
    if (error) throw error;
}

// ─── PROVIDERS ───────────────────────────────────────────────
export async function fetchProviders(companyId) {
    const { data, error } = await supabase
        .from('providers')
        .select('*')
        .eq('company_id', companyId)
        .order('created_at', { ascending: false });

    if (error) { console.error('fetchProviders:', error); return []; }

    return data.map(p => ({
        id: p.id,
        company_id: p.company_id,
        name: p.name,
        type: p.type,
        contact_name: p.contact_name,
        phone: p.phone,
        email: p.email,
        status: p.status,
        created_at: p.created_at?.split('T')[0],
    }));
}

export async function createProvider(companyId, provider) {
    const { data, error } = await supabase
        .from('providers')
        .insert({ ...provider, company_id: companyId })
        .select()
        .single();
    if (error) throw error;
    return data;
}

export async function updateProvider(id, updates) {
    const { data, error } = await supabase
        .from('providers')
        .update(updates)
        .eq('id', id)
        .select()
        .single();
    if (error) throw error;
    return data;
}

export async function deleteProvider(id) {
    const { error } = await supabase
        .from('providers')
        .delete()
        .eq('id', id);
    if (error) throw error;
}

// Llama una Edge Function con el token de la sesión explícito: sin él, invoke usa la anon key y responde 401.
async function invokeAsUser(name, body) {
    let { data: { session } } = await supabase.auth.getSession();
    if (!session) ({ data: { session } } = await supabase.auth.refreshSession());
    if (!session) throw new Error('session');
    const { data, error } = await supabase.functions.invoke(name, {
        body,
        headers: { Authorization: `Bearer ${session.access_token}` },
    });
    if (error) throw error;
    return data;
}

// Guarda el WhatsApp del cliente (y le envía su dirección si la API de Meta está configurada).
export async function saveWhatsApp(phone) {
    const data = await invokeAsUser('whatsapp-welcome', { phone });
    if (!data?.saved) throw new Error('save');
    return data; // { saved, sent }
}

// ── Ofertas por correo ──
export async function sendOffer(offer) {
    return invokeAsUser('send-offer', offer); // { configured, sent, total }
}

export async function fetchOfferCampaigns() {
    const { data } = await supabase.from('offer_campaigns')
        .select('id, subject, sent_count, created_at').order('created_at', { ascending: false }).limit(20);
    return data ?? [];
}

export async function countOfferRecipients(companyId) {
    const { count } = await supabase.from('users').select('id', { count: 'exact', head: true })
        .eq('company_id', companyId).eq('role', 'client').eq('offers_email', true);
    return count ?? 0;
}

export async function setOffersEmail(userId, on) {
    const { error } = await supabase.from('users').update({ offers_email: on }).eq('id', userId);
    if (error) throw error;
}

// Página /baja: el token del enlace del correo, sin sesión.
export async function setOffersByToken(t, on) {
    const { data, error } = await supabase.functions.invoke('unsubscribe', { body: { t, on } });
    if (error || !data?.ok) throw error || new Error('token');
}
