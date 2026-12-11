/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            // Colores por variable (src/index.css): html.light los cambia y todo el sitio pasa a modo claro.
            // "white" es la tinta (blanco en oscuro, navy en claro); "snow" es blanco siempre (texto sobre azul, tarjetas claras).
            colors: {
                white: 'rgb(var(--ink) / <alpha-value>)',
                snow: '#FFFFFF',
                background: 'rgb(var(--bg) / <alpha-value>)',
                surface: {
                    DEFAULT: 'rgb(var(--surface) / <alpha-value>)',
                    raised: 'rgb(var(--surface-raised) / <alpha-value>)',
                    sunken: 'rgb(var(--surface-sunken) / <alpha-value>)', // paneles del portal y sidebar
                    well: 'rgb(var(--surface-well) / <alpha-value>)',     // campos y filas dentro de paneles
                },
                gray: {
                    300: 'rgb(var(--gray-300) / <alpha-value>)',
                    400: 'rgb(var(--gray-400) / <alpha-value>)',
                    500: 'rgb(var(--gray-500) / <alpha-value>)',
                    600: 'rgb(var(--gray-600) / <alpha-value>)',
                    800: 'rgb(var(--gray-800) / <alpha-value>)',
                },
                primary: {
                    DEFAULT: '#177EF9', // Azul del logo Urban Box
                    glow: '#0F6BDB',
                },
                accent: {
                    DEFAULT: '#FF8A3D',
                    soft: '#FFB27A',
                },
                secondary: '#2dd4bf',
                success: 'rgb(var(--success) / <alpha-value>)',
                warning: '#FBBF24',
                danger: 'rgb(var(--danger) / <alpha-value>)',
                text: {
                    main: 'rgb(var(--text-main) / <alpha-value>)',
                    muted: 'rgb(var(--text-muted) / <alpha-value>)',
                    faint: 'rgb(var(--text-faint) / <alpha-value>)',
                }
            },
            fontFamily: {
                sans: ['DM Sans', 'system-ui', 'sans-serif'],
                display: ['Funnel Display', 'system-ui', 'sans-serif'],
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
