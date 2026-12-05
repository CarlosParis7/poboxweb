/**
 * Supabase Data Service
 * Replaces mockData.js — fetches live data from Supabase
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
        .select('*, customers(name)')
        .eq('company_id', companyId)
        .order('created_at', { ascending: false });

    if (error) { console.error('fetchPackages:', error); return []; }

    return data.map(p => ({
        id: p.tracking_number,
        _uuid: p.id,
        client: p.customers?.name || 'Sin cliente',
        date: p.created_at?.split('T')[0] || '',
        status: p.status,
        type: p.type || 'Casillero',
        weight: p.weight || '0 lb',
    }));
}

export async function createPackage(companyId, pkg) {
    const { data, error } = await supabase
        .from('packages')
        .insert({
            company_id: companyId,
            tracking_number: pkg.trackingId || `BOX-${Date.now().toString().slice(-5)}`,
            status: pkg.status || 'En Almacén',
            type: pkg.description || 'Casillero',
            weight: pkg.weight ? `${pkg.weight} lb` : '0 lb',
            description: pkg.description,
        })
        .select()
        .single();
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

// ─── CUSTOMERS ───────────────────────────────────────────────
export async function fetchCustomers(companyId) {
    const { data, error } = await supabase
        .from('customers')
        .select('*')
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
        balances: c.balance > 0 ? `$${Number(c.balance).toFixed(2)}` : '$0.00',
        balance_raw: c.balance,
    }));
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
        client: inv.customers?.name || 'Sin cliente',
        date: inv.date,
        amount: `$${Number(inv.amount).toFixed(2)}`,
        amount_raw: inv.amount,
        status: inv.status,
        items: (inv.invoice_items || []).map(i => ({ desc: i.description, val: Number(i.amount) })),
    }));
}

export async function createInvoice(companyId, invoice) {
    const { data, error } = await supabase
        .from('invoices')
        .insert({
            company_id: companyId,
            invoice_number: invoice.id || `INV-${Date.now().toString().slice(-5)}`,
            customer_id: invoice.customer_id,
            date: invoice.date || new Date().toISOString().split('T')[0],
            amount: invoice.amount || 0,
            status: invoice.status || 'Pendiente',
        })
        .select()
        .single();
    if (error) throw error;
    return data;
}

// ─── QUOTES ──────────────────────────────────────────────────
export async function fetchQuotes(companyId) {
    const { data, error } = await supabase
        .from('quotes')
        .select('*')
        .eq('company_id', companyId)
        .order('created_at', { ascending: false });

    if (error) { console.error('fetchQuotes:', error); return []; }

    return data.map(q => ({
        id: q.quote_number,
        _uuid: q.id,
        client: q.client_name,
        type: q.type,
        origin: q.origin,
        dest: q.destination,
        total: q.total,
        cost: q.cost,
        status: q.status,
        date: q.date,
    }));
}

export async function createQuote(companyId, quote) {
    const { data, error } = await supabase
        .from('quotes')
        .insert({
            company_id: companyId,
            quote_number: quote.id || `COT-${Date.now().toString().slice(-4)}`,
            client_name: quote.client,
            type: quote.type,
            origin: quote.origin,
            destination: quote.dest,
            total: quote.total,
            cost: quote.cost,
            status: quote.status || 'Pendiente',
            date: quote.date || new Date().toISOString().split('T')[0],
        })
        .select()
        .single();
    if (error) throw error;
    return data;
}

export async function updateQuote(uuid, updates) {
    const { data, error } = await supabase
        .from('quotes')
        .update(updates)
        .eq('id', uuid)
        .select()
        .single();
    if (error) throw error;
    return data;
}

// ─── OPERATIONS ──────────────────────────────────────────────
export async function fetchOperations(companyId) {
    const { data, error } = await supabase
        .from('operations')
        .select('*, operation_logs(*)')
        .eq('company_id', companyId)
        .order('created_at', { ascending: false });

    if (error) { console.error('fetchOperations:', error); return []; }

    return data.map(op => ({
        id: op.operation_number,
        _uuid: op.id,
        company_id: op.company_id,
        client: op.client_name,
        type: op.type,
        status: op.status,
        profit: op.profit,
        quotation_id: op.quote_id,
        origin: op.origin,
        destination: op.destination,
        created_at: op.created_at?.split('T')[0],
        logs: (op.operation_logs || []).map(log => ({
            old_status: log.old_status,
            new_status: log.new_status,
            changed_by: log.changed_by,
            changed_at: log.changed_at,
        })),
    }));
}

export async function createOperation(companyId, operation) {
    const { data, error } = await supabase
        .from('operations')
        .insert({
            company_id: companyId,
            operation_number: operation.id || `OP-${Date.now().toString().slice(-4)}`,
            client_name: operation.client,
            type: operation.type,
            status: operation.status || 'borrador',
            origin: operation.origin,
            destination: operation.destination,
            profit: operation.profit || 0,
            quote_id: operation.quotation_id,
        })
        .select()
        .single();
    if (error) throw error;
    return data;
}

export async function updateOperation(uuid, updates) {
    const { data, error } = await supabase
        .from('operations')
        .update(updates)
        .eq('id', uuid)
        .select()
        .single();
    if (error) throw error;
    return data;
}

export async function addOperationLog(operationId, oldStatus, newStatus, changedBy = 'Admin') {
    const { error } = await supabase
        .from('operation_logs')
        .insert({
            operation_id: operationId,
            old_status: oldStatus,
            new_status: newStatus,
            changed_by: changedBy,
        });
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

// ─── DASHBOARD KPIs ──────────────────────────────────────────
export async function fetchDashboardStats(companyId) {
    const [pkgRes, invRes, custRes] = await Promise.all([
        supabase.from('packages').select('id, status').eq('company_id', companyId),
        supabase.from('invoices').select('id, amount, status').eq('company_id', companyId),
        supabase.from('customers').select('id').eq('company_id', companyId),
    ]);

    const packages = pkgRes.data || [];
    const invoices = invRes.data || [];

    const todayPackages = packages.length;
    const pendingInvoices = invoices.filter(i => i.status === 'Pendiente').length;
    const pendingAmount = invoices.filter(i => i.status === 'Pendiente').reduce((sum, i) => sum + Number(i.amount), 0);
    const totalRevenue = invoices.filter(i => i.status === 'Pagada').reduce((sum, i) => sum + Number(i.amount), 0);

    return [
        { title: "Paquetes Total", value: String(todayPackages), change: "+12%", color: "text-blue-500", bg: "bg-blue-500/10" },
        { title: "Facturas Pendientes", value: String(pendingInvoices), change: `-${pendingInvoices}`, color: "text-yellow-500", bg: "bg-yellow-500/10" },
        { title: "Por Cobrar", value: `$${pendingAmount.toFixed(2)}`, change: "+5%", color: "text-red-500", bg: "bg-red-500/10" },
        { title: "Ingresos Cobrados", value: `$${totalRevenue.toFixed(2)}`, change: "+18%", color: "text-green-500", bg: "bg-green-500/10" },
    ];
}
