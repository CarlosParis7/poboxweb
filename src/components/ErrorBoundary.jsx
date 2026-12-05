import React from 'react';
import { AlertTriangle, RefreshCw, Home } from 'lucide-react';

/**
 * ErrorBoundary — catches unhandled React rendering errors.
 * Prevents the entire app from showing a blank white screen.
 * Shows a user-friendly error page with recovery options.
 */
class ErrorBoundary extends React.Component {
    constructor(props) {
        super(props);
        this.state = { hasError: false, error: null, errorInfo: null };
    }

    static getDerivedStateFromError(error) {
        return { hasError: true, error };
    }

    componentDidCatch(error, errorInfo) {
        this.setState({ errorInfo });
        // TODO: Send to error tracking service (e.g., Sentry)
        console.error('[ErrorBoundary] Caught error:', error, errorInfo);
    }

    handleReset = () => {
        this.setState({ hasError: false, error: null, errorInfo: null });
    };

    handleGoHome = () => {
        this.setState({ hasError: false, error: null, errorInfo: null });
        window.location.href = '/login';
    };

    render() {
        // fallback: aísla una pieza (p. ej. la escena 3D) sin tumbar toda la página.
        if (this.state.hasError && 'fallback' in this.props) return this.props.fallback;
        if (this.state.hasError) {
            return (
                <div className="min-h-screen bg-[#020617] flex items-center justify-center p-6">
                    <div className="max-w-md w-full text-center space-y-6">
                        {/* Icon */}
                        <div className="mx-auto w-20 h-20 rounded-2xl bg-red-500/10 border border-red-500/20 flex items-center justify-center">
                            <AlertTriangle className="text-red-400" size={36} />
                        </div>

                        {/* Title */}
                        <div>
                            <h1 className="text-2xl font-bold text-white mb-2">
                                Algo salió mal
                            </h1>
                            <p className="text-gray-400 text-sm leading-relaxed">
                                Ha ocurrido un error inesperado. Puedes intentar recargar
                                la página o volver al inicio.
                            </p>
                        </div>

                        {/* Error detail (dev only) */}
                        {import.meta.env.DEV && this.state.error && (
                            <div className="bg-white/5 border border-white/10 rounded-xl p-4 text-left">
                                <p className="text-xs text-red-400 font-mono break-all">
                                    {this.state.error.toString()}
                                </p>
                            </div>
                        )}

                        {/* Actions */}
                        <div className="flex gap-3 justify-center">
                            <button
                                onClick={this.handleReset}
                                className="flex items-center gap-2 px-5 py-3 rounded-xl bg-primary hover:bg-primary-glow text-white font-bold transition-all shadow-lg shadow-primary/20"
                            >
                                <RefreshCw size={18} />
                                Reintentar
                            </button>
                            <button
                                onClick={this.handleGoHome}
                                className="flex items-center gap-2 px-5 py-3 rounded-xl bg-white/5 hover:bg-white/10 text-white font-medium border border-white/10 transition-all"
                            >
                                <Home size={18} />
                                Ir al Inicio
                            </button>
                        </div>

                        {/* Footer */}
                        <p className="text-gray-600 text-xs">
                            Si el problema persiste, contacta a soporte técnico.
                        </p>
                    </div>
                </div>
            );
        }

        return this.props.children;
    }
}

export default ErrorBoundary;
