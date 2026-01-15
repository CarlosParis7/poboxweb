import React from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar';
import Topbar from './Topbar';

const DashboardLayout = () => {
    return (
        <div className="min-h-screen bg-[#020617] flex font-sans selection:bg-primary selection:text-white">
            <Sidebar />
            <div className="flex-1 flex flex-col min-h-screen h-screen overflow-hidden">
                <Topbar />
                <main className="flex-1 overflow-y-auto p-8 relative">
                    {/* Background Glow */}
                    <div className="absolute top-0 left-0 w-full h-[500px] bg-primary/5 blur-[120px] pointer-events-none" />
                    <div className="relative z-10 max-w-7xl mx-auto">
                        <Outlet />
                    </div>
                </main>
            </div>
        </div>
    );
};

export default DashboardLayout;
