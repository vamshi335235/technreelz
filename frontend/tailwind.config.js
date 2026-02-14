/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                'first-color': '#6366f1',
                'second-color': '#a855f7',
                'title-color': '#1f2937',
                'text-color': '#4b5563',
                'text-color-light': '#9ca3af',
                'body-color': '#f9fafb',
                'container-color': '#ffffff',
            },
            backgroundImage: {
                'gradient-primary': 'linear-gradient(135deg, #6366f1, #a855f7)',
            },
            borderRadius: {
                'premium': '1rem',
            },
            boxShadow: {
                'premium': '0 10px 30px rgba(0, 0, 0, 0.05)',
                'premium-hover': '0 20px 40px rgba(99, 102, 241, 0.15)',
            },
            transitionDuration: {
                '400': '400ms',
            },
            rotate: {
                'y-12': '12deg',
            },
            keyframes: {
                'fade-in-up': {
                    '0%': { opacity: '0', transform: 'translateY(20px)' },
                    '100%': { opacity: '1', transform: 'translateY(0)' },
                },
                'pulse-slow': {
                    '0%, 100%': { opacity: '0.6', transform: 'scale(1)' },
                    '50%': { opacity: '0.4', transform: 'scale(1.05)' },
                },
                'float': {
                    '0%, 100%': { transform: 'translateY(0)' },
                    '50%': { transform: 'translateY(-10px)' },
                }
            },
            animation: {
                'fade-in-up': 'fade-in-up 0.8s ease-out forwards',
                'pulse-slow': 'pulse-slow 4s infinite ease-in-out',
                'float': 'float 3s infinite ease-in-out',
            }
        },
    },
    plugins: [],
}
