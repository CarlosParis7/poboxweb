import ExcelJS from "exceljs";

export async function exportToExcel(data) {
    const workbook = new ExcelJS.Workbook();
    const worksheet = workbook.addWorksheet("Operaciones");

    // Encabezados
    worksheet.columns = [
        { header: "ID", key: "id", width: 15 },
        { header: "Cliente", key: "cliente", width: 25 },
        { header: "Tipo", key: "tipo", width: 20 },
        { header: "Estado", key: "estado", width: 20 },
        { header: "Profit", key: "profit", width: 15 },
    ];

    // Formato de moneda para la columna profit
    worksheet.getColumn("profit").numFmt = '"$"#,##0.00';

    // Agregar filas
    data.forEach((row) => {
        worksheet.addRow(row);
    });

    // Estilo opcional
    worksheet.getRow(1).font = { bold: true };

    // Generar buffer
    const buffer = await workbook.xlsx.writeBuffer();

    return buffer;
}

export async function downloadExcel(data, fileName = "reporte.xlsx") {
    try {
        const buffer = await exportToExcel(data);
        const blob = new Blob([buffer], {
            type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
        });

        const url = window.URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = fileName;
        a.click();
        window.URL.revokeObjectURL(url);
    } catch (error) {
        console.error("Error downloading excel:", error);
    }
}
