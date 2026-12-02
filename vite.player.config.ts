import { defineConfig } from 'vite';

export default defineConfig({
  esbuild: { jsxDev: false },
  publicDir: false,
  define: { 'process.env.NODE_ENV': JSON.stringify('production') },
  build: {
    outDir: 'dist-player',
    lib: { entry: 'src/features/player/packageEntry.tsx', formats: ['es'], fileName: () => 'player.js', cssFileName: 'player' },
  },
});
