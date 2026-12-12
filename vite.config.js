import { defineConfig } from 'vite';

// Duas páginas: o site e a política de privacidade.
// BASE_PATH vem do workflow do GitHub Pages, que publica em /ADVOGACIA/. Sem ela (dev, testes e hospedagem na
// raiz de um domínio) o site fica em /. O Vite reescreve /images, /fonts e /script.js no HTML e no CSS com essa base.
export default defineConfig(({ command }) => ({
  base: command === 'build' ? (process.env.BASE_PATH ?? '/') : '/',
  build: {
    // hero-3d.js (three.js, ~145 kB gzip) só é baixado sob demanda, depois da página pronta.
    chunkSizeWarningLimit: 600,
    rollupOptions: {
      input: {
        main: 'index.html',
        privacidade: 'privacidade.html',
      },
    },
  },
}));
