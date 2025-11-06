import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import VueRouter from 'unplugin-vue-router/vite'
import AutoImport from 'unplugin-auto-import/vite'
import Components from 'unplugin-vue-components/vite'
import Icons from 'unplugin-icons/vite'
import IconsResolver from 'unplugin-icons/resolver'

export default defineConfig({
  plugins: [
    VueRouter({
      routesFolder: 'src/pages', // 文件路由
      extensions: ['.vue'],
      dts: 'src/typed-router.d.ts',
    }),
    vue(),
    AutoImport({
      imports: ['vue', 'vue-router', 'pinia'],
      dts: 'src/auto-imports.d.ts',
    }),
    Components({
      resolvers: [IconsResolver()],
      dts: 'src/components.d.ts',
    }),
    Icons(),
  ],
  server: { port: 5173, strictPort: true },
})
