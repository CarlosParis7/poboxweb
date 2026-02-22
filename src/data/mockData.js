import { Package, Users, DollarSign, AlertCircle } from 'lucide-react';

export const stats = [
    { title: "Paquetes Hoy", value: "24", change: "+12%", icon: Package, color: "text-blue-500", bg: "bg-blue-500/10" },
    { title: "Pendientes Facturar", value: "8", change: "-2", icon: AlertCircle, color: "text-yellow-500", bg: "bg-yellow-500/10" },
    { title: "Facturas Pendientes", value: "$1,250", change: "+5%", icon: DollarSign, color: "text-green-500", bg: "bg-green-500/10" },
    { title: "Ingresos Mes", value: "$45,200", change: "+18%", icon: Users, color: "text-purple-500", bg: "bg-purple-500/10" },
];

export const packages = [
    { id: "BOX-10293", client: "Tech Solutions Inc", date: "2024-01-15", status: "En Almacén", type: "Casillero", weight: "2.5 kg" },
    { id: "BOX-10294", client: "Juan Perez", date: "2024-01-15", status: "En Tránsito", type: "Aéreo", weight: "1.2 kg" },
    { id: "BOX-10295", client: "Importadora Global", date: "2024-01-14", status: "Entregado", type: "Marítimo", weight: "150 kg" },
    { id: "BOX-10296", client: "Ana García", date: "2024-01-14", status: "Pendiente Pago", type: "Casillero", weight: "0.5 kg" },
    { id: "BOX-10297", client: "MegaCorp SAS", date: "2024-01-13", status: "En Almacén", type: "Consolidado", weight: "12.0 kg" },
];

export const invoices = [
    { id: "INV-001", client: "Tech Solutions Inc", date: "2024-01-15", amount: "$45.00", status: "Pagada" },
    { id: "INV-002", client: "Ana García", date: "2024-01-14", amount: "$12.50", status: "Pendiente" },
    { id: "INV-003", client: "Importadora Global", date: "2024-01-12", amount: "$850.00", status: "Vencida" },
    { id: "INV-004", client: "MegaCorp SAS", date: "2024-01-10", amount: "$120.00", status: "Pagada" },
];

export const customers = [
    { id: 1, name: "Tech Solutions Inc", type: "Empresa", plan: "Premium", balances: "$0.00" },
    { id: 2, name: "Juan Perez", type: "Personal", plan: "Estándar", balances: "$15.00" },
    { id: 3, name: "Importadora Global", type: "Empresa", plan: "Corporate", balances: "$850.00" },
    { id: 4, name: "Ana García", type: "Personal", plan: "Estándar", balances: "$12.50" },
    { id: 5, name: "MegaCorp SAS", type: "Empresa", plan: "Premium", balances: "$0.00" },
];

export const revenueData = [
    { name: 'Ene', income: 4000 },
    { name: 'Feb', income: 3000 },
    { name: 'Mar', income: 2000 },
    { name: 'Abr', income: 2780 },
    { name: 'May', income: 1890 },
    { name: 'Jun', income: 2390 },
    { name: 'Jul', income: 3490 },
];

// Multi-tenant ready: all records include company_id
const COMPANY_ID = 'company-001';

export const providers = [
    { id: 'PRV-001', company_id: COMPANY_ID, name: 'Maersk Line Panama', type: 'naviera', contact_name: 'Carlos Ríos', phone: '+507 6000-1111', email: 'crios@maersk.com', status: 'activo', created_at: '2024-01-10' },
    { id: 'PRV-002', company_id: COMPANY_ID, name: 'Copa Airlines Cargo', type: 'aerolinea', contact_name: 'Andrea Mora', phone: '+507 6000-2222', email: 'amora@copaair.com', status: 'activo', created_at: '2024-01-12' },
    { id: 'PRV-003', company_id: COMPANY_ID, name: 'Transportes El Rápido', type: 'transportista', contact_name: 'Pedro Solis', phone: '+507 6000-3333', email: 'psolis@rapidopa.com', status: 'activo', created_at: '2024-01-15' },
    { id: 'PRV-004', company_id: COMPANY_ID, name: 'Agencia Aduana Castillo', type: 'corredor_aduana', contact_name: 'Luisa Castillo', phone: '+507 6000-4444', email: 'lcastillo@aduanacastillo.com', status: 'activo', created_at: '2024-01-18' },
    { id: 'PRV-005', company_id: COMPANY_ID, name: 'Puerto Balboa Servicios', type: 'puerto', contact_name: 'Marcos Herrera', phone: '+507 6000-5555', email: 'mherrera@puertob.com', status: 'inactivo', created_at: '2024-01-20' },
    { id: 'PRV-006', company_id: COMPANY_ID, name: 'Global Freight Forwarders', type: 'agente_carga', contact_name: 'Sara Chen', phone: '+507 6000-6666', email: 'schen@globalff.com', status: 'activo', created_at: '2024-02-01' },
];

