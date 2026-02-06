// https://nuxt.com/docs/api/configuration/nuxt-config
import tailwindcss from '@tailwindcss/vite';

export default defineNuxtConfig({
    modules: ['@pinia/nuxt', '@vueuse/nuxt', '@nuxt/ui', '@nuxtjs/i18n', '@nuxt/eslint'],
    eslint: {
        config: {
            stylistic: false // Use Prettier for styling
        }
    },
    compatibilityDate: '2024-11-01',
    future: {
        compatibilityVersion: 4
    },
    css: ['~/assets/css/main.css'],
    vite: {
        plugins: [tailwindcss()]
    },
    runtimeConfig: {
        public: {
            apiBase: process.env.PUBLIC_API_URL || 'http://localhost:8888',
            appName: 'Projectmu'
        }
    },
    devtools: { enabled: true }
});
