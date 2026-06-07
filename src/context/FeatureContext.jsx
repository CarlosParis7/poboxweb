import React, { createContext, useContext, useState, useEffect } from 'react';
import { PLAN_PRESETS } from '../config/featureConfig';

const FeatureContext = createContext(null);

/**
 * Provides company feature flags to the entire app.
 * Currently reads from localStorage (key: "company_plan").
 * Ready to swap for a Supabase fetch when backend is integrated.
 */
export const FeatureProvider = ({ children }) => {
    const [plan, setPlan] = useState('starter');
    const [features, setFeatures] = useState(PLAN_PRESETS.starter);

    // Load plan from localStorage on mount
    useEffect(() => {
        const saved = localStorage.getItem('company_plan');
        if (saved && PLAN_PRESETS[saved]) {
            setPlan(saved);
            setFeatures(PLAN_PRESETS[saved]);
        }
    }, []);

    /**
     * Change plan at runtime (used from Settings page).
     */
    const changePlan = (newPlan) => {
        if (PLAN_PRESETS[newPlan]) {
            setPlan(newPlan);
            setFeatures(PLAN_PRESETS[newPlan]);
            localStorage.setItem('company_plan', newPlan);
        }
    };

    /**
     * Check if a specific feature is enabled.
     */
    const hasFeature = (featureKey) => {
        return features[featureKey] === true;
    };

    return (
        <FeatureContext.Provider value={{ plan, features, hasFeature, changePlan }}>
            {children}
        </FeatureContext.Provider>
    );
};

/**
 * Hook to access the feature context.
 * @returns {{ plan: string, features: object, hasFeature: (key: string) => boolean, changePlan: (plan: string) => void }}
 */
export const useFeatures = () => {
    const ctx = useContext(FeatureContext);
    if (!ctx) throw new Error('useFeatures must be used within a FeatureProvider');
    return ctx;
};
