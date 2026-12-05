import React, { useState } from 'react';
import { Calculator, Info } from 'lucide-react';
import { RATES, whatsappUrl } from '../../config/business';

const num = (v) => Math.max(parseFloat(v) || 0, 0);
const money = (n) => `$${n.toFixed(2)}`;
const inputClass = 'w-full bg-white/[0.04] border border-white/10 rounded-xl px-4 py-3 text-white placeholder-white/25 focus:outline-none focus:border-primary/60 focus:ring-2 focus:ring-primary/20';

const PublicQuoter = () => {
    const [d, setD] = useState({ weight: '', length: '', width: '', height: '' });
    const set = (k) => (e) => setD(prev => ({ ...prev, [k]: e.target.value }));

    const real = num(d.weight);
    const vol = (num(d.length) * num(d.width) * num(d.height)) / RATES.volumetricDivisor;
    const billable = Math.max(real, vol);
    const options = [
        { name: 'Silver', lb: billable, total: billable * RATES.silver, rate: RATES.silver, note: vol > real ? 'Se cobra por peso volumétrico' : 'Se cobra por peso real' },
        { name: 'Silver One', lb: real, total: real * RATES.silverOne, rate: RATES.silverOne, note: 'Solo peso real, sin volumétrico' },
    ];
    const best = options[0].total <= options[1].total ? 'Silver' : 'Silver One';
    const ready = real > 0;

    return (
        <div className="max-w-4xl mx-auto space-y-8">
            <div>
                <h1 className="text-3xl font-bold text-white flex items-center gap-3"><Calculator className="text-primary" /> Cotizador</h1>
                <p className="text-text-muted mt-1">Calcula cuánto pagarás por traer tu paquete de Miami a Panamá.</p>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
                <form onSubmit={e => e.preventDefault()} className="bg-[#0d1117] border border-white/10 rounded-2xl p-6 space-y-5">
                    <div className="space-y-1.5">
                        <label htmlFor="q-weight" className="text-xs font-semibold uppercase tracking-wider text-text-muted">Peso (lb)</label>
                        <input id="q-weight" type="number" min="0" step="0.1" inputMode="decimal" value={d.weight} onChange={set('weight')} className={inputClass} placeholder="Ej. 3.5" autoFocus />
                    </div>
                    <fieldset>
                        <legend className="text-xs font-semibold uppercase tracking-wider text-text-muted mb-1.5">Medidas de la caja (pulgadas, opcional)</legend>
                        <div className="grid grid-cols-3 gap-3">
                            {[['length', 'Largo'], ['width', 'Ancho'], ['height', 'Alto']].map(([k, label]) => (
                                <input key={k} type="number" min="0" step="0.1" inputMode="decimal" aria-label={label} placeholder={label} value={d[k]} onChange={set(k)} className={inputClass} />
                            ))}
                        </div>
                    </fieldset>
                    <p className="text-xs text-text-muted flex gap-2">
                        <Info size={14} className="shrink-0 mt-0.5" />
                        Peso volumétrico = largo × ancho × alto ÷ {RATES.volumetricDivisor}. Cajas grandes y livianas pueden cobrarse por volumen en la tarifa Silver.
                    </p>
                </form>

                <div className="space-y-4">
                    {options.map(o => (
                        <div key={o.name} className={`rounded-2xl p-6 border ${ready && o.name === best ? 'bg-primary/10 border-primary/40' : 'bg-[#0d1117] border-white/10'}`}>
                            <div className="flex items-start justify-between gap-3">
                                <div>
                                    <p className="text-white font-bold">{o.name} <span className="text-text-muted font-normal text-sm">· {money(o.rate)}/lb</span></p>
                                    <p className="text-xs text-text-muted mt-0.5">{o.note}</p>
                                </div>
                                {ready && o.name === best && <span className="text-[11px] font-bold uppercase tracking-wider text-primary">Te conviene</span>}
                            </div>
                            <p className="text-4xl font-bold text-white mt-4">{ready ? money(o.total) : '—'}</p>
                            {ready && <p className="text-xs text-text-muted mt-1">{o.lb.toFixed(2)} lb cobrables</p>}
                        </div>
                    ))}
                    <p className="text-xs text-text-muted">
                        Estimado de flete. Impuestos de aduana aplican según el valor de la compra.{' '}
                        <a href={whatsappUrl('Hola, quiero cotizar un envío.')} target="_blank" rel="noopener noreferrer" className="text-primary hover:text-white">Consúltanos por WhatsApp</a>.
                    </p>
                </div>
            </div>
        </div>
    );
};

export default PublicQuoter;
