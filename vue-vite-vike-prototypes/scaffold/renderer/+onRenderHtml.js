import { renderToString } from 'vue/server-renderer'
import { escapeInject, dangerouslySkipEscape } from 'vike/server'
import { createPageApp } from './app.js'

export async function onRenderHtml(pageContext) {
  const { app } = createPageApp(pageContext, false)
  const appHtml = await renderToString(app)

  const title = pageContext.config?.title || 'Prototype'
  const description = pageContext.config?.description || ''

  return escapeInject`<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <meta name="description" content="${description}" />
    <title>${title}</title>
  </head>
  <body>
    <div id="app">${dangerouslySkipEscape(appHtml)}</div>
  </body>
</html>`
}
