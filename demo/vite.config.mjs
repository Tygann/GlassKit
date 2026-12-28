import {defineConfig} from 'vite';
import {fileURLToPath} from 'node:url';
export default defineConfig({base:'./',worker:{format:'es'},build:{target:'es2023',outDir:'dist',rollupOptions:{input:{gallery:fileURLToPath(new URL('./index.html',import.meta.url)),vanilla:fileURLToPath(new URL('./vanilla.html',import.meta.url))}}}});
