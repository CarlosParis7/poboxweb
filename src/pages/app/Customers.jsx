import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Users, Mail, Phone, Package, Search, Loader2 } from 'lucide-react';
import { fetchCustomers } from '../../data/supabaseData';
import { useAuth } from '../../context/AuthContext';

const Customers = () => {
    const { profile } = useAuth();
    const companyId = profile?.company_id;
    const navigate = useNavigate();
    const [customers, setCustomers] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const load = async () => {
            if (!companyId) {
                setCustomers([
                    { id: 'c1', name: 'Juan Pérez', type: 'Personal', plan: 'Premium', email: 'juan@mail.com', phone: '+507 6987-1234', balances: '$125.00' },
                    { id: 'c2', name: 'María López', type: 'Empresa', plan: 'Business', email: 'maria@corp.com', phone: '+507 6543-5678', balances: '$0.00' },
                    { id: 'c3', name: 'Carlos Ruiz', type: 'Personal', plan: 'Básico', email: 'carlos@mail.com', phone: '+507 6111-2222', balances: '$340.00' },
                    { id: 'c4', name: 'Ana García', type: 'Empresa', plan: 'Premium', email: 'ana@empresa.com', phone: '+507 6333-4444', balances: '$0.00' },
                ]);
                setLoading(false);
                return;
            }
            const data = await fetchCustomers(companyId);
            setCustomers(data);
            setLoading(false);
        };
        load();
    }, [companyId]);
    return (
        <div className="space-y-8">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold text-white mb-2">Clientes</h1>
                    <p className="text-text-muted">Directorio de clientes y estados de cuenta.</p>
                </div>
            </div>

            {/* Customers Grid */}
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {customers.map((customer) => (
                    <div key={customer.id} className="glass-card p-6 rounded-2xl hover:bg-white/5 transition-all group relative overflow-hidden">
                        <div className="absolute top-0 right-0 p-4 opacity-50 group-hover:opacity-100 transition-opacity">
                            <span className="text-xs font-bold uppercase tracking-wider text-primary border border-primary/30 px-2 py-1 rounded">
                                {customer.plan}
                            </span>
                        </div>

                        <div className="flex items-center gap-4 mb-6">
                            <div className="w-16 h-16 rounded-full bg-gradient-to-br from-primary to-blue-600 flex items-center justify-center text-white text-xl font-bold">
                                {customer.name.charAt(0)}
                            </div>
                            <div>
                                <h3 className="text-lg font-bold text-white">{customer.name}</h3>
                                <div className="flex items-center gap-1 text-text-muted text-sm mt-1">
                                    <Mail size={14} />
                                    <span>cliente@email.com</span>
                                </div>
                            </div>
                        </div>

                        <div className="grid grid-cols-2 gap-4 py-4 border-t border-b border-white/10 mb-4">
                            <div className="text-center">
                                <span className="block text-2xl font-bold text-white">12</span>
                                <span className="text-xs text-text-muted uppercase tracking-wider">Paquetes</span>
                            </div>
                            <div className="text-center border-l border-white/10">
                                <span className={`block text-2xl font-bold ${customer.balances !== '$0.00' ? 'text-red-500' : 'text-green-500'}`}>
                                    {customer.balances}
                                </span>
                                <span className="text-xs text-text-muted uppercase tracking-wider">Saldo</span>
                            </div>
                        </div>

                        <button
                            onClick={() => navigate(`/app/customers/${customer.id}`)}
                            className="w-full py-2 rounded-lg bg-white/5 hover:bg-white/10 text-white font-medium transition-colors"
                        >
                            Ver Perfil
                        </button>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Customers;
