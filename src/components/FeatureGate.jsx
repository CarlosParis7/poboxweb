import React from 'react';
import { useFeatures } from '../context/FeatureContext';
import { FEATURE_LABELS } from '../config/featureConfig';
import { Lock, Sparkles } from 'lucide-react';

/**
 * Wraps content that requires a specific feature.
 * If the feature is disabled, renders an upgrade banner instead.
 *
 * Usage: <FeatureGate feature="enable_providers">...</FeatureGate>
 */
const FeatureGate = ({ feature, children }) => {
    const { hasFeature, plan } = useFeatures();

    if (hasFeature(feature)) {
        return children;
    }

    const label = FEATURE_LABELS[feature] || { name: feature, minPlan: 'Pro' };

    return (
        <div className="flex items-center justify-center min-h-[60vh]">
            <div className="max-w-md w-full text-center space-y-6 p-8">
                {/* Icon */}
                <div className="mx-auto w-20 h-20 rounded-2xl bg-primary/10 flex items-center justify-center">
                    <Lock size={36} className="text-primary" />
                </div>

                {/* Title */}
                <h2 className="text-2xl font-bold text-white">
                    {label.name}
                </h2>

                {/* Description */}
                <p className="text-text-muted leading-relaxed">
                    Esta funcionalidad está disponible en el plan{' '}
                    <span className="text-primary font-semibold">{label.minPlan}</span>.
                    Actualiza tu plan para desbloquear esta y más funcionalidades avanzadas.
                </p>

                {/* Current plan badge */}
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-sm text-text-muted">
                    Plan actual:
                    <span className="font-bold text-white capitalize">{plan}</span>
                </div>

                {/* CTA */}
                <button className="flex items-center gap-2 mx-auto px-6 py-3 bg-primary hover:bg-primary/90 text-white font-medium rounded-xl transition-colors shadow-lg shadow-primary/20">
                    <Sparkles size={18} />
                    Actualizar a {label.minPlan}
                </button>
            </div>
        </div>
    );
};

export default FeatureGate;
