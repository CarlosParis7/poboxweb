/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                background: '#09090b', // Neutral Dark (Zinc 950)
                surface: '#18181b',    // Neutral Surface (Zinc 900)
                primary: {
                    DEFAULT: '#2F7BFF', // Electric Blue
                    glow: '#1E6BFF',    // Lighter/Glow variant
                },
                secondary: '#2dd4bf', // Teal 400 (Soft Accent)
                text: {
                    main: '#EAF0FF',
                    muted: '#A1A1AA', // Zinc 400
                }
            },
            fontFamily: {
                sans: ['Inter', 'system-ui', 'sans-serif'],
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
