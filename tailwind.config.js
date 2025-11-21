/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                background: '#0f0c29', // Deep Night
                surface: '#302b63', // Mystic Purple
                primary: '#ff4b1f', // Sunset Orange (Warmth)
                secondary: '#1fddff', // Electric Blue (Tech)
                accent: '#f80759', // Vivid Pink
                text: '#ffffff',
                muted: '#b2b2b2',
            },
            fontFamily: {
                sans: ['Outfit', 'sans-serif'],
                serif: ['Cinzel', 'serif'], // For story elements
                mono: ['Fira Code', 'monospace'],
            },
            animation: {
                'float': 'float 6s ease-in-out infinite',
                'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
                'fade-in': 'fadeIn 1s ease-out forwards',
            },
            keyframes: {
                float: {
                    '0%, 100%': { transform: 'translateY(0)' },
                    '50%': { transform: 'translateY(-20px)' },
                },
                fadeIn: {
                    '0%': { opacity: '0', transform: 'translateY(10px)' },
                    '100%': { opacity: '1', transform: 'translateY(0)' },
                }
            }
        },
    },
    plugins: [],
}
