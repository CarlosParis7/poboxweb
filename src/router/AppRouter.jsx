import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';

// Pages
import LandingPage from '../pages/LandingPage';
import BusinessLanding from '../pages/business/LandingPageB2B';
import Login from '../pages/auth/Login';

// App Layout & Pages
import DashboardLayout from '../layout/DashboardLayout';
import DashboardHome from '../pages/app/DashboardHome';
import Packages from '../pages/app/Packages';
import Customers from '../pages/app/Customers';
import Invoices from '../pages/app/Invoices';
import Reports from '../pages/app/Reports';
import Settings from '../pages/app/Settings';

// Client Layout & Pages
import ClientLayout from '../layout/ClientLayout';
import ClientDashboard from '../pages/client/ClientDashboard';
import ClientPackages from '../pages/client/ClientPackages';
import ClientInvoices from '../pages/client/ClientInvoices';
import ClientProfile from '../pages/client/ClientProfile';

// DEMO Imports
import DemoLayout from '../components/DemoLayout';
import DemoLogin from '../pages/demo/Login';
import ClienteDashboardDemo from '../pages/demo/ClienteDashboard';
import EmpresaDashboardDemo from '../pages/demo/EmpresaDashboard';

export const AppRouter = () => {
    return (
        <Routes>
            {/* Public Routes */}
            <Route path="/" element={<LandingPage />} />
            <Route path="/empresas" element={<BusinessLanding />} />
            <Route path="/login" element={<Login />} />

            {/* DEMO Routes */}
            <Route path="/demo/login" element={<DemoLogin />} />

            <Route path="/demo/cliente" element={<DemoLayout type="client" />}>
                <Route index element={<Navigate to="/demo/cliente/dashboard" replace />} />
                <Route path="dashboard" element={<ClienteDashboardDemo />} />
                <Route path="*" element={<ClienteDashboardDemo />} />
            </Route>

            <Route path="/demo/empresa" element={<DemoLayout type="business" />}>
                <Route index element={<Navigate to="/demo/empresa/dashboard" replace />} />
                <Route path="dashboard" element={<EmpresaDashboardDemo />} />
                <Route path="*" element={<EmpresaDashboardDemo />} />
            </Route>

            {/* App (Admin) Routes */}
            <Route path="/app" element={<DashboardLayout />}>
                <Route index element={<Navigate to="/app/dashboard" replace />} />
                <Route path="dashboard" element={<DashboardHome />} />
                <Route path="packages" element={<Packages />} />
                <Route path="customers" element={<Customers />} />
                <Route path="invoices" element={<Invoices />} />
                <Route path="reports" element={<Reports />} />
                <Route path="settings" element={<Settings />} />
            </Route>

            {/* Client Portal Routes */}
            <Route path="/client" element={<ClientLayout />}>
                <Route index element={<Navigate to="/client/dashboard" replace />} />
                <Route path="dashboard" element={<ClientDashboard />} />
                <Route path="packages" element={<ClientPackages />} />
                <Route path="invoices" element={<ClientInvoices />} />
                <Route path="profile" element={<ClientProfile />} />
            </Route>

            {/* Fallback */}
            <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
    );
};
