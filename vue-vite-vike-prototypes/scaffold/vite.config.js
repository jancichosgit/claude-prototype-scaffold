import vue from '@vitejs/plugin-vue'
import vike from 'vike/plugin'
import tailwindcss from '@tailwindcss/vite'

export default ({ mode }) => {
  const isDev = mode === 'development'

  return {
    plugins: [
      vue(),
      vike(),
      tailwindcss()
    ],
    server: {
      hmr: { overlay: false }
    },
    build: {
      target: 'es2022',
      minify: isDev ? false : 'esbuild',
      sourcemap: isDev
    },
    esbuild: {
      target: 'es2022',
      drop: isDev ? [] : ['console', 'debugger']
    },
    resolve: {
      dedupe: ['vue', 'pinia']
    },
    css: {
      preprocessorOptions: {
        scss: {
          additionalData: `@use "/styles/_tokens.scss" as *;`,
          api: 'modern-compiler',
          silenceDeprecations: ['legacy-js-api'],
          quietDeps: true
        }
      }
    }
  }
}
