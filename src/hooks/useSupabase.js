import { useState, useEffect, useCallback } from 'react';
import { supabase, DEMO_COMPANY_ID } from '../config/supabase';

/**
 * Generic hook for fetching data from a Supabase table.
 * Automatically filters by company_id for multi-tenant isolation.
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
        setLoading(true);
        setError(null);

        try {
            let query = supabase.from(table).select(select);

            if (filterByCompany) {
                query = query.eq('company_id', DEMO_COMPANY_ID);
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
    }, [table, select, orderBy, ascending, filterByCompany, JSON.stringify(filters)]);

    useEffect(() => {
        if (enabled) fetchData();
    }, [fetchData, enabled]);

    return { data, loading, error, refetch: fetchData, setData };
}

/**
 * CRUD helpers for Supabase tables.
 * All mutations automatically include company_id.
 */
export function useSupabaseMutations(table) {
    const [saving, setSaving] = useState(false);

    const insert = async (record) => {
        setSaving(true);
        try {
            const { data, error } = await supabase
                .from(table)
                .insert({ ...record, company_id: DEMO_COMPANY_ID })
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
