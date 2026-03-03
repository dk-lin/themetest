import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import dts from 'vite-plugin-dts';

export default defineConfig({
  plugins: [
    react(),
    dts({ tsconfigPath: './tsconfig.build.json' }),
  ],
  build: {
    lib: {
      entry: {
        index: 'src/index.ts',
        'theme/index': 'src/theme/index.ts',
      },
      formats: ['es'],
      fileName: (_format, entryName) => `${entryName}.js`,
    },
    rollupOptions: {
      external: [
        'react', 'react-dom', 'react/jsx-runtime',
        'antd', '@ant-design/icons',
        '@ant-design/pro-table', '@ant-design/pro-provider',
        'styled-components', 'dayjs',
      ],
    },
  },
});
