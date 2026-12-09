// Logo Urban Box en vector (trazado del logo original).
// El cuerpo usa currentColor: blanco sobre fondo oscuro, navy (#0B223D) sobre claro.
// La flecha siempre va en el azul de marca.
export const LogoMark = ({ className = 'h-8 w-auto' }) => (
    <svg viewBox="0 0 478 566" className={className} aria-hidden="true" focusable="false">
        <polygon fill="#177EF9" points="264,7 471,101 368,212 363,144 165,230 7,155 290,46" />
        <polygon fill="currentColor" points="7,184 7,437 234,559 461,437 461,184 315,257 315,415 234,458 153,415 153,257" />
    </svg>
);

const Logo = ({ className = '', size = 'md', tagline = false }) => {
    const s = { sm: ['h-7', 'text-[1.05rem]'], md: ['h-8', 'text-[1.2rem]'], lg: ['h-12', 'text-[1.7rem]'] }[size];
    return (
        <span className={`inline-flex items-center gap-2.5 ${className}`}>
            <LogoMark className={`${s[0]} w-auto shrink-0`} />
            <span className="flex flex-col leading-none">
                <span className={`font-brand font-extrabold tracking-[-0.01em] whitespace-nowrap ${s[1]}`}>URBAN BOX</span>
                {tagline && <span className="font-brand font-semibold text-[0.56rem] tracking-[0.28em] whitespace-nowrap opacity-70 mt-1">DEL MUNDO A PANAMÁ</span>}
            </span>
        </span>
    );
};

export default Logo;
