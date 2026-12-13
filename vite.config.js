import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vite';

export default defineConfig({
    base: '/infotmatika1412/',
    build: {
        rollupOptions: {
            input: [
                fileURLToPath(new URL('./index.html', import.meta.url)),
                fileURLToPath(new URL('./src/aboutus.html', import.meta.url)),
                fileURLToPath(new URL('./src/payment.html', import.meta.url)),
            ],
        },
    },
});
