import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';

export const generateInvoicePDF = (invoice) => {
    const doc = new jsPDF();
    const pageWidth = doc.internal.pageSize.width;
    const pageHeight = doc.internal.pageSize.height;

    // --- Enterprise Header ---
    // Logo Placeholder (Gray Box)
    doc.setFillColor(240, 240, 240);
    doc.rect(15, 15, 40, 15, 'F');
    doc.setFontSize(10);
    doc.setTextColor(100);
    doc.text("LOGO", 28, 24);

    // Company Details (Right Aligned)
    doc.setFontSize(18);
    doc.setTextColor(15, 23, 42); // Slate-900
    doc.text("BYTELABS LOGISTICS", pageWidth - 15, 20, { align: 'right' });

    doc.setFontSize(9);
    doc.setTextColor(100);
    doc.text("Av. Tecnológica 123, Torre A, Piso 5", pageWidth - 15, 26, { align: 'right' });
    doc.text("Ciudad de Panamá, Panamá", pageWidth - 15, 30, { align: 'right' });
    doc.text("RUC: 15569348-2-2024", pageWidth - 15, 34, { align: 'right' });
    doc.text("soporte@bytelabs.com | +507 6000-0000", pageWidth - 15, 38, { align: 'right' });

    // Divider Line
    doc.setDrawColor(226, 232, 240); // Slate-200
    doc.line(15, 45, pageWidth - 15, 45);

    // --- Invoice Meta & Client Info ---
    doc.setFontSize(24);
    doc.setTextColor(37, 99, 235); // Blue-600
    doc.text("FACTURA", 15, 60);

    doc.setFontSize(10);
    doc.setTextColor(15, 23, 42);

    // Left Column: Invoice Details
    doc.setFont("helvetica", "bold");
    doc.text(`N° DE FACTURA:`, 15, 70);
    doc.setFont("helvetica", "normal");
    doc.text(invoice.id, 50, 70);

    doc.setFont("helvetica", "bold");
    doc.text(`FECHA:`, 15, 76);
    doc.setFont("helvetica", "normal");
    doc.text(invoice.date, 50, 76);

    doc.setFont("helvetica", "bold");
    doc.text(`ESTADO:`, 15, 82);
    doc.setFont("helvetica", "normal");
    doc.setTextColor(invoice.status === 'Pagada' ? '#16a34a' : '#ca8a04');
    doc.text(invoice.status.toUpperCase(), 50, 82);

    // Right Column: Client Details
    doc.setTextColor(15, 23, 42);
    doc.setFont("helvetica", "bold");
    doc.text("FACTURAR A:", pageWidth - 15, 70, { align: 'right' });

    doc.setFont("helvetica", "normal");
    doc.setFontSize(11);
    doc.text(invoice.client, pageWidth - 15, 76, { align: 'right' });
    doc.setFontSize(9);
    doc.setTextColor(100);
    doc.text("Cliente Registrado", pageWidth - 15, 81, { align: 'right' });

    // --- Item Table ---
    // Mock items since the main object is simple
    const items = [
        ["Servicio de Transporte Internacional", "1", invoice.amount, invoice.amount],
        ["Servicio de Manejo y Documentación", "1", "$0.00", "$0.00"],
        ["Impuestos Aduanales (Adelanto)", "1", "$0.00", "$0.00"],
    ];

    autoTable(doc, {
        startY: 95,
        head: [['DESCRIPCIÓN', 'CANT', 'PRECIO UNIT.', 'TOTAL']],
        body: items,
        theme: 'grid',
        headStyles: {
            fillColor: [15, 23, 42], // Slate-900 background
            textColor: [255, 255, 255], // White text
            fontStyle: 'bold',
            halign: 'left' // Text align
        },
        styles: {
            fontSize: 9,
            cellPadding: 4,
            textColor: [51, 65, 85], // Slate-700
            lineColor: [226, 232, 240], // Slate-200
            lineWidth: 0.1,
        },
        columnStyles: {
            0: { cellWidth: 'auto' }, // Description
            1: { cellWidth: 20, halign: 'center' }, // Qty
            2: { cellWidth: 30, halign: 'right' }, // Price
            3: { cellWidth: 30, halign: 'right', fontStyle: 'bold' }, // Total
        },
    });

    // --- Totals ---
    const finalY = doc.lastAutoTable.finalY + 10;

    doc.setFontSize(10);
    doc.setTextColor(100);
    doc.text("Subtotal:", pageWidth - 80, finalY);
    doc.text(invoice.amount, pageWidth - 15, finalY, { align: 'right' });

    doc.text("Impuestos (7%):", pageWidth - 80, finalY + 6);
    doc.text("$0.00", pageWidth - 15, finalY + 6, { align: 'right' });

    doc.setFontSize(12);
    doc.setFont("helvetica", "bold");
    doc.setTextColor(15, 23, 42);
    doc.text("TOTAL A PAGAR:", pageWidth - 80, finalY + 14);
    doc.text(invoice.amount, pageWidth - 15, finalY + 14, { align: 'right' });

    // --- Payment Info ---
    doc.setFontSize(10);
    doc.setFont("helvetica", "bold");
    doc.text("Condiciones de Pago:", 15, finalY + 14);
    doc.setFont("helvetica", "normal");
    doc.setFontSize(9);
    doc.setTextColor(100);
    doc.text("Pago neto a 30 días. Transferencia bancaria a:", 15, finalY + 20);
    doc.text("Banco General | Cuenta Corriente: 03-01-01-123456-7", 15, finalY + 25);

    // --- Footer / Watermark ---
    // Un-commented Watermark text (diagonal) - optional but adds value
    /*
    doc.saveGraphicsState();
    doc.setGState(new doc.GState({ opacity: 0.1 }));
    doc.setFontSize(40);
    doc.setTextColor(200);
    doc.text("DOCUMENTO INTERNO", pageWidth / 2, pageHeight / 2, { align: 'center', angle: 45 });
    doc.restoreGraphicsState();
    */

    doc.setFontSize(8);
    doc.setTextColor(150);
    doc.text("DOCUMENTO INTERNO NO FISCAL - GENERADO POR BYTELABS SYSTEM", pageWidth / 2, pageHeight - 10, { align: 'center' });

    // --- Save ---
    doc.save(`Factura_${invoice.id}.pdf`);
};
