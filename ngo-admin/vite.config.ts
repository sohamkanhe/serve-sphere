import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      '/api': {
        target: 'http://localhost:5000',
        changeOrigin: true,
      },
      '/uploads': {
        target: 'http://localhost:5000',
        changeOrigin: true,
      },
    },
  },
  resolve: {
    alias: {
      '@/lib/utils': path.resolve(__dirname, './src/lib/utils.ts'),
      '@/components/ui': path.resolve(__dirname, '../src/components/ui'),
      'recharts': path.resolve(__dirname, '../node_modules/recharts'),
      'react': path.resolve(__dirname, '../node_modules/react'),
      'react-dom': path.resolve(__dirname, '../node_modules/react-dom'),
      'lucide-react': path.resolve(__dirname, '../node_modules/lucide-react'),
      'class-variance-authority': path.resolve(__dirname, '../node_modules/class-variance-authority'),
      'clsx': path.resolve(__dirname, '../node_modules/clsx'),
      'tailwind-merge': path.resolve(__dirname, '../node_modules/tailwind-merge'),
      '@radix-ui/react-select': path.resolve(__dirname, '../node_modules/@radix-ui/react-select'),
      '@radix-ui/react-slot': path.resolve(__dirname, '../node_modules/@radix-ui/react-slot'),
      '@radix-ui/react-label': path.resolve(__dirname, '../node_modules/@radix-ui/react-label'),
    },
  },
})
