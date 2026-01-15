import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { revenueData } from '../../data/mockData';

const Reports = () => {
    return (
        <div className="space-y-8">
            <div>
                <h1 className="text-3xl font-bold text-white mb-2">Reportes</h1>
                <p className="text-text-muted">Análisis financiero y operativo.</p>
            </div>

            <div className="grid lg:grid-cols-2 gap-8">
                {/* Revenue Chart */}
                <div className="glass-card p-6 rounded-2xl h-[400px]">
                    <h3 className="text-lg font-bold text-white mb-6">Ingresos Mensuales</h3>
                    <ResponsiveContainer width="100%" height="85%">
                        <BarChart data={revenueData}>
                            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" vertical={false} />
                            <XAxis
                                dataKey="name"
                                stroke="#94a3b8"
                                fontSize={12}
                                tickLine={false}
                                axisLine={false}
                            />
                            <YAxis
                                stroke="#94a3b8"
                                fontSize={12}
                                tickLine={false}
                                axisLine={false}
                                tickFormatter={(value) => `$${value}`}
                            />
                            <Tooltip
                                contentStyle={{ backgroundColor: '#1e293b', border: 'none', borderRadius: '8px', color: '#fff' }}
                                cursor={{ fill: 'rgba(255,255,255,0.05)' }}
                            />
                            <Bar dataKey="income" fill="#3b82f6" radius={[4, 4, 0, 0]} />
                        </BarChart>
                    </ResponsiveContainer>
                </div>

                {/* Example Summary Card */}
                <div className="glass-card p-6 rounded-2xl">
                    <h3 className="text-lg font-bold text-white mb-6">Resumen Operativo</h3>
                    <div className="space-y-6">
                        <div className="flex justify-between items-center pb-4 border-b border-white/5">
                            <span className="text-text-muted">Total Paquetes Recibidos</span>
                            <span className="text-xl font-bold text-white">1,245</span>
                        </div>
                        <div className="flex justify-between items-center pb-4 border-b border-white/5">
                            <span className="text-text-muted">Total Facturado</span>
                            <span className="text-xl font-bold text-green-500">$45,200</span>
                        </div>
                        <div className="flex justify-between items-center pb-4 border-b border-white/5">
                            <span className="text-text-muted">Cuentas por Cobrar</span>
                            <span className="text-xl font-bold text-red-500">$2,340</span>
                        </div>
                        <div className="flex justify-between items-center">
                            <span className="text-text-muted">Clientes Activos</span>
                            <span className="text-xl font-bold text-blue-500">342</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Reports;
