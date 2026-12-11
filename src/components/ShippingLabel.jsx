import React from 'react';
import { LogoMark } from './Logo';
import { WAREHOUSE } from '../config/business';
import { useT } from '../i18n/prefs';

// Barras decorativas derivadas del texto (no es un código escaneable).
const Bars = ({ text }) => {
    const widths = [...text].flatMap(ch => {
        const n = ch.charCodeAt(0);
        return [1 + (n % 3), 1 + ((n >> 2) % 2), 1 + ((n >> 3) % 3), 1 + ((n >> 1) % 2)];
    });
    let x = 0;
    const rects = widths.map((w, i) => { const r = i % 2 === 0 ? <rect key={i} x={x} width={w} height="40" /> : null; x += w; return r; });
    return <svg viewBox={`0 0 ${x} 40`} preserveAspectRatio="none" className="w-full h-12" fill="currentColor" aria-hidden="true">{rects}</svg>;
};

// Etiqueta de envío Urban Box: la dirección de Miami del cliente con su casillero.
const ShippingLabel = ({ name: given, locker = 'BOXU 2001', className = '' }) => {
    const t = useT();
    const name = given || t('Tu nombre');
    return (
    <div className={`relative bg-[#F4F7FB] text-[#0B223D] rounded-2xl shadow-[0_30px_60px_-15px_rgba(0,0,0,0.6)] overflow-hidden font-sans ${className}`}>
        {/* Cabecera */}
        <div className="flex items-center justify-between px-5 py-3.5 border-b-2 border-[#0B223D]">
            <span className="flex items-center gap-2">
                <LogoMark className="h-7 w-auto text-[#0B223D]" />
                <span className="font-brand font-extrabold text-sm tracking-tight">URBAN BOX</span>
            </span>
            <span className="font-brand font-extrabold text-xl tracking-tight">MIA <span className="text-[#177EF9]">→</span> PTY</span>
        </div>

        <div className="grid grid-cols-[1fr_auto]">
            <div className="px-5 py-4 space-y-3 border-r-2 border-dashed border-[#0B223D]/25">
                <div>
                    <p className="text-[9px] font-bold tracking-[0.2em] text-[#0B223D]/50">ENVIAR A · SHIP TO</p>
                    <p className="font-bold text-[15px] leading-snug break-words">{name} {locker}</p>
                </div>
                <div className="text-[13px] leading-relaxed font-medium">
                    <p>{WAREHOUSE.street}</p>
                    <p>{WAREHOUSE.city}, {WAREHOUSE.state} {WAREHOUSE.zip}</p>
                    <p>{WAREHOUSE.phone}</p>
                </div>
            </div>
            <div className="w-28 flex flex-col items-center justify-center gap-1 px-3 bg-[#0B223D] text-snow">
                <span className="text-[9px] font-bold tracking-[0.2em] text-snow/60">{t('CASILLERO')}</span>
                <span className="font-brand font-extrabold text-2xl leading-none text-center break-all">{locker.replace(/\D/g, '') || '····'}</span>
                <span className="text-[10px] font-bold text-[#177EF9]">BOXU</span>
            </div>
        </div>

        <div className="px-5 pt-3 pb-4 border-t-2 border-[#0B223D]">
            <Bars text={`UB${locker}${name}`} />
            <div className="flex justify-between text-[10px] font-mono font-semibold mt-1 text-[#0B223D]/70">
                <span>{locker}</span><span>{t('AÉREO · 2–3 DÍAS')}</span>
            </div>
        </div>
    </div>
    );
};

export default ShippingLabel;
