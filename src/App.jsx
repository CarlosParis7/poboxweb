import React, { Suspense } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';

// Auth & Contexts (Static for speed)
import { AuthProvider } from './context/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';
import { PrefsProvider } from './i18n/prefs';

// Layouts: diferidos para que la portada no cargue el código de los paneles.
const DashboardLayout = React.lazy(() => import('./layout/DashboardLayout'));
const ClientLayout = React.lazy(() => import('./layout/ClientLayout'));

// Loading Fallback
// We'll fallback to a simple div loader
const PageFallback = () => (
    <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
    </div>
);

// Lazy Loaded Pages
const LandingPage = React.lazy(() => import('./pages/LandingPage'));
const Login = React.lazy(() => import('./pages/auth/Login'));
const Register = React.lazy(() => import('./pages/auth/Register'));
const Privacy = React.lazy(() => import('./pages/Privacy'));
const StorePage = React.lazy(() => import('./pages/StorePage'));
const LogoPreview = React.lazy(() => import('./pages/LogoPreview'));
const Unsubscribe = React.lazy(() => import('./pages/Unsubscribe'));

// App (Admin) Pages
const DashboardHome = React.lazy(() => import('./pages/app/DashboardHome'));
const Packages = React.lazy(() => import('./pages/app/Packages'));
const Reception = React.lazy(() => import('./pages/app/Reception'));
const Customers = React.lazy(() => import('./pages/app/Customers'));
const CustomerProfile = React.lazy(() => import('./pages/app/CustomerProfile'));
const Invoices = React.lazy(() => import('./pages/app/Invoices'));
const Providers = React.lazy(() => import('./pages/app/Providers'));
const Offers = React.lazy(() => import('./pages/app/Offers'));
const AuthorizedCheck = React.lazy(() => import('./pages/app/AuthorizedCheck'));

// Client Pages
const ClientDashboard = React.lazy(() => import('./pages/client/ClientDashboard'));
const ClientPackages = React.lazy(() => import('./pages/client/ClientPackages'));
const ClientInvoices = React.lazy(() => import('./pages/client/ClientInvoices'));
const ClientProfile = React.lazy(() => import('./pages/client/ClientProfile'));

function App() {
    return (
        <AuthProvider>
                <Router>
                  <PrefsProvider>
                    <Suspense fallback={<PageFallback />}>
                        <Routes>
                            {/* Public Routes */}
                            <Route path="/" element={<LandingPage />} />
                            <Route path="/login" element={<Login />} />
                            <Route path="/registro" element={<Register />} />
                            <Route path="/privacidad" element={<Privacy />} />
                            <Route path="/envios/:slug" element={<StorePage />} />
                            <Route path="/logo-animacion" element={<LogoPreview />} />
                            <Route path="/baja" element={<Unsubscribe />} />

                            {/* App (Admin) Routes — Protected */}
                            <Route path="/app" element={
                                <ProtectedRoute allowedRoles={['admin']}>
                                    <DashboardLayout />
                                </ProtectedRoute>
                            }>
                                <Route index element={<Navigate to="/app/dashboard" replace />} />
                                <Route path="dashboard" element={<DashboardHome />} />
                                <Route path="packages" element={<Packages />} />
                                <Route path="reception" element={<Reception />} />
                                <Route path="customers" element={<Customers />} />
                                <Route path="customers/:id" element={<CustomerProfile />} />
                                <Route path="invoices" element={<Invoices />} />
                                <Route path="providers" element={<Providers />} />
                                <Route path="offers" element={<Offers />} />
                                <Route path="autorizado/:code" element={<AuthorizedCheck />} />
                            </Route>

                            {/* Client Portal Routes — Protected */}
                            <Route path="/client" element={
                                <ProtectedRoute allowedRoles={['client', 'admin']}>
                                    <ClientLayout />
                                </ProtectedRoute>
                            }>
                                <Route index element={<Navigate to="/client/dashboard" replace />} />
                                <Route path="dashboard" element={<ClientDashboard />} />
                                <Route path="packages" element={<ClientPackages />} />
                                <Route path="invoices" element={<ClientInvoices />} />
                                <Route path="profile" element={<ClientProfile />} />
                            </Route>

                            {/* Fallback */}
                            <Route path="*" element={<Navigate to="/" replace />} />
                        </Routes>
                    </Suspense>
                  </PrefsProvider>
                </Router>
        </AuthProvider>
    );
}

export default App;
