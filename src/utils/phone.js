// Número de WhatsApp en formato internacional, solo dígitos (para wa.me y la API de WhatsApp).
// "6123-4567" → "50761234567" (Panamá por defecto); "+1 305 555 0101" → "13055550101".
export function toWhatsApp(raw) {
    const s = String(raw ?? '').trim();
    let d = s.replace(/\D/g, '');
    if (!s.startsWith('+') && d.length === 8) d = '507' + d;
    return d.length >= 10 && d.length <= 15 ? d : null;
}
