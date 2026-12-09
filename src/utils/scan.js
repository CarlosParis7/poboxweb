// Limpia lo que manda la pistola: algunas etiquetas traen más que el tracking en el código de barras.
export function normalizeTracking(raw) {
    const code = String(raw).replace(/\s+/g, '').toUpperCase();
    // USPS: "420" + ZIP (5 o 9 dígitos) delante del tracking (que empieza en 9 y tiene 20-22+ dígitos).
    const usps = code.match(/^420\d{5}(?:\d{4})?(9\d{19,})$/);
    if (usps) return usps[1];
    // FedEx: código de 34 dígitos; el tracking son los últimos 12.
    // ponytail: heurística por largo; si aparece otro formato de 34 dígitos, revisar aquí.
    if (/^\d{34}$/.test(code)) return code.slice(-12);
    return code;
}

// "2001", "boxu2001", "BOXU 2001" → "BOXU2001"
export function normalizeLocker(raw) {
    const digits = String(raw).replace(/\D/g, '');
    return digits ? `BOXU${digits}` : '';
}

// "BOXU2001" → "BOXU 2001": así lo lee el cliente; en la base se guarda junto.
export const showLocker = (id) => id?.replace(/^BOXU(?=\d)/, 'BOXU ');

// Pitido corto: el operador no tiene que mirar la pantalla para saber si entró.
export function beep(ok = true) {
    try {
        const ctx = new (window.AudioContext || window.webkitAudioContext)();
        const osc = ctx.createOscillator();
        osc.frequency.value = ok ? 880 : 220;
        osc.connect(ctx.destination);
        osc.start();
        osc.stop(ctx.currentTime + (ok ? 0.12 : 0.35));
        osc.onended = () => ctx.close();
    } catch { /* sin audio, no pasa nada */ }
}
