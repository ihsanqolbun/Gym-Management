import defaultTheme from 'tailwindcss/defaultTheme';
import forms from '@tailwindcss/forms';

/** @type {import('tailwindcss').Config} */
export default {
    content: [
        './vendor/laravel/framework/src/Illuminate/Pagination/resources/views/*.blade.php',
        './storage/framework/views/*.php',
        './resources/views/**/*.blade.php',
        './resources/js/**/*.tsx',
    ],

    theme: {
        extend: {
            fontFamily: {
                sans: ['Figtree', ...defaultTheme.fontFamily.sans],
                heading: ['Oswald', 'sans-serif'], // BARU
            },
            // BARU: warna dari design tokens
            colors: {
                background: '#111111',
                surface: '#1A1A1A',
                border: '#2A2A2A',
                cream: '#F5F2EA',
                muted: '#9A9A9A',
                accent: '#D7261E',
                success: '#2E9E5B',
                warning: '#E0A526',
                info: '#3B82F6',
            },
        },
    },

    plugins: [forms],
};