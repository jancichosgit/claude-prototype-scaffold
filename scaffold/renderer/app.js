import { createSSRApp, createApp, h } from 'vue'
import { createPinia } from 'pinia'
import LayoutDefault from './LayoutDefault.vue'

export function createPageApp(pageContext, clientOnly) {
  const Page = pageContext.Page

  const PageWithLayout = {
    render() {
      return h(LayoutDefault, null, {
        default: () => h(Page, pageContext.pageProps || {})
      })
    }
  }

  const app = clientOnly ? createApp(PageWithLayout) : createSSRApp(PageWithLayout)
  const pinia = createPinia()
  app.use(pinia)

  return { app, pinia }
}
