import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';
import { BRAND, BILLING, CONTACT } from '../config/business';

const money = (n) => `$${Number(n || 0).toFixed(2)}`;

// invoice: { id, date, status, client, amount_raw, items: [{ desc, val }] }
export const generateInvoicePDF = (invoice) => {
    const doc = new jsPDF();
    const pageWidth = doc.internal.pageSize.width;
    const pageHeight = doc.internal.pageSize.height;
    const right = pageWidth - 15;

    // Encabezado: datos del negocio (solo los que existan)
    doc.setFontSize(18);
    doc.setTextColor(11, 34, 61);
    doc.text((BILLING.legalName || BRAND.name).toUpperCase(), 15, 22);
    doc.setFontSize(9);
    doc.setTextColor(100);
    [BILLING.address || BRAND.city, BILLING.ruc && `RUC: ${BILLING.ruc}`, `${CONTACT.email} | ${CONTACT.phone}`]
        .filter(Boolean)
        .forEach((line, i) => doc.text(line, 15, 28 + i * 4.5));

    doc.setFontSize(24);
    doc.setTextColor(23, 126, 249);
    doc.text('FACTURA', right, 24, { align: 'right' });

    doc.setDrawColor(226, 232, 240);
    doc.line(15, 45, right, 45);

    // Datos de la factura y del cliente
    doc.setFontSize(10);
    doc.setTextColor(11, 34, 61);
    [['N° DE FACTURA:', invoice.id], ['FECHA:', invoice.date || ''], ['ESTADO:', (invoice.status || '').toUpperCase()]]
        .forEach(([label, value], i) => {
            doc.setFont('helvetica', 'bold');
            doc.text(label, 15, 56 + i * 6);
            doc.setFont('helvetica', 'normal');
            doc.text(String(value), 50, 56 + i * 6);
        });
    doc.setFont('helvetica', 'bold');
    doc.text('FACTURAR A:', right, 56, { align: 'right' });
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(11);
    doc.text(invoice.client || '', right, 62, { align: 'right' });

    // Líneas reales; si la factura no tiene detalle, una sola línea con el total
    const total = Number(invoice.amount_raw ?? 0);
    const items = invoice.items?.length ? invoice.items : [{ desc: 'Servicio de envío', val: total }];
    autoTable(doc, {
        startY: 80,
        head: [['DESCRIPCIÓN', 'TOTAL']],
        body: items.map(i => [i.desc, money(i.val)]),
        theme: 'grid',
        headStyles: { fillColor: [15, 23, 42], textColor: [255, 255, 255], fontStyle: 'bold' },
        styles: { fontSize: 9, cellPadding: 4, textColor: [51, 65, 85], lineColor: [226, 232, 240], lineWidth: 0.1 },
        columnStyles: { 1: { cellWidth: 35, halign: 'right', fontStyle: 'bold' } },
    });

    const y = doc.lastAutoTable.finalY + 12;
    doc.setFontSize(12);
    doc.setFont('helvetica', 'bold');
    doc.setTextColor(11, 34, 61);
    doc.text('TOTAL:', right - 45, y);
    doc.text(money(total), right, y, { align: 'right' });

    if (BILLING.paymentInstructions) {
        doc.setFontSize(10);
        doc.text('Forma de pago:', 15, y);
        doc.setFont('helvetica', 'normal');
        doc.setFontSize(9);
        doc.setTextColor(100);
        doc.text(doc.splitTextToSize(BILLING.paymentInstructions, 110), 15, y + 6);
    }

    doc.setFontSize(8);
    doc.setTextColor(150);
    doc.text(`${BRAND.name} · Documento no fiscal`, pageWidth / 2, pageHeight - 10, { align: 'center' });

    doc.save(`Factura_${invoice.id}.pdf`);
};
