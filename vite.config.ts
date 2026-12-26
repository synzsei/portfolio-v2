import { defineConfig, type ViteDevServer, type PreviewServer } from 'vite'
import { contributions } from './server/github.ts'
import { visitorEndpoint } from './server/visitors.ts'

function routes(server: ViteDevServer | PreviewServer, mode: 'dev' | 'hosted') {
  const endpoint = visitorEndpoint(mode)
  server.middlewares.use('/api/bento/visitors', endpoint.handler)
  server.httpServer?.once('close', endpoint.close)
  server.middlewares.use('/api/bento/contributions', async (_req, res) => {
    try {
      const days = await contributions()
      res.setHeader('Content-Type', 'application/json')
      res.end(JSON.stringify(days))
    } catch {
      res.writeHead(503).end()
    }
  })
}

export default defineConfig({
  appType: 'mpa',
  plugins: [
    {
      name: 'portfolio-routes',
      configurePreviewServer(server) {
        routes(server, 'hosted')
      },
      configureServer(server) {
        routes(server, 'dev')
      },
    },
  ],
})
