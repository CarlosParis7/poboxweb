export const clientProfile = {
    name: "Alejandra Torres",
    email: "atorres@empresa.com",
    lockerId: "MIA-4092",
    company: "Design Studio S.A.S",
    phone: "+507 6123-4567",
    avatar: "AT",
    address: {
        street: "7890 NW 25th St",
        city: "Miami",
        state: "FL",
        zip: "33122",
        country: "USA",
        fullAddress: "7890 NW 25th St, Miami, FL 33122, USA"
    }
};

export const clientPackages = [
    {
        id: "TRK-99887766",
        status: "En Tránsito",
        desc: "Laptop MacBook Pro",
        weight: "4.5 lbs",
        date: "2024-03-10",
        origin: "Amazon USA",
        history: [
            { event: "Recibido en Miami", date: "10 Mar, 10:00 AM", done: true },
            { event: "Procesado", date: "10 Mar, 02:30 PM", done: true },
            { event: "En vuelo a Bogotá", date: "12 Mar, 08:00 AM", done: true },
            { event: "Aduana", date: "Pendiente", done: false },
        ]
    },
    {
        id: "TRK-22334455",
        status: "Listo",
        desc: "Componentes Electrónicos",
        weight: "2.0 lbs",
        date: "2024-03-05",
        origin: "Tech Distributors Inc.",
        history: [
            { event: "Recibido en Miami", date: "05 Mar, 09:00 AM", done: true },
            { event: "En vuelo", date: "06 Mar, 11:00 PM", done: true },
            { event: "Disponible en Tienda", date: "08 Mar, 03:00 PM", done: true }
        ]
    },
    {
        id: "TRK-11223344",
        status: "Entregado",
        desc: "Libros Técnicos",
        weight: "1.5 lbs",
        date: "2024-02-28",
        origin: "Barnes & Noble",
        history: [
            { event: "Entregado", date: "01 Mar, 10:00 AM", done: true }
        ]
    }
];

export const clientInvoices = [
    {
        id: "INV-2024-001",
        date: "2024-03-08",
        amount: 45.50,
        status: "Pendiente",
        items: [
            { desc: "Flete Aéreo - Carga General", val: 15.00 },
            { desc: "Seguro", val: 2.50 },
            { desc: "Impuestos", val: 28.00 }
        ]
    },
    {
        id: "INV-2024-002",
        date: "2024-03-01",
        amount: 12.00,
        status: "Pagada",
        items: [
            { desc: "Flete Aéreo - Libros", val: 12.00 }
        ]
    }
];
