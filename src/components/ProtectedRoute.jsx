import React, { useState, useCallback } from 'react';
import IntroSplash from './IntroSplash';
import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Loader2 } from 'lucide-react';

/**
 * ProtectedRoute — wraps a route element.
 * 
 * Props:
 *   allowedRoles: string[]  — which roles can access (e.g. ['admin'] or ['client','admin'])
 *   children: ReactNode     — the actual page/layout to render
 * 
 * Behavior:
 *   - While loading session → spinner
 *   - No session → redirect to /login
 *   - Session but wrong role → redirect to the correct portal
 */
const ProtectedRoute = ({ allowedRoles, children }) => {
    const { user, role, loading } = useAuth();
    const location = useLocation();
    // Recién iniciada la sesión (Login deja la marca), el portal entra con la intro del logo.
    const [intro, setIntro] = useState(() => sessionStorage.getItem('intro-login') === '1');
    const endIntro = useCallback(() => { sessionStorage.removeItem('intro-login'); setIntro(false); }, []);

    if (loading) {
        return (
            <div className="min-h-screen bg-background flex items-center justify-center">
                <div className="flex flex-col items-center gap-4">
                    <Loader2 className="animate-spin text-primary" size={40} />
                    <p className="text-gray-400 text-sm font-medium">Verificando sesión...</p>
                </div>
            </div>
        );
    }

    // Not authenticated → go to login (preserve intended destination)
    if (!user) {
        return <Navigate to="/login" state={{ from: location }} replace />;
    }

    // Authenticated but role not allowed
    if (allowedRoles && !allowedRoles.includes(role)) {
        // Redirect to the correct portal based on their actual role
        const dest = role === 'admin' ? '/app/dashboard' : '/client/dashboard';
        return <Navigate to={dest} replace />;
    }

    return <>{children}{intro && <IntroSplash onDone={endIntro} />}</>;
};

export default ProtectedRoute;
