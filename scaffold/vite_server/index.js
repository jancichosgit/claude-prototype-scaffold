import express from 'express'
import { renderPage } from 'vike/server'
import { fileURLToPath } from 'url'
import path from 'path'
import { readFileSync } from 'fs'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)
const root = path.join(__dirname, '..')
const isProduction = process.env.NODE_ENV === 'production'
const port = process.env.PORT || 3000

async function startServer() {
  const app = express()

  // --- Mock API routes (before Vite middleware so they aren't intercepted) ---
  app.use(express.json())

  app.get('/api/demo', (req, res) => {
    const data = JSON.parse(
      readFileSync(path.join(root, 'api', 'demo.json'), 'utf-8')
    )
    res.json(data)
  })

  // --- Vite / static middleware ---
  if (isProduction) {
    app.use(express.static(path.join(root, 'dist', 'client')))
  } else {
    const vite = await import('vite')
    const server = await vite.createServer({
      root,
      server: { middlewareMode: true }
    })
    app.use(server.middlewares)
  }

  // --- Vike page handler (catch-all, must be last) ---
  app.get('*path', async (req, res, next) => {
    const pageContext = await renderPage({ urlOriginal: req.originalUrl })
    const { httpResponse } = pageContext

    if (!httpResponse) {
      return next()
    }

    const { statusCode, headers, body } = httpResponse
    headers.forEach(([name, value]) => res.setHeader(name, value))
    res.status(statusCode).send(body)
  })

  app.listen(port, () => {
    console.log(`Server running at http://localhost:${port}`)
  })
}

startServer()
