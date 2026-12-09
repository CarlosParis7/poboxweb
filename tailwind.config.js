/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                // ── Surfaces ── slightly deeper + tinted toward the brand hue for cohesion
                background: '#050C17', // Navy profundo (del navy del logo #0B223D)
                surface: {
                    DEFAULT: '#0E1828', // Base panel
                    raised: '#15223A',  // Elevated panel / cards on panels
                },
                // ── Primary: brand / trust / info ──
                primary: {
                    DEFAULT: '#177EF9', // Azul del logo Urban Box
                    glow: '#0F6BDB',    // Deeper for glows/shadows
                },
                // ── Accent: action / energy / key moments (warm, breaks the blue monotony) ──
                accent: {
                    DEFAULT: '#FF8A3D', // Amber-orange
                    soft: '#FFB27A',    // Lighter amber for text/hover on dark
                },
                secondary: '#2dd4bf', // Teal 400 (kept for variety / charts)
                // ── Semantic states ──
                success: '#34D399', // Emerald 400
                warning: '#FBBF24', // Amber 400
                danger: '#FB7185',  // Rose 400
                text: {
                    main: '#F4F7FF',  // Brighter ink for stronger contrast
                    muted: '#C0C6D4', // Lifted from zinc-400 → passes AA on dark surfaces
                    faint: '#8A91A3', // For truly secondary metadata only
                }
            },
            fontFamily: {
                sans: ['DM Sans', 'system-ui', 'sans-serif'],
                display: ['Bricolage Grotesque', 'system-ui', 'sans-serif'],
                brand: ['Montserrat', 'system-ui', 'sans-serif'], // wordmark del logo
            },
            animation: {
                'float': 'float 6s ease-in-out infinite',
                'spin-slow': 'spin 12s linear infinite',
                'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
            },
            keyframes: {
                float: {
                    '0%, 100%': { transform: 'translateY(0)' },
                    '50%': { transform: 'translateY(-20px)' },
                }
            },
            backgroundImage: {
                'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
                'hero-glow': 'conic-gradient(from 180deg at 50% 50%, #2f7bff 0deg, #0b1220 180deg, #2f7bff 360deg)',
            }
        },
    },
    plugins: [],
}
