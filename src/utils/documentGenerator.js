import jsPDF from 'jspdf';
import 'jspdf-autotable';

const COMPANY = {
    name: 'BYTELABS LOGISTICS',
    address: 'Av. Tecnológica 123, Torre A, Piso 5',
    city: 'Ciudad de Panamá, Panamá',
    ruc: 'RUC: 15569348-2-2024',
    contact: 'soporte@bytelabs.com | +507 6000-0000',
};

const addHeader = (doc, title, docNumber) => {
    const pageWidth = doc.internal.pageSize.width;

    // Company Name
    doc.setFontSize(18);
    doc.setTextColor(15, 23, 42);
    doc.setFont('helvetica', 'bold');
    doc.text(COMPANY.name, 15, 22);

    doc.setFontSize(8);
    doc.setFont('helvetica', 'normal');
    doc.setTextColor(100);
    doc.text(COMPANY.address, 15, 28);
    doc.text(`${COMPANY.city} | ${COMPANY.ruc}`, 15, 33);
    doc.text(COMPANY.contact, 15, 38);

    // Document Title (right)
    doc.setFontSize(22);
    doc.setTextColor(37, 99, 235);
    doc.setFont('helvetica', 'bold');
    doc.text(title, pageWidth - 15, 24, { align: 'right' });

    doc.setFontSize(9);
    doc.setFont('helvetica', 'normal');
    doc.setTextColor(100);
    doc.text(`N°: ${docNumber}`, pageWidth - 15, 30, { align: 'right' });
    doc.text(`Fecha: ${new Date().toLocaleDateString('es-PA')}`, pageWidth - 15, 35, { align: 'right' });

    // Divider
    doc.setDrawColor(226, 232, 240);
    doc.line(15, 44, pageWidth - 15, 44);
};

const addFooter = (doc, type) => {
    const pageWidth = doc.internal.pageSize.width;
    const pageHeight = doc.internal.pageSize.height;
    doc.setFontSize(7.5);
    doc.setTextColor(160);
    doc.setFont('helvetica', 'normal');
    doc.line(15, pageHeight - 16, pageWidth - 15, pageHeight - 16);
    doc.text(`DOCUMENTO INTERNO NO FISCAL — ${type} — GENERADO POR BYTELABS SYSTEM`, pageWidth / 2, pageHeight - 10, { align: 'center' });
};

const addInfoGrid = (doc, leftFields, rightFields, startY) => {
    const pageWidth = doc.internal.pageSize.width;
    const mid = pageWidth / 2 - 5;

    let y = startY;
    const leftX = 15;
    const rightX = mid + 10;

    // Left box
    doc.setFillColor(248, 250, 252);
    doc.roundedRect(leftX, y, mid - leftX, leftFields.length * 10 + 8, 2, 2, 'F');

    // Right box
    doc.roundedRect(rightX, y, pageWidth - 15 - rightX, rightFields.length * 10 + 8, 2, 2, 'F');

    y += 7;
    leftFields.forEach(([key, value]) => {
        doc.setFontSize(8);
        doc.setTextColor(100);
        doc.setFont('helvetica', 'bold');
        doc.text(key, leftX + 4, y);
        doc.setFont('helvetica', 'normal');
        doc.setTextColor(30);
        doc.text(String(value || '—'), leftX + 50, y);
        y += 10;
    });

    y = startY + 7;
    rightFields.forEach(([key, value]) => {
        doc.setFontSize(8);
        doc.setTextColor(100);
        doc.setFont('helvetica', 'bold');
        doc.text(key, rightX + 4, y);
        doc.setFont('helvetica', 'normal');
        doc.setTextColor(30);
        doc.text(String(value || '—'), rightX + 50, y);
        y += 10;
    });

    return startY + leftFields.length * 10 + 14;
};

// ─── HBL / MBL ────────────────────────────────────────────────────────────────
const generateBillOfLading = (doc_data, type) => {
    const doc = new jsPDF();
    const title = type === 'HBL' ? 'HOUSE BILL OF LADING' : 'MASTER BILL OF LADING';

    addHeader(doc, title, doc_data.document_number);

    const leftFields = [
        ['Shipper/Exportador:', doc_data.shipper || 'ByteLabs Freight Inc.'],
        ['Consignatario:', doc_data.client],
        ['Notify Party:', doc_data.notify || doc_data.client],
        ['Operación ID:', doc_data.operation_id],
    ];
    const rightFields = [
        ['Puerto de Carga:', doc_data.origin || 'Miami, FL'],
        ['Puerto de Descarga:', doc_data.destination || 'Panamá'],
        ['Via:', doc_data.via || 'Directo'],
        ['Fecha:', doc_data.created_at],
    ];

    const afterGrid = addInfoGrid(doc, leftFields, rightFields, 50);

    doc.autoTable({
        startY: afterGrid,
        head: [['Descripción de la Mercancía', 'Contenedor', 'Peso Bruto', 'Medidas', 'Flete']],
        body: [
            [doc_data.description || 'Mercancía General', doc_data.containers || '1x20\'', doc_data.weight || '—', doc_data.measures || '—', 'PREPAID'],
        ],
        theme: 'grid',
        headStyles: { fillColor: [15, 23, 42], textColor: [255, 255, 255], fontStyle: 'bold', fontSize: 8 },
        styles: { fontSize: 9, cellPadding: 5, textColor: [51, 65, 85], lineColor: [226, 232, 240], lineWidth: 0.1 },
    });

    if (doc_data.notes) {
        const y = doc.lastAutoTable.finalY + 8;
        doc.setFontSize(8);
        doc.setTextColor(100);
        doc.text('Notas:', 15, y);
        doc.setTextColor(30);
        doc.text(doc_data.notes, 15, y + 6);
    }

    addFooter(doc, type);
    doc.save(`${type}_${doc_data.document_number}.pdf`);
};

// ─── AWB / HAWB ───────────────────────────────────────────────────────────────
const generateAirWaybill = (doc_data, type) => {
    const doc = new jsPDF();
    const title = type === 'AWB' ? 'AIR WAYBILL' : 'HOUSE AIR WAYBILL';

    addHeader(doc, title, doc_data.document_number);

    const leftFields = [
        ['Shipper:', doc_data.shipper || 'ByteLabs Freight Inc.'],
        ['Consignee:', doc_data.client],
        ['Aeropuerto Origen:', doc_data.origin || 'MIA — Miami'],
        ['Operación ID:', doc_data.operation_id],
    ];
    const rightFields = [
        ['Aeropuerto Destino:', doc_data.destination || 'PTY — Panamá'],
        ['Aerolínea:', doc_data.airline || 'Copa Airlines'],
        ['N° Vuelo:', doc_data.flight || '—'],
        ['Fecha:', doc_data.created_at],
    ];

    const afterGrid = addInfoGrid(doc, leftFields, rightFields, 50);

    doc.autoTable({
        startY: afterGrid,
        head: [['Descripción', 'Piezas', 'Peso Bruto (kg)', 'Dimensiones', 'Flete']],
        body: [[doc_data.description || 'Mercancía General', '1', doc_data.weight || '—', doc_data.measures || '—', 'PREPAID']],
        theme: 'grid',
        headStyles: { fillColor: [15, 23, 42], textColor: [255, 255, 255], fontStyle: 'bold', fontSize: 8 },
        styles: { fontSize: 9, cellPadding: 5, textColor: [51, 65, 85], lineColor: [226, 232, 240], lineWidth: 0.1 },
    });

    addFooter(doc, type);
    doc.save(`${type}_${doc_data.document_number}.pdf`);
};

// ─── PREFACTURA ───────────────────────────────────────────────────────────────
const generatePrefactura = (doc_data) => {
    const doc = new jsPDF();

    addHeader(doc, 'PREFACTURA', doc_data.document_number);

    const leftFields = [
        ['Cliente:', doc_data.client],
        ['Operación ID:', doc_data.operation_id],
        ['Origen:', doc_data.origin || '—'],
    ];
    const rightFields = [
        ['Fecha Emisión:', doc_data.created_at],
        ['Destino:', doc_data.destination || '—'],
        ['Tipo:', 'Carga General'],
    ];

    const afterGrid = addInfoGrid(doc, leftFields, rightFields, 50);

    doc.autoTable({
        startY: afterGrid,
        head: [['Concepto', 'Detalle', 'Monto']],
        body: [
            ['Flete Internacional', doc_data.description || 'Servicio de transporte', '$0.00'],
            ['Manejo y Documentación', 'Handling fee', '$0.00'],
            ['Seguro de Carga', 'Insurance (if applicable)', '$0.00'],
            ['Servicios Portuarios', 'Port handling', '$0.00'],
        ],
        foot: [['', 'TOTAL ESTIMADO', '$0.00']],
        theme: 'grid',
        headStyles: { fillColor: [15, 23, 42], textColor: [255, 255, 255], fontStyle: 'bold', fontSize: 8 },
        footStyles: { fillColor: [240, 249, 255], textColor: [15, 23, 42], fontStyle: 'bold', fontSize: 10 },
        styles: { fontSize: 9, cellPadding: 5, textColor: [51, 65, 85], lineColor: [226, 232, 240], lineWidth: 0.1 },
        columnStyles: { 2: { halign: 'right', fontStyle: 'bold' } },
    });

    const finalY = doc.lastAutoTable.finalY + 8;
    doc.setFontSize(8);
    doc.setTextColor(150);
    doc.text('* Esta prefactura es un estimado y no constituye un documento fiscal ni definitivo.', 15, finalY);
    doc.text('Los montos pueden variar según condiciones finales de la operación.', 15, finalY + 5);

    addFooter(doc, 'PREFACTURA');
    doc.save(`PREFAC_${doc_data.document_number}.pdf`);
};

// ─── MAIN EXPORT ──────────────────────────────────────────────────────────────
export const generateLogisticsDocument = (doc_data) => {
    switch (doc_data.type) {
        case 'HBL': return generateBillOfLading(doc_data, 'HBL');
        case 'MBL': return generateBillOfLading(doc_data, 'MBL');
        case 'AWB': return generateAirWaybill(doc_data, 'AWB');
        case 'HAWB': return generateAirWaybill(doc_data, 'HAWB');
        case 'PREFAC': return generatePrefactura(doc_data);
        default: console.warn('Unknown document type:', doc_data.type);
    }
};
