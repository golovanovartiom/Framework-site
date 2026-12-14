import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// base: './' — чтобы собранный сайт работал на любом хостинге, в том числе в подпапке
export default defineConfig({ base: './', plugins: [react()] });
