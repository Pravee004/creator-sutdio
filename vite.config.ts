import playerConfig from './vite.player.config';
import { build, defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { resolve } from 'node:path';

export default defineConfig({
  plugins: [react(), {
    name: 'canopy-package-player',
    resolveId(id) {
      if (id === 'virtual:canopy-player') return '\0' + id;
    },
    async load(id) {
      if (id !== '\0virtual:canopy-player') return;
      const result = await build({ ...playerConfig, configFile: false, logLevel: 'error',
        build: { ...playerConfig.build, write: false, watch: null } });
      const output = Array.isArray(result) ? result[0].output : 'output' in result ? result.output : [];
      const script = output.find(file => file.type === 'chunk');
      const css = output.find(file => file.type === 'asset' && file.fileName.endsWith('.css'));
      if (script?.type !== 'chunk' || css?.type !== 'asset') throw new Error('Player build incomplete');
      for (const path of script.moduleIds) if (path.startsWith('/')) this.addWatchFile(path);
      return 'export const javascript=' + JSON.stringify(script.code) +
        '; export const stylesheet=' + JSON.stringify(css.source);
    },
  }],
  resolve: {
    alias: {
      '@': resolve(__dirname, 'src'),
    },
  },
  css: {
    preprocessorOptions: {
      scss: {
        api: 'modern-compiler',
      },
    },
  },
  test: {
    environment: 'node',
    globals: true,
    setupFiles: ['./src/test/setup.ts'],
    include: ['src/**/*.test.{ts,tsx}'],
  },
});
