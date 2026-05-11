import defaultTheme from 'tailwindcss/defaultTheme';
import forms from '@tailwindcss/forms';

/** @type {import('tailwindcss').Config} */
export default {
    content: [
        './vendor/laravel/framework/src/Illuminate/Pagination/resources/views/*.blade.php',
        './storage/framework/views/*.php',
        './resources/views/**/*.blade.php',
        './resources/js/**/*.jsx',
    ],

    theme: {
        extend: {
            colors: {
                ais: {
                    forest: '#23412f',
                    leaf: '#7d9b5f',
                    wheat: '#f4ead2',
                    cream: '#fffaf0',
                    earth: '#8a5f3d',
                    ink: '#1f2a24',
                },
            },
            fontFamily: {
                sans: ['"Plus Jakarta Sans"', ...defaultTheme.fontFamily.sans],
                serif: ['Lora', ...defaultTheme.fontFamily.serif],
            },
            boxShadow: {
                card: '0 24px 60px -28px rgba(35, 65, 47, 0.28)',
            },
            backgroundImage: {
                'ais-grid':
                    'linear-gradient(to right, rgba(138, 95, 61, 0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(138, 95, 61, 0.08) 1px, transparent 1px)',
            },
        },
    },

    plugins: [forms],
};
