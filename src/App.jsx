import React, { Suspense } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';

// Auth & Contexts (Static for speed)
import { AuthProvider } from './context/AuthContext';
import { FeatureProvider } from './context/FeatureContext';
import ProtectedRoute from './components/ProtectedRoute';

// Layouts (Static for consistent shell)
import DashboardLayout from './layout/DashboardLayout';
import ClientLayout from './layout/ClientLayout';

// Loading Fallback
// We'll fallback to a simple div loader
const PageFallback = () => (
    <div className="min-h-screen bg-[#020617] flex items-center justify-center">
        <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
    </div>
);

// Lazy Loaded Pages
const LandingPage = React.lazy(() => import('./pages/LandingPage'));
const BusinessLanding = React.lazy(() => import('./pages/business/LandingPageB2B'));
const Login = React.lazy(() => import('./pages/auth/Login'));
const ByteLabsControlPanel = React.lazy(() => import('./pages/ByteLabsControlPanel'));

// App (Admin) Pages
const DashboardHome = React.lazy(() => import('./pages/app/DashboardHome'));
const Packages = React.lazy(() => import('./pages/app/Packages'));
const Customers = React.lazy(() => import('./pages/app/Customers'));
const CustomerProfile = React.lazy(() => import('./pages/app/CustomerProfile'));
const Invoices = React.lazy(() => import('./pages/app/Invoices'));
const OperationsProfit = React.lazy(() => import('./pages/app/OperationsProfit'));
const Quotes = React.lazy(() => import('./pages/app/Quotes'));
const Reports = React.lazy(() => import('./pages/app/Reports'));
const Settings = React.lazy(() => import('./pages/app/Settings'));
const Providers = React.lazy(() => import('./pages/app/Providers'));
const Documents = React.lazy(() => import('./pages/app/Documents'));

// Client Pages
const ClientDashboard = React.lazy(() => import('./pages/client/ClientDashboard'));
const ClientPackages = React.lazy(() => import('./pages/client/ClientPackages'));
const ClientInvoices = React.lazy(() => import('./pages/client/ClientInvoices'));
const ClientProfile = React.lazy(() => import('./pages/client/ClientProfile'));
const PublicQuoter = React.lazy(() => import('./pages/client/PublicQuoter'));

function App() {
    return (
        <AuthProvider>
            <FeatureProvider>
                <Router>
                    <Suspense fallback={<PageFallback />}>
                        <Routes>
                            {/* Public Routes */}
                            <Route path="/" element={<LandingPage />} />
                            <Route path="/empresas" element={<BusinessLanding />} />
                            <Route path="/login" element={<Login />} />
                            <Route path="/bytelabs-control" element={<ByteLabsControlPanel />} />

                            {/* App (Admin) Routes — Protected */}
                            <Route path="/app" element={
                                <ProtectedRoute allowedRoles={['admin']}>
                                    <DashboardLayout />
                                </ProtectedRoute>
                            }>
                                <Route index element={<Navigate to="/app/dashboard" replace />} />
                                <Route path="dashboard" element={<DashboardHome />} />
                                <Route path="packages" element={<Packages />} />
                                <Route path="customers" element={<Customers />} />
                                <Route path="customers/:id" element={<CustomerProfile />} />
                                <Route path="invoices" element={<Invoices />} />
                                <Route path="operations" element={<OperationsProfit />} />
                                <Route path="quotes" element={<Quotes />} />
                                <Route path="providers" element={<Providers />} />
                                <Route path="documents" element={<Documents />} />
                                <Route path="reports" element={<Reports />} />
                                <Route path="settings" element={<Settings />} />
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
                                <Route path="quoter" element={<PublicQuoter />} />
                                <Route path="profile" element={<ClientProfile />} />
                            </Route>

                            {/* Fallback */}
                            <Route path="*" element={<Navigate to="/" replace />} />
                        </Routes>
                    </Suspense>
                </Router>
            </FeatureProvider>
        </AuthProvider>
    );
}

export default App;
