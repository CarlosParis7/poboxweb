import { useState, useEffect, useCallback } from 'react';
import { supabase } from '../config/supabase';
import { useAuth } from '../context/AuthContext';

/**
 * Generic hook for fetching data from a Supabase table.
 * Automatically filters by company_id for multi-tenant isolation.
 * The company_id is derived from the authenticated user's profile.
 *
 * @param {string} table - Supabase table name
 * @param {object} options
 * @param {string} options.select - columns to select (default: '*')
 * @param {string} options.orderBy - column to order by (default: 'created_at')
 * @param {boolean} options.ascending - order direction (default: false = DESC)
 * @param {boolean} options.filterByCompany - whether to filter by company_id (default: true)
 * @param {Array} options.filters - additional filters [{column, operator, value}]
 * @param {boolean} options.enabled - whether to auto-fetch (default: true)
 */
export function useSupabaseQuery(table, options = {}) {
    const { profile } = useAuth();
    const companyId = profile?.company_id;

    const {
        select = '*',
        orderBy = 'created_at',
        ascending = false,
        filterByCompany = true,
        filters = [],
        enabled = true,
    } = options;

    const [data, setData] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const fetchData = useCallback(async () => {
        // Don't fetch if we need company filter but don't have a company yet
        if (filterByCompany && !companyId) {
            setLoading(false);
            return;
        }

        setLoading(true);
        setError(null);

        try {
            let query = supabase.from(table).select(select);

            if (filterByCompany && companyId) {
                query = query.eq('company_id', companyId);
            }

            filters.forEach(({ column, operator = 'eq', value }) => {
                query = query[operator](column, value);
            });

            if (orderBy) {
                query = query.order(orderBy, { ascending });
            }

            const { data: rows, error: fetchError } = await query;

            if (fetchError) throw fetchError;
            setData(rows || []);
        } catch (err) {
            console.error(`[useSupabase] Error fetching ${table}:`, err);
            setError(err.message);
            setData([]);
        } finally {
            setLoading(false);
        }
    }, [table, select, orderBy, ascending, filterByCompany, companyId, JSON.stringify(filters)]);

    useEffect(() => {
        if (enabled) fetchData();
    }, [fetchData, enabled]);

    return { data, loading, error, refetch: fetchData, setData };
}

/**
 * CRUD helpers for Supabase tables.
 * All mutations automatically include the company_id
 * of the authenticated user.
 */
export function useSupabaseMutations(table) {
    const { profile } = useAuth();
    const companyId = profile?.company_id;
    const [saving, setSaving] = useState(false);

    const insert = async (record) => {
        setSaving(true);
        try {
            const { data, error } = await supabase
                .from(table)
                .insert({ ...record, company_id: companyId })
                .select()
                .single();
            if (error) throw error;
            return data;
        } catch (err) {
            console.error(`[useSupabase] Insert ${table}:`, err);
            throw err;
        } finally {
            setSaving(false);
        }
    };

    const update = async (id, updates) => {
        setSaving(true);
        try {
            const { data, error } = await supabase
                .from(table)
                .update(updates)
                .eq('id', id)
                .select()
                .single();
            if (error) throw error;
            return data;
        } catch (err) {
            console.error(`[useSupabase] Update ${table}:`, err);
            throw err;
        } finally {
            setSaving(false);
        }
    };

    const remove = async (id) => {
        setSaving(true);
        try {
            const { error } = await supabase.from(table).delete().eq('id', id);
            if (error) throw error;
        } catch (err) {
            console.error(`[useSupabase] Delete ${table}:`, err);
            throw err;
        } finally {
            setSaving(false);
        }
    };

    return { insert, update, remove, saving };
}
