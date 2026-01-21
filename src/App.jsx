import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import LandingPage from './pages/LandingPage';
import DashboardLayout from './layout/DashboardLayout';
import DashboardHome from './pages/app/DashboardHome';
import Packages from './pages/app/Packages';
import Customers from './pages/app/Customers';
import Invoices from './pages/app/Invoices';
import Reports from './pages/app/Reports';
import Settings from './pages/app/Settings';

import Login from './pages/auth/Login';
import ClientLayout from './layout/ClientLayout';
import ClientDashboard from './pages/client/ClientDashboard';
import ClientPackages from './pages/client/ClientPackages';
import ClientInvoices from './pages/client/ClientInvoices';
import ClientProfile from './pages/client/ClientProfile';
import BusinessLanding from './pages/business/LandingPageB2B';

function App() {
    return (
        <Router>
            <Routes>
                {/* Landing Page Route */}
                <Route path="/" element={<LandingPage />} />
                <Route path="/empresas" element={<BusinessLanding />} />
                <Route path="/login" element={<Login />} />

                {/* Client Portal Routes */}
                <Route path="/client" element={<ClientLayout />}>
                    <Route index element={<Navigate to="/client/dashboard" replace />} />
                    <Route path="dashboard" element={<ClientDashboard />} />
                    <Route path="packages" element={<ClientPackages />} />
                    <Route path="invoices" element={<ClientInvoices />} />
                    <Route path="profile" element={<ClientProfile />} />
                </Route>

                {/* Dashboard Routes with Layout */}
                <Route path="/app" element={<DashboardLayout />}>
                    <Route index element={<Navigate to="/app/dashboard" replace />} />
                    <Route path="dashboard" element={<DashboardHome />} />
                    <Route path="packages" element={<Packages />} />
                    <Route path="customers" element={<Customers />} />
                    <Route path="invoices" element={<Invoices />} />
                    <Route path="reports" element={<Reports />} />
                    <Route path="settings" element={<Settings />} />
                </Route>
            </Routes>
        </Router>
    );
}

export default App;
