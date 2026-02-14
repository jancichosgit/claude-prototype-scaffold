import { createPageApp } from './app.js'

let app

export async function onRenderClient(pageContext) {
  if (!app) {
    const result = createPageApp(pageContext, true)
    app = result.app
    app.mount('#app')
  } else {
    // Client-side navigation: Vike re-calls this on page change
    app.changePage(pageContext)
  }
}
