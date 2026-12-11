// Piezas compartidas de Mi Cuenta. Títulos, etiquetas y mensajes pasan por t() aquí.
import { useT } from '../../i18n/prefs';

export const input =
    'w-full bg-white/[0.04] border border-white/10 rounded-xl px-4 py-3 text-[15px] text-white placeholder:text-white/25 ' +
    'focus:outline-none focus:border-primary/70 focus:ring-2 focus:ring-primary/20 transition-colors disabled:opacity-50';

export const btnPrimary = 'inline-flex items-center justify-center gap-2 bg-primary hover:bg-primary-glow text-snow font-bold px-5 py-3 rounded-xl transition-colors disabled:opacity-50';
export const btnGhost = 'inline-flex items-center justify-center gap-2 border border-white/15 hover:bg-white/5 text-white font-semibold px-5 py-3 rounded-xl transition-colors disabled:opacity-50';
export const linkBtn = 'text-sm font-semibold text-primary hover:underline underline-offset-4 disabled:opacity-50';

// Una sección del libro de ajustes: título y para qué sirve a la izquierda, contenido a la derecha.
export const Section = ({ id, title, hint, children }) => {
    const t = useT();
    return (
    <section id={id} className="scroll-mt-24 py-10 first:pt-2 border-t border-white/[0.08] first:border-t-0 xl:grid xl:grid-cols-[260px_1fr] xl:gap-12">
        <div className="mb-6 xl:mb-0">
            <h2 className="font-display text-[1.6rem] font-extrabold tracking-[-0.02em] text-white leading-tight">{t(title)}</h2>
            {hint && <p className="mt-2 text-sm text-text-muted leading-relaxed max-w-[38ch]">{t(hint)}</p>}
        </div>
        <div className="min-w-0">{children}</div>
    </section>
    );
};

export const Label = ({ htmlFor, children, optional }) => {
    const t = useT();
    return (
        <label htmlFor={htmlFor} className="block text-sm font-medium text-white/70 mb-1.5">
            {typeof children === 'string' ? t(children) : children}{optional && <span className="text-text-faint font-normal"> {t('(opcional)')}</span>}
        </label>
    );
};

export const Switch = ({ on, onChange, label, disabled }) => (
    <button type="button" role="switch" aria-checked={on} aria-label={label} disabled={disabled} onClick={() => onChange(!on)}
        className={`relative h-7 w-12 shrink-0 rounded-full transition-colors disabled:opacity-40 ${on ? 'bg-primary' : 'bg-white/15'}`}>
        <span className={`absolute top-1 left-1 h-5 w-5 rounded-full bg-snow transition-transform ${on ? 'translate-x-5' : ''}`} />
    </button>
);

export const Note = ({ msg }) => {
    const t = useT();
    return msg
        ? <p role={msg.error ? 'alert' : 'status'} className={`text-sm ${msg.error ? 'text-danger' : 'text-success'}`}>{t(msg.text)}</p>
        : null;
};
