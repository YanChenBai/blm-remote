import { fileURLToPath, URL } from 'node:url'
import tailwindcss from '@tailwindcss/vite'
import vue from '@vitejs/plugin-vue'
import lucideVueResolver from 'lucide-resolver/vue'
import autoImport from 'unplugin-auto-import/vite'
import component from 'unplugin-vue-components/vite'
import { defineConfig } from 'vite'
import vueDevTools from 'vite-plugin-vue-devtools'

// https://vite.dev/config/
export default defineConfig({
  server: {
    port: 3000,
    host: true,
  },
  plugins: [
    vue(),
    vueDevTools(),
    tailwindcss(),
    component({
      dts: './components.d.ts',
      resolvers: [
        lucideVueResolver(),
      ],
      dirs: [
        './src/components',
      ],
    }),
    autoImport({
      dts: './auto-imports.d.ts',
      imports: [
        'vue',
        'vue-router',
        'pinia',
        '@vueuse/core',
        {
          'vue-sonner': ['toast'],
          '@pinia/colada': [
            'defineMutation',
            'defineQuery',
            'useQueryCache',
            'useMutation',
            'useQuery',
          ],
        },
      ],
      dirs: [
        './src/composables',
        './src/utils',
      ],
    }),
  ],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
})
