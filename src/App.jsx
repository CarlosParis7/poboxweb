import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';

// Auth
import { AuthProvider } from './context/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';

// Pages
import LandingPage from './pages/LandingPage';
import BusinessLanding from './pages/business/LandingPageB2B';
import Login from './pages/auth/Login';
import ByteLabsControlPanel from './pages/ByteLabsControlPanel';

// App Layout & Pages
import DashboardLayout from './layout/DashboardLayout';
import DashboardHome from './pages/app/DashboardHome';
import Packages from './pages/app/Packages';
import Customers from './pages/app/Customers';
import CustomerProfile from './pages/app/CustomerProfile';
import Invoices from './pages/app/Invoices';
import OperationsProfit from './pages/app/OperationsProfit';
import Quotes from './pages/app/Quotes';
import Reports from './pages/app/Reports';
import Settings from './pages/app/Settings';
import Providers from './pages/app/Providers';
import Documents from './pages/app/Documents';

// Client Layout & Pages
import ClientLayout from './layout/ClientLayout';
import ClientDashboard from './pages/client/ClientDashboard';
import ClientPackages from './pages/client/ClientPackages';
import ClientInvoices from './pages/client/ClientInvoices';
import ClientProfile from './pages/client/ClientProfile';
import PublicQuoter from './pages/client/PublicQuoter';
import { FeatureProvider } from './context/FeatureContext';

function App() {
    return (
        <AuthProvider>
            <FeatureProvider>
                <Router>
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
                </Router>
            </FeatureProvider>
        </AuthProvider>
    );
}

export default App;
