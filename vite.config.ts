// @ts-expect-error @types/node is not installed in devDependencies
import fs from 'node:fs'
// @ts-expect-error @types/node is not installed in devDependencies
import path from 'node:path'
import { defineConfig, type Plugin } from 'vite'
import vue from '@vitejs/plugin-vue'
import tailwindcss from '@tailwindcss/vite'

const VIRTUAL_CV_ID = 'virtual:cv-pdf'
const RESOLVED_VIRTUAL_CV_ID = '\0' + VIRTUAL_CV_ID

/** Serves public/Jue_Hnin_Pwint_Tun_CV.pdf bytes as a virtual module so client-side blob downloads bypass browser download-manager URL interception. */
function cvPdfVirtualPlugin(): Plugin {
  let publicDir = 'public'
  return {
    name: 'cv-pdf-virtual',
    configResolved(config) {
      publicDir = config.publicDir
    },
    resolveId(id) {
      if (id === VIRTUAL_CV_ID) return RESOLVED_VIRTUAL_CV_ID
    },
    load(id) {
      if (id !== RESOLVED_VIRTUAL_CV_ID) return
      const cvPath = path.join(publicDir, 'Jue_Hnin_Pwint_Tun_CV.pdf')
      const b64 = fs.readFileSync(cvPath).toString('base64')
      return `export default ${JSON.stringify(b64)};`
    },
    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        const reqUrl = (req as { url?: string }).url
        if (reqUrl?.startsWith('/private_originals')) {
          res.statusCode = 404
          res.end('Not found')
          return
        }
        next()
      })
    },
  }
}

export default defineConfig({
  plugins: [
    vue(),
    tailwindcss(),
    cvPdfVirtualPlugin(),
  ],
  server: {
    port: 5173,
    strictPort: true,
  },
})
