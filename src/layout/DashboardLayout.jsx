import React, { useState } from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar';
import Topbar from './Topbar';
import PackageModal from '../components/PackageModal';
import ClientModal from '../components/ClientModal';

const DashboardLayout = () => {
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);
    const [isPackageModalOpen, setIsPackageModalOpen] = useState(false);
    const [packageModalData, setPackageModalData] = useState(null);
    const [isClientModalOpen, setIsClientModalOpen] = useState(false);
    const [onPackageSave, setOnPackageSave] = useState(null);

    const handleOpenPackageModal = (data = null, onSave = null) => {
        setPackageModalData(data);
        setOnPackageSave(() => onSave);
        setIsPackageModalOpen(true);
    };

    const handleOpenClientModal = () => setIsClientModalOpen(true);

    return (
        <div className="min-h-screen bg-background flex font-sans selection:bg-primary selection:text-white">
            <Sidebar isOpen={isSidebarOpen} onClose={() => setIsSidebarOpen(false)} />
            <div className="flex-1 flex flex-col min-h-screen h-screen overflow-hidden">
                <Topbar
                    onOpenPackage={() => handleOpenPackageModal(null)}
                    onOpenClient={handleOpenClientModal}
                    onToggleSidebar={() => setIsSidebarOpen(!isSidebarOpen)}
                />
                <main className="flex-1 overflow-y-auto p-4 md:p-8 relative">
                    {/* Background Glow */}
                    <div className="absolute top-0 left-0 w-full h-[500px] bg-primary/5 blur-[120px] pointer-events-none" />
                    <div className="relative z-10 max-w-7xl mx-auto">
                        <Outlet context={{
                            openPackageModal: handleOpenPackageModal,
                            openClientModal: handleOpenClientModal
                        }} />
                    </div>
                </main>
            </div>

            {/* Global Modals */}
            <PackageModal
                isOpen={isPackageModalOpen}
                onClose={() => setIsPackageModalOpen(false)}
                initialData={packageModalData}
                onSave={onPackageSave}
            />
            <ClientModal isOpen={isClientModalOpen} onClose={() => setIsClientModalOpen(false)} />
        </div>
    );
};

export default DashboardLayout;
